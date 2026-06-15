const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getBlogs, getBlog, createBlog, updateBlog, deleteBlog, addComment } = require('../controllers/blogController');

router.get('/', getBlogs);
router.get('/:id', getBlog);
router.post('/', protect, authorize('admin', 'manager'), createBlog);
router.put('/:id', protect, authorize('admin', 'manager'), updateBlog);
router.delete('/:id', protect, authorize('admin'), deleteBlog);
router.post('/:id/comments', addComment);

module.exports = router;
