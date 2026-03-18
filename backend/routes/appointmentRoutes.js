const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const Dentist = require('../models/Dentist');
const { protect } = require('../middleware/authMiddleware');

// POST create appointment (public)
router.post('/', async (req, res) => {
  try {
    const dentist = await Dentist.findById(req.body.dentist);
    if (!dentist) return res.status(404).json({ success: false, message: 'Dentist not found' });

    const appointment = await Appointment.create(req.body);
    await appointment.populate('dentist', 'name clinicName qualification');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: appointment,
    });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET all appointments (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const { status, date, dentistId } = req.query;
    let query = {};

    if (status) query.status = status;
    if (dentistId) query.dentist = dentistId;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.appointmentDate = { $gte: startDate, $lt: endDate };
    }

    const appointments = await Appointment.find(query)
      .populate('dentist', 'name clinicName qualification specialization')
      .sort({ appointmentDate: -1, createdAt: -1 });

    res.json({ success: true, count: appointments.length, data: appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single appointment by confirmation code (public)
router.get('/track/:code', async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ confirmationCode: req.params.code }).populate(
      'dentist',
      'name clinicName address phone'
    );
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single appointment by ID (admin only)
router.get('/:id', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('dentist');
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update appointment status (admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('dentist', 'name clinicName');

    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, data: appointment });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE appointment (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });
    res.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET stats for admin dashboard
router.get('/admin/stats', protect, async (req, res) => {
  try {
    const total = await Appointment.countDocuments();
    const pending = await Appointment.countDocuments({ status: 'Pending' });
    const confirmed = await Appointment.countDocuments({ status: 'Confirmed' });
    const completed = await Appointment.countDocuments({ status: 'Completed' });
    const cancelled = await Appointment.countDocuments({ status: 'Cancelled' });
    const totalDentists = await Dentist.countDocuments();

    // Today's appointments
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const todayAppointments = await Appointment.countDocuments({
      appointmentDate: { $gte: today, $lt: tomorrow },
    });

    res.json({
      success: true,
      data: { total, pending, confirmed, completed, cancelled, totalDentists, todayAppointments },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
