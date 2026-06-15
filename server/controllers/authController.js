const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');

// In-memory user store for fallback when MongoDB is not connected
let inMemoryUsers = [];

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'defaultsecret', { expiresIn: process.env.JWT_EXPIRE || '30d' });

// Helper to check if MongoDB is connected
const isMongoConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// Register new user (admin can register new admins)
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;
    
    if (isMongoConnected()) {
      // Use MongoDB
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }
      
      const user = await User.create({ name, email, password, role: role || 'admin', phone });
      
      res.status(201).json({
        success: true,
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } else {
      // Use in-memory store as fallback
      console.log('⚠️  Using in-memory user store (MongoDB not connected)');
      
      const existing = inMemoryUsers.find(u => u.email === email);
      if (existing) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
      }
      
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash(password, 10);
      
      const newUser = {
        _id: Date.now().toString(),
        name,
        email,
        password: hashedPassword,
        role: role || 'admin',
        phone,
        createdAt: new Date(),
      };
      
      inMemoryUsers.push(newUser);
      
      console.log('✅ User registered in memory:', email);
      console.log('📊 Total users in memory:', inMemoryUsers.length);
      
      res.status(201).json({
        success: true,
        token: generateToken(newUser._id),
        user: {
          _id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
        message: 'User registered successfully (in-memory mode)',
      });
    }
  } catch (err) {
    console.error('Register Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    if (isMongoConnected()) {
      // Use MongoDB
      const user = await User.findOne({ email }).select('+password');

      if (!user || !(await user.matchPassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }

      user.lastLogin = new Date();
      await user.save({ validateBeforeSave: false });

      res.json({
        success: true,
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } else {
      // Use in-memory store as fallback
      console.log('⚠️  Using in-memory user store (MongoDB not connected)');
      
      const user = inMemoryUsers.find(u => u.email === email);
      
      if (!user) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      
      const bcrypt = require('bcryptjs');
      const isMatch = await bcrypt.compare(password, user.password);
      
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      
      console.log('✅ User logged in from memory:', email);
      
      res.json({
        success: true,
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        message: 'Login successful (in-memory mode)',
      });
    }
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get current user
exports.getMe = async (req, res) => {
  res.json({ success: true, user: req.user });
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, avatar },
      { new: true, runValidators: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    
    if (!(await user.matchPassword(currentPassword))) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }
    
    user.password = newPassword;
    await user.save();
    
    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Forgot password
exports.forgotPassword = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No user with that email' });
    }
    
    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
    await user.save({ validateBeforeSave: false });
    
    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    
    res.json({ success: true, message: 'Password reset link sent', resetUrl });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  try {
    const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired token' });
    }
    
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    
    res.json({ success: true, token: generateToken(user._id), message: 'Password reset successful' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all users (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort('-createdAt');
    res.json({ success: true, count: users.length, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
