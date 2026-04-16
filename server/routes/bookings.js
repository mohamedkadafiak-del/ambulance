const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { pickupLocation, destination, emergencyType, patientPhone } = req.body;
    const booking = new Booking({
      patient: req.user.id,
      pickupLocation,
      destination,
      emergencyType,
      patientPhone
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ patient: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/active', auth, authorize(['admin', 'driver']), async (req, res) => {
  try {
    const bookings = await Booking.find({
      status: { $in: ['requested', 'assigned', 'on the way', 'arrived'] }
    }).populate('patient', 'name phone');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status, driverId } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });

    booking.status = status;
    if (driverId) booking.driver = driverId;
    await booking.save();
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
