const express = require('express');

const {
  getEmergencyContacts,
  createEmergencyContact,
  updateEmergencyContact,
  deleteEmergencyContact,
} = require('../controllers/emergencyContactController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getEmergencyContacts).post(protect, createEmergencyContact);
router.route('/:id').put(protect, updateEmergencyContact).delete(protect, deleteEmergencyContact);

module.exports = router;
