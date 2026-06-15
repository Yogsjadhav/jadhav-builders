const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getTeam, createMember, updateMember, deleteMember } = require('../controllers/teamController');

router.get('/', getTeam);
router.post('/', protect, authorize('admin'), createMember);
router.put('/:id', protect, authorize('admin'), updateMember);
router.delete('/:id', protect, authorize('admin'), deleteMember);

module.exports = router;
