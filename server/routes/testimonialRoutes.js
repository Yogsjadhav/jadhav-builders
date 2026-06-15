const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } = require('../controllers/testimonialController');

router.get('/', getTestimonials);
router.post('/', protect, authorize('admin', 'manager'), createTestimonial);
router.put('/:id', protect, authorize('admin', 'manager'), updateTestimonial);
router.delete('/:id', protect, authorize('admin'), deleteTestimonial);

module.exports = router;
