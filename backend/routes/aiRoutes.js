const express = require('express');

const { consultAI } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/consult', protect, consultAI);

module.exports = router;
