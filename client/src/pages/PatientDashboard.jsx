import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/api';
import { Clock, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import TrackingMap from '../components/TrackingMap';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch (err) {
      console.error('Failed to fetch bookings', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'requested': return 'bg-yellow-100 text-yellow-800';
      case 'assigned': return 'bg-blue-100 text-blue-800';
      case 'on the way': return 'bg-purple-100 text-purple-800';
      case 'arrived': return 'bg-orange-100 text-orange-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600">Manage your ambulance bookings and track requests.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <AlertCircle className="text-medical-red mr-2" />
              New Emergency Booking
            </h2>
            <BookingForm onBookingCreated={fetchBookings} />
          </div>
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-6">Live Tracking</h2>
            <TrackingMap />
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-2xl shadow-md min-h-[400px]">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <Clock className="text-medical-blue mr-2" />
              Booking History
            </h2>

            {loading ? (
              <div className="flex justify-center items-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-medical-blue"></div>
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-10 text-gray-500">
                <p>No bookings found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking._id} className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status.toUpperCase()}
                        </span>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(booking.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-medical-blue">{booking.emergencyType}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mt-3">
                      <MapPin size={16} className="mr-1 text-medical-red" />
                      <span className="truncate">{booking.pickupLocation.address}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
