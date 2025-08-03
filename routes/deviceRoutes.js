const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/deviceController');

router.get('/phones', deviceController.getPhones);
router.get('/root', deviceController.getRootDevice);

module.exports = router;
