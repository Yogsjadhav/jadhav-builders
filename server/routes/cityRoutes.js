const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

router.get('/', async (req, res) => {
  try {
    const cities = await Project.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$city', count: { $sum: 1 }, state: { $first: '$state' } } },
      { $sort: { count: -1 } },
    ]);
    res.json({ success: true, cities });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
