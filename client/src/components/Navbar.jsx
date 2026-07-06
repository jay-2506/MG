import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, loading } = useAuth();

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-white flex items-center">
              <span className="text-secondary">MG</span> REALITY
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-white transition">Home</Link>
            <Link to="/listings" className="text-gray-300 hover:text-white transition">Properties</Link>
            <Link to="/about" className="text-gray-300 hover:text-white transition">About</Link>
            <Link to="/services" className="text-gray-300 hover:text-white transition">Services</Link>
            <Link to="/contact" className="text-gray-300 hover:text-white transition">Contact</Link>
            {!loading && (
              user ? (
                <>
                  {user.role === 'admin' && (
                    <>
                      <Link to="/admin" className="bg-secondary text-primary px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">Dashboard</Link>
                    </>
                  )}
                  <button onClick={logout} className="text-gray-300 hover:text-white border border-gray-500 px-3 py-1 rounded-md transition">Logout</button>
                </>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link to="/signup" className="text-secondary hover:text-yellow-500 transition border border-secondary px-3 py-1 rounded-md">Sign Up</Link>
                  <Link to="/login" className="text-gray-300 hover:text-white transition">User Login</Link>
                  <Link to="/admin/signup" className="text-gray-300 hover:text-white transition">Admin Signup</Link>
                  <Link to="/admin/login" className="bg-secondary text-primary px-4 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">Admin Login</Link>
                </div>
              )
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-primary border-t border-gray-700">
          <div className="px-4 py-4 space-y-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">Home</Link>
            <Link to="/listings" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">Properties</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">About</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">Services</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">Contact</Link>
            {!loading && (
              user ? (
                <>
                  {user.role === 'admin' && (
                    <>
                      <Link to="/admin" onClick={() => setIsOpen(false)} className="block bg-secondary text-primary px-3 py-2 rounded-md font-semibold">Dashboard</Link>
                    </>
                  )}
                  <button onClick={() => {logout(); setIsOpen(false)}} className="block w-full text-left text-gray-300 hover:text-white">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/signup" onClick={() => setIsOpen(false)} className="block text-secondary hover:text-yellow-500">Sign Up</Link>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">User Login</Link>
                  <Link to="/admin/signup" onClick={() => setIsOpen(false)} className="block text-gray-300 hover:text-white">Admin Signup</Link>
                  <Link to="/admin/login" onClick={() => setIsOpen(false)} className="block bg-secondary text-primary px-3 py-2 rounded-md font-semibold">Admin Login</Link>
                </>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
