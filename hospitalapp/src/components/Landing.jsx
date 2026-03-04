import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-black text-blue-600 tracking-tighter">
          CARE<span className="text-slate-800">PORTAL</span>
        </div>
        <div className="space-x-4">
          <Link to="/login" className="px-6 py-2 font-bold text-slate-600 hover:text-blue-600 transition">Login</Link>
          <Link to="/register" className="px-6 py-2 bg-blue-600 text-white rounded-full font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight">
            Your Health, <br />
            <span className="text-blue-600">Our Priority.</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-lg mx-auto lg:mx-0">
            Book appointments with world-class specialists in seconds. 
            Manage your medical history and stay connected with your healthcare providers effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link to="/register" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition shadow-xl">
              Book Appointment Now
            </Link>
            <div className="flex items-center gap-2 px-4 py-2">
              <span className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                ))}
              </span>
              <p className="text-sm font-medium text-slate-500 underline">500+ Happy Patients</p>
            </div>
          </div>
        </div>

        {/* Hero Visual Block */}
        <div className="lg:w-1/2 mt-16 lg:mt-0 relative">
          <div className="w-full h-[400px] bg-blue-50 rounded-[40px] relative overflow-hidden flex items-center justify-center">
             <div className="text-blue-200 text-9xl font-black opacity-20 select-none">MEDICAL</div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white p-6 rounded-3xl shadow-2xl border border-blue-100 animate-bounce">
                    <p className="text-4xl">🩺</p>
                </div>
             </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-3xl">📅</div>
              <h3 className="text-xl font-bold text-slate-800">Easy Booking</h3>
              <p className="text-slate-500">Pick your doctor and schedule your visit in less than 2 minutes.</p>
            </div>
            <div className="space-y-4">
              <div className="text-3xl">👨‍⚕️</div>
              <h3 className="text-xl font-bold text-slate-800">Top Specialists</h3>
              <p className="text-slate-500">Access our verified network of expert doctors across all specialties.</p>
            </div>
            <div className="space-y-4">
              <div className="text-3xl">🔒</div>
              <h3 className="text-xl font-bold text-slate-800">Secure Records</h3>
              <p className="text-slate-500">Your medical data is encrypted and accessible only by you and your doctor.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;