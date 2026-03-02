const express = require('express');

const { getUserProfile, updateUserProfile, updateHealthStats, uploadProfilePicture } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const { upload } = require('../middleware/uploadMiddleware');

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.put('/update', protect, updateUserProfile);
router.post('/update-health', protect, updateHealthStats);
router.post('/upload-pfp', protect, upload.single('image'), uploadProfilePicture);

module.exports = router;
