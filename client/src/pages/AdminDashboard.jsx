import React, { useState, useEffect } from 'react';
import { bookingService } from '../services/api';
import { Users, Truck, AlertTriangle, BarChart3 } from 'lucide-react';

const AdminDashboard = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    completed: 0,
    cancelled: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await bookingService.getActive(); // Using getActive for MVP, should be getAll for admin
      setAllBookings(data);
      setStats({
        total: 245,
        active: data.length,
        completed: 189,
        cancelled: 12
      });
    } catch (err) {
      console.error('Admin fetch error', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Fleet Control</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <Users className="text-blue-500" />
            <span className="text-green-500 text-xs font-bold">+12%</span>
          </div>
          <p className="text-gray-500 text-sm">Total Bookings</p>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <AlertTriangle className="text-medical-red" />
            <span className="text-red-500 text-xs font-bold">URGENT</span>
          </div>
          <p className="text-gray-500 text-sm">Active Emergencies</p>
          <p className="text-3xl font-bold">{stats.active}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <Truck className="text-green-500" />
            <span className="text-gray-400 text-xs">85% avail.</span>
          </div>
          <p className="text-gray-500 text-sm">Ambulances Online</p>
          <p className="text-3xl font-bold">18</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <BarChart3 className="text-purple-500" />
          </div>
          <p className="text-gray-500 text-sm">Avg. Response Time</p>
          <p className="text-3xl font-bold">8.4m</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">Recent Activity</h2>
          <button className="text-medical-blue font-semibold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
              <tr>
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Emergency</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{booking.patient?.name}</td>
                  <td className="px-6 py-4 text-medical-red font-semibold">{booking.emergencyType}</td>
                  <td className="px-6 py-4 text-gray-500 truncate max-w-xs">{booking.pickupLocation.address}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-md text-xs font-bold">
                      {booking.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-medical-blue hover:text-blue-800 font-bold">Track</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
