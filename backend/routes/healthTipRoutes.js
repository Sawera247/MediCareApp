const express = require('express');

const { getHealthTips } = require('../controllers/healthTipController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getHealthTips);

module.exports = router;
