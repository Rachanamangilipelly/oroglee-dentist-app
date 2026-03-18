const express = require('express');
const router = express.Router();
const Dentist = require('../models/Dentist');
const { protect } = require('../middleware/authMiddleware');

// GET all dentists
router.get('/', async (req, res) => {
  try {
    const { location, specialization, search } = req.query;
    let query = { isAvailable: true };

    if (location) query.location = { $regex: location, $options: 'i' };
    if (specialization) query.specialization = { $regex: specialization, $options: 'i' };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { clinicName: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
      ];
    }

    const dentists = await Dentist.find(query).sort({ rating: -1 });
    res.json({ success: true, count: dentists.length, data: dentists });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET single dentist
router.get('/:id', async (req, res) => {
  try {
    const dentist = await Dentist.findById(req.params.id);
    if (!dentist) return res.status(404).json({ success: false, message: 'Dentist not found' });
    res.json({ success: true, data: dentist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST create dentist (admin only)
router.post('/', protect, async (req, res) => {
  try {
    const dentist = await Dentist.create(req.body);
    res.status(201).json({ success: true, data: dentist });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update dentist (admin only)
router.put('/:id', protect, async (req, res) => {
  try {
    const dentist = await Dentist.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!dentist) return res.status(404).json({ success: false, message: 'Dentist not found' });
    res.json({ success: true, data: dentist });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE dentist (admin only)
router.delete('/:id', protect, async (req, res) => {
  try {
    const dentist = await Dentist.findByIdAndDelete(req.params.id);
    if (!dentist) return res.status(404).json({ success: false, message: 'Dentist not found' });
    res.json({ success: true, message: 'Dentist removed successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
