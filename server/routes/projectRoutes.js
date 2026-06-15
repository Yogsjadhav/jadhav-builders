const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getProjects, getProject, createProject, updateProject, deleteProject, getCities,
} = require('../controllers/projectController');

router.get('/', getProjects);
router.get('/cities', getCities);
router.get('/:id', getProject);
router.post('/', protect, authorize('admin', 'manager'), createProject);
router.put('/:id', protect, authorize('admin', 'manager'), updateProject);
router.delete('/:id', protect, authorize('admin'), deleteProject);

module.exports = router;
