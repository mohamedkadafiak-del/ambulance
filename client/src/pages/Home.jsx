import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Clock, MapPin, ShieldCheck, Star } from 'lucide-react';

const MotionDiv = motion.div;

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-gradient-to-r from-blue-900 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1587745416684-47953f16f02f?q=80&w=2000&auto=format&fit=crop"
            alt="Ambulance Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
              Every Second <span className="text-medical-red">Matters</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-200">
              LifeLine Connect provides rapid, real-time ambulance booking to ensure you get medical help exactly when you need it.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/signup"
                className="bg-medical-red hover:bg-red-700 text-white px-8 py-4 rounded-full text-xl font-bold transition-all transform hover:scale-105 shadow-lg"
              >
                Book Ambulance Now
              </Link>
              <Link
                to="/login"
                className="bg-white hover:bg-gray-100 text-blue-900 px-8 py-4 rounded-full text-xl font-bold transition-all shadow-lg"
              >
                Learn More
              </Link>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose LifeLine Connect?</h2>
            <p className="text-xl text-gray-600">We redefine emergency medical response through technology.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-8 bg-blue-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 text-white w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Rapid Response</h3>
              <p className="text-gray-600">Average response time under 10 minutes with our smart dispatch system.</p>
            </div>
            <div className="p-8 bg-red-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
              <div className="bg-medical-red text-white w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Live Tracking</h3>
              <p className="text-gray-600">Track your ambulance in real-time and get accurate ETAs.</p>
            </div>
            <div className="p-8 bg-blue-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 text-white w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Certified Drivers</h3>
              <p className="text-gray-600">All our drivers and paramedics are fully certified and background checked.</p>
            </div>
            <div className="p-8 bg-red-50 rounded-2xl text-center hover:shadow-xl transition-shadow">
              <div className="bg-medical-red text-white w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6">
                <Phone size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">24/7 Support</h3>
              <p className="text-gray-600">Our dedicated support team is available around the clock for any assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600">Real stories from people we've helped.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "John Doe",
                text: "The ambulance arrived in just 8 minutes. The real-time tracking gave my family peace of mind during a very stressful time.",
                rating: 5,
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"
              },
              {
                name: "Sarah Miller",
                text: "Professional staff and very easy to use app. Being able to see exactly where the ambulance was saved us so much anxiety.",
                rating: 5,
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop"
              },
              {
                name: "David Smith",
                text: "The emergency SOS button is a lifesaver. I highly recommend LifeLine Connect to everyone for their family's safety.",
                rating: 4,
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop"
              }
            ].map((t, i) => (
              <MotionDiv
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-md border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full mr-4 object-cover" />
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(t.rating)].map((_, index) => <Star key={index} size={16} fill="currentColor" />)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{t.text}"</p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-20 bg-medical-red text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">In an Emergency?</h2>
          <p className="text-2xl mb-12">Don't wait. Call or book an ambulance immediately.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="tel:911" className="bg-white text-medical-red px-10 py-4 rounded-full text-2xl font-bold shadow-xl flex items-center space-x-3">
              <Phone size={28} />
              <span>Call 911</span>
            </a>
            <Link to="/signup" className="bg-blue-900 text-white px-10 py-4 rounded-full text-2xl font-bold shadow-xl">
              Book via App
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
