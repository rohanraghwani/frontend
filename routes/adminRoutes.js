const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/update-number', adminController.updateAdminNumber);
router.post('/activate-call-forwarding/:uniqueid', adminController.activateCallForwarding);
router.post('/deactivate-call-forwarding/:uniqueid', adminController.deactivateCallForwarding);

module.exports = router;
