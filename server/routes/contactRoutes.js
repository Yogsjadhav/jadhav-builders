const express = require('express');
const router = express.Router();
const { submitContact, submitSiteVisit, submitCallback } = require('../controllers/contactController');

router.post('/', submitContact);
router.post('/site-visit', submitSiteVisit);
router.post('/callback', submitCallback);

module.exports = router;
