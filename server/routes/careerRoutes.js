const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Career = require('../models/Career');

router.get('/', async (req, res) => {
  try {
    const careers = await Career.find({ isActive: true }).sort('-createdAt');
    res.json({ success: true, count: careers.length, careers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/:id/apply', async (req, res) => {
  try {
    const career = await Career.findById(req.params.id);
    if (!career) return res.status(404).json({ success: false, message: 'Position not found' });
    career.applicants.push(req.body);
    await career.save();
    res.status(201).json({ success: true, message: 'Application submitted successfully!' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const career = await Career.create(req.body);
    res.status(201).json({ success: true, career });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, career });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Career.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Career posting deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
