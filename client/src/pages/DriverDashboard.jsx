import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { bookingService } from '../services/api';
import { Truck, MapPin, Check, X, Navigation } from 'lucide-react';

const DriverDashboard = () => {
  const { user } = useAuth();
  const [activeBookings, setActiveBookings] = useState([]);
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActiveBookings();
    const interval = setInterval(fetchActiveBookings, 10000); // Poll for new requests
    return () => clearInterval(interval);
  }, []);

  const fetchActiveBookings = async () => {
    try {
      const data = await bookingService.getActive();
      setActiveBookings(data);
    } catch (err) {
      console.error('Failed to fetch active bookings', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await bookingService.updateStatus(id, { status, driverId: user.id });
      fetchActiveBookings();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Driver Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}. Manage emergency requests.</p>
        </div>
        <div className="flex items-center bg-white p-3 rounded-xl shadow-sm border border-gray-100">
          <span className={`mr-3 font-semibold ${isOnline ? 'text-green-600' : 'text-gray-400'}`}>
            {isOnline ? 'ONLINE' : 'OFFLINE'}
          </span>
          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isOnline ? 'bg-green-500' : 'bg-gray-200'}`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isOnline ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-6 flex items-center">
            <Truck className="text-medical-red mr-2" />
            Live Emergency Requests
          </h2>

          {loading ? (
            <div className="bg-white p-10 rounded-2xl shadow-md text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-medical-blue mx-auto"></div>
            </div>
          ) : activeBookings.length === 0 ? (
            <div className="bg-white p-10 rounded-2xl shadow-md text-center text-gray-500">
              <p>No active emergency requests at the moment.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeBookings.map((booking) => (
                <div key={booking._id} className="bg-white border-l-4 border-medical-red p-6 rounded-r-2xl shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-medical-red">{booking.emergencyType}</h3>
                      <p className="text-sm text-gray-500">{new Date(booking.createdAt).toLocaleTimeString()}</p>
                    </div>
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      {booking.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <MapPin size={18} className="text-gray-400 mr-2 mt-1" />
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Pickup Location</p>
                        <p className="text-gray-700">{booking.pickupLocation.address}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Navigation size={18} className="text-gray-400 mr-2 mt-1" />
                      <div>
                        <p className="text-xs text-gray-400 uppercase font-bold">Patient Details</p>
                        <p className="text-gray-700">{booking.patient?.name} | {booking.patientPhone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    {booking.status === 'requested' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'assigned')}
                          className="flex-1 bg-medical-blue text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center"
                        >
                          <Check size={18} className="mr-2" /> Accept
                        </button>
                        <button className="flex-1 border border-gray-200 text-gray-600 py-2 rounded-lg font-bold hover:bg-gray-50 transition-colors flex items-center justify-center">
                          <X size={18} className="mr-2" /> Reject
                        </button>
                      </>
                    )}
                    {booking.status === 'assigned' && (
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'on the way')}
                        className="w-full bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors"
                      >
                        Start Trip
                      </button>
                    )}
                    {booking.status === 'on the way' && (
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'arrived')}
                        className="w-full bg-orange-500 text-white py-2 rounded-lg font-bold hover:bg-orange-600 transition-colors"
                      >
                        Arrived at Pickup
                      </button>
                    )}
                    {booking.status === 'arrived' && (
                      <button
                        onClick={() => handleStatusUpdate(booking._id, 'completed')}
                        className="w-full bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 transition-colors"
                      >
                        Complete Mission
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-medical-dark text-white p-6 rounded-2xl shadow-md">
            <h2 className="text-xl font-bold mb-4">Shift Stats</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs uppercase">Total Trips</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="bg-gray-800 p-4 rounded-xl">
                <p className="text-gray-400 text-xs uppercase">Today</p>
                <p className="text-2xl font-bold">4</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
