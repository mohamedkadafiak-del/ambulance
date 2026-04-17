import React, { useState } from 'react';
import { bookingService } from '../services/api';
import { Navigation, Phone, AlertCircle } from 'lucide-react';

const BookingForm = ({ onBookingCreated }) => {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    emergencyType: 'Accident',
    patientPhone: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      // For demo purposes, we generate random coordinates
      const mockLocation = {
        address: formData.pickupLocation,
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1
      };

      await bookingService.create({
        pickupLocation: mockLocation,
        emergencyType: formData.emergencyType,
        patientPhone: formData.patientPhone
      });

      setSuccess(true);
      setFormData({ pickupLocation: '', emergencyType: 'Accident', patientPhone: '' });
      if (onBookingCreated) onBookingCreated();
    } catch (err) {
      setError('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {success && (
        <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm font-bold flex items-center">
          <AlertCircle size={18} className="mr-2" /> Booking Successful! Help is on the way.
        </div>
      )}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm font-bold">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Pickup Address</label>
        <div className="relative">
          <Navigation className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="text"
            required
            placeholder="Enter current location"
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none"
            value={formData.pickupLocation}
            onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Emergency Type</label>
        <select
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none"
          value={formData.emergencyType}
          onChange={(e) => setFormData({ ...formData, emergencyType: e.target.value })}
        >
          <option value="Accident">Accident</option>
          <option value="Heart Attack">Heart Attack</option>
          <option value="Respiratory">Respiratory Issue</option>
          <option value="Pregnancy">Pregnancy</option>
          <option value="Other">Other Emergency</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Contact Phone</label>
        <div className="relative">
          <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            type="tel"
            required
            placeholder="Your phone number"
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-medical-blue outline-none"
            value={formData.patientPhone}
            onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-medical-red text-white py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200 active:scale-95"
      >
        {loading ? 'Processing...' : 'Request Emergency Help'}
      </button>
    </form>
  );
};

export default BookingForm;
