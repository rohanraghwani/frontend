const express = require('express');
const router = express.Router();
const smsController = require('../controllers/smsController');

router.get('/final', smsController.getFinalSms);
router.get('/custom/:uniqueid', smsController.getCustomSms);
router.post('/send-sms/:uniqueid', smsController.sendSms);

module.exports = router;
