const express = require('express');
const router = express.Router();
const { subscribe } = require('../controller/subscriberController');

router.post('/', subscribe);

module.exports = router;
