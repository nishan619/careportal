import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // 1. Show a loading toast that we can update later
    const loadingId = toast.loading('Authenticating...');

    try {
      // 2. Call your backend (ensure server is running on port 5000)
      const res = await axios.post('http://localhost:5000/api/auth/login', { 
        email, 
        password 
      });

      // 3. Destructure response
      const { token, user } = res.data;

      // 4. Save to localStorage for the ProtectedRoute and Axios headers
      localStorage.setItem('token', token);
      localStorage.setItem('role', user.role);
      localStorage.setItem('userName', user.name);

      toast.success(`Welcome, ${user.name}!`, { id: loadingId });

      // 5. Redirect based on the role we set in the database
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else if (user.role === 'user') { // Specifically check for 'user'
        navigate('/patient-dashboard');
      }

    } catch (err) {
      // 6. Handle errors (Invalid credentials, server down, etc.)
      const errorMessage = err.response?.data?.message || "Login failed. Check your connection.";
      toast.error(errorMessage, { id: loadingId });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800">Hospital Portal</h2>
          <p className="text-gray-500 mt-2">Sign in to manage your appointments</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              placeholder="admin@gmail.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex justify-end">
            <Link to="/forgot-password" size="sm" className="text-sm font-medium text-blue-600 hover:text-blue-500">
              Forgot Password?
            </Link>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 active:scale-[0.98] transition-all"
          >
            Login to System
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-gray-600">
            Don't have an account? {' '}
            <Link to="/register" className="text-blue-600 font-bold hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;