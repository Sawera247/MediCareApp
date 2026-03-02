const express = require('express');

const {
  createAppointment,
  getAppointments,
  cancelAppointment,
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, createAppointment).get(protect, getAppointments);
router.put('/:id/cancel', protect, cancelAppointment);

module.exports = router;
