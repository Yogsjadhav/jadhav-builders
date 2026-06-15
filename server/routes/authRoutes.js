// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/authController');

// const { protect, authorize } = require('../middleware/auth');
// const {
//   register, login, getMe, updateProfile, changePassword,
//   forgotPassword, resetPassword, getAllUsers,
// } = require('../controllers/authController');

// console.log(authController);
// router.post('/register', register);
// router.post('/login', login);
// router.post('/forgot-password', forgotPassword);
// router.put('/reset-password/:token', resetPassword);
// router.get('/me', protect, getMe);
// router.put('/update-profile', protect, updateProfile);
// router.put('/change-password', protect, changePassword);
// router.get('/users', protect, authorize('admin'), getAllUsers);

// module.exports = router;

const express = require('express');
const router = express.Router();

const { protect, authorize } = require('../middleware/auth');
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/forgot-password', authController.forgotPassword);
router.put('/reset-password/:token', authController.resetPassword);

router.get('/me', protect, authController.getMe);
router.put('/update-profile', protect, authController.updateProfile);
router.put('/change-password', protect, authController.changePassword);

router.get(
  '/users',
  protect,
  authorize('admin'),
  authController.getAllUsers
);

module.exports = router;
