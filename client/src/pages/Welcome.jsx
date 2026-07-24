import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Welcome = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect to home if already logged in
  if (user) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-slate-800 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Welcome to <span className="text-secondary">MG</span> REALITY
          </h1>
          <p className="text-gray-300 text-lg">
            Find your dream home or investment property
          </p>
        </div>

        <div className="space-y-4">
          {/* Signup Button */}
          <button
            onClick={() => navigate('/signup')}
            className="w-full bg-secondary text-primary font-bold py-4 rounded-lg hover:bg-yellow-500 transition text-lg shadow-lg"
          >
            Create New Account
          </button>

          {/* Login Button */}
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-white text-primary font-bold py-4 rounded-lg hover:bg-gray-100 transition text-lg shadow-lg"
          >
            Sign In
          </button>
        </div>

        <p className="text-center text-gray-400 mt-8">
          Or continue exploring as a guest
        </p>
        <button
          onClick={() => navigate('/')}
          className="w-full text-secondary hover:text-yellow-500 font-semibold py-2 rounded-lg transition border border-secondary mt-4"
        >
          Browse Properties
        </button>
      </div>
    </div>
  )
}

export default Welcome
