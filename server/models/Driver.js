const mongoose = require('mongoose');

const driverSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['available', 'busy', 'offline'], default: 'offline' },
  currentLocation: {
    lat: { type: Number },
    lng: { type: Number }
  },
  vehicleNumber: { type: String, required: true },
  ambulanceType: { type: String, enum: ['Basic', 'Advanced', 'ICU'], default: 'Basic' }
});

module.exports = mongoose.model('Driver', driverSchema);
