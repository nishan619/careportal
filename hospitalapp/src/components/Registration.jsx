import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Registration = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  // Password validation logic
  const validations = {
    length: formData.password.length >= 8,
    upper: /[A-Z]/.test(formData.password),
    lower: /[a-z]/.test(formData.password),
    number: /[0-9!@#$%^&*]/.test(formData.password),
  };

  const isPasswordStrong = Object.values(validations).every(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isPasswordStrong) {
      return toast.error("Please meet all password requirements.");
    }

    const loadingId = toast.loading("Creating account...");
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      toast.success("Account created! Please login.", { id: loadingId });
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed", { id: loadingId });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">Join Us</h2>
          <p className="text-gray-500 mt-2 font-medium">Create your patient portal account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Full Name</label>
            <input 
              type="text" placeholder="John Doe" required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Email Address</label>
            <input 
              type="email" placeholder="john@example.com" required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Create Password</label>
            <input 
              type="password" placeholder="••••••••" required
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all mb-2"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />

            {/* Password Requirement Checklist */}
            <div className="p-4 bg-slate-50 rounded-xl space-y-2 mt-2 border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Security Checklist</p>
              <div className="grid grid-cols-2 gap-2">
                <Requirement label="8+ Characters" met={validations.length} />
                <Requirement label="Uppercase" met={validations.upper} />
                <Requirement label="Lowercase" met={validations.lower} />
                <Requirement label="Number/Symbol" met={validations.number} />
              </div>
            </div>
          </div>

          <button 
            disabled={!isPasswordStrong && formData.password.length > 0}
            className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg ${
              isPasswordStrong 
              ? 'bg-slate-900 text-white hover:bg-blue-600 shadow-blue-100' 
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            Create Account
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-medium text-gray-600">
          Already registered? <Link to="/login" className="text-blue-600 font-bold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

// Helper component for the checklist items
const Requirement = ({ label, met }) => (
  <div className="flex items-center gap-2">
    <div className={`w-1.5 h-1.5 rounded-full ${met ? 'bg-emerald-500' : 'bg-gray-300'}`} />
    <span className={`text-[11px] font-bold ${met ? 'text-emerald-600' : 'text-gray-400'}`}>
      {label}
    </span>
  </div>
);

export default Registration;