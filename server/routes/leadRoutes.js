const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { createLead, getLeads, getLead, updateLead, deleteLead, exportLeads, getLeadStats } = require('../controllers/leadController');

router.post('/', createLead);
router.get('/', protect, getLeads);
router.get('/stats', protect, getLeadStats);
router.get('/export', protect, exportLeads);
router.get('/:id', protect, getLead);
router.put('/:id', protect, updateLead);
router.delete('/:id', protect, authorize('admin'), deleteLead);

module.exports = router;
