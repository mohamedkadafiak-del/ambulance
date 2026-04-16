import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Ambulance, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-medical-red font-bold text-xl">
              <Ambulance size={32} />
              <span>LifeLine Connect</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-gray-700 hover:text-medical-blue transition-colors">Home</Link>
            {user ? (
              <>
                <Link
                  to={`/dashboard/${user.role}`}
                  className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors"
                >
                  <UserIcon size={18} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 text-gray-700 hover:text-medical-red transition-colors"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-medical-blue transition-colors">Login</Link>
                <Link
                  to="/signup"
                  className="bg-medical-red text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
