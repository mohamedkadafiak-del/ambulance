import React from 'react';
import { Ambulance, PhoneCall } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-medical-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center space-x-2 text-medical-red font-bold text-xl mb-4">
            <Ambulance size={32} />
            <span>LifeLine Connect</span>
          </div>
          <p className="text-gray-400">
            Emergency medical services at your fingertips. Every second matters.
          </p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-medical-blue">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="/login" className="hover:text-white transition-colors">Login</a></li>
            <li><a href="/signup" className="hover:text-white transition-colors">Sign Up</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-medical-blue">Services</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Emergency Booking</li>
            <li>Real-time Tracking</li>
            <li>Hospital Selection</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-4 text-medical-blue">Contact Us</h3>
          <div className="flex items-center space-x-2 text-gray-400 mb-2">
            <PhoneCall size={18} />
            <span>Emergency: 911 / 102</span>
          </div>
          <p className="text-gray-400">support@lifelineconnect.com</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-700 text-center text-gray-500">
        &copy; {new Date().getFullYear()} LifeLine Connect. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
