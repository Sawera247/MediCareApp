const Appointment = require('../models/appointmentModel');
const Notification = require('../models/notificationModel');

const createAppointment = async (req, res, next) => {
  try {
    const { doctorName, date, time, reason } = req.body;

    if (!doctorName || !date || !time || !reason) {
      return res.status(400).json({ message: 'Doctor, date, time, and reason are required.' });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      doctorName: doctorName.trim(),
      date,
      time: time.trim(),
      reason: reason.trim(),
      status: 'Pending',
    });

    await Notification.create({
      user: req.user._id,
      title: 'Appointment Booked',
      message: `Your appointment with Dr. ${appointment.doctorName} on ${new Date(appointment.date).toLocaleDateString()} at ${appointment.time} is pending confirmation.`,
      type: 'appointment',
    });

    return res.status(201).json({
      message: 'Appointment created successfully.',
      appointment,
    });
  } catch (error) {
    return next(error);
  }
};

const getAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id }).sort({ date: -1, createdAt: -1 });

    return res.status(200).json({
      appointments,
    });
  } catch (error) {
    return next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findOne({ _id: id, user: req.user._id });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    if (appointment.status !== 'Pending') {
      return res.status(400).json({ message: 'Only pending appointments can be cancelled.' });
    }

    appointment.status = 'Cancelled';
    await appointment.save();

    await Notification.create({
      user: req.user._id,
      title: 'Appointment Cancelled',
      message: `Your appointment with Dr. ${appointment.doctorName} has been cancelled successfully.`,
      type: 'appointment',
    });

    return res.status(200).json({
      message: 'Appointment cancelled successfully.',
      appointment,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createAppointment,
  getAppointments,
  cancelAppointment,
};
