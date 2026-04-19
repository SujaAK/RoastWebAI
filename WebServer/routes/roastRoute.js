// const express = require('express');
// const router = express.Router();
// const { roastWebsite } = require('../controller/roastController');
// router.post('/', roastWebsite);

// module.exports = router;

const express = require('express');
const router = express.Router();
const { roastWebsite } = require('../controller/roastController');

router.post('/', roastWebsite);

module.exports = router;
