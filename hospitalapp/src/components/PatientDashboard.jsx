import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [bookingData, setBookingData] = useState({ doctorId: '', date: '', time: '', reason: '' });
  const [editingId, setEditingId] = useState(null);
  
  // Get user name for the personalized greeting
  const userName = localStorage.getItem('userName') || 'Patient';

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [appRes, docRes] = await Promise.all([
        axios.get('http://localhost:5000/api/appointments/my-appointments', config),
        axios.get('http://localhost:5000/api/doctors/all')
      ]);
      setAppointments(appRes.data);
      setDoctors(docRes.data);
    } catch (err) {
      console.error("Fetch failed");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const startEdit = (app) => {
    const doctor = doctors.find(d => d.name === app.doctorName);
    setBookingData({
      doctorId: doctor ? doctor.id : '',
      date: app.date,
      time: app.time,
      reason: app.reason || ''
    });
    setEditingId(app.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!bookingData.doctorId) return toast.error("Please select a doctor");

    const loadingToast = toast.loading(editingId ? "Updating request..." : "Processing request...");
    try {
      const token = localStorage.getItem('token');
      const selectedDoc = doctors.find(d => d.id === parseInt(bookingData.doctorId));
      const payload = { ...bookingData, doctorName: selectedDoc.name };

      if (editingId) {
        await axios.put(`http://localhost:5000/api/appointments/update/${editingId}`, 
          payload, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Appointment updated!", { id: loadingToast });
      } else {
        await axios.post('http://localhost:5000/api/appointments/book', 
          payload, 
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Appointment requested!", { id: loadingToast });
      }

      setBookingData({ doctorId: '', date: '', time: '', reason: '' });
      setEditingId(null);
      fetchData();
    } catch (err) {
      toast.error("Action failed", { id: loadingToast });
    }
  };

  const cancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel?")) return;
    const loadingToast = toast.loading("Cancelling...");
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/appointments/update/${id}`, 
        { status: 'Cancelled' }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Appointment cancelled.", { id: loadingToast });
      fetchData(); 
    } catch (err) {
      toast.error("Failed to cancel", { id: loadingToast });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100">C</div>
          <div>
            <h1 className="text-lg font-bold leading-none tracking-tight">CarePortal</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Patient Access</p>
          </div>
        </div>
        <button 
          onClick={() => { localStorage.clear(); window.location.href="/login"; }}
          className="text-sm font-bold text-slate-400 hover:text-red-500 transition-colors"
        >
          Sign Out
        </button>
      </nav>

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        {/* Welcome Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-black text-slate-800">Welcome back, {userName}</h2>
          <p className="text-slate-500 mt-1 font-medium">Here is a summary of your health schedule.</p>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Visits</p>
            <h3 className="text-3xl font-black mt-2 text-blue-600">
                {appointments.filter(a => a.status === 'Confirmed').length}
            </h3>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pending Approval</p>
            <h3 className="text-3xl font-black mt-2 text-amber-500">
                {appointments.filter(a => a.status === 'Pending').length}
            </h3>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total History</p>
            <h3 className="text-3xl font-black mt-2">{appointments.length}</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT: Booking Form */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-28">
              <div className={`p-6 border-b border-slate-100 ${editingId ? 'bg-orange-50' : 'bg-slate-50/50'}`}>
                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                  {editingId ? '⚡ Update Appointment' : '📅 Request Appointment'}
                </h2>
              </div>
              <form onSubmit={handleBooking} className="p-6 space-y-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Specialist</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium text-sm"
                    value={bookingData.doctorId}
                    onChange={e => setBookingData({...bookingData, doctorId: e.target.value})}
                    required
                  >
                    <option value="">Choose a doctor</option>
                    {doctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name} — {doc.specialty}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Preferred Date</label>
                    <input type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" value={bookingData.date} onChange={e => setBookingData({...bookingData, date: e.target.value})} required />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Preferred Time</label>
                    <input type="time" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm" value={bookingData.time} onChange={e => setBookingData({...bookingData, time: e.target.value})} required />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Reason for Visit</label>
                  <textarea rows="2" placeholder="Describe symptoms..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={bookingData.reason} onChange={e => setBookingData({...bookingData, reason: e.target.value})} />
                </div>

                <button className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg ${editingId ? 'bg-orange-500 hover:bg-orange-600 shadow-orange-100' : 'bg-slate-900 hover:bg-blue-600 shadow-slate-200'}`}>
                  {editingId ? "Save Changes" : "Confirm Request"}
                </button>
                
                {editingId && (
                  <button 
                    type="button"
                    onClick={() => { setEditingId(null); setBookingData({ doctorId: '', date: '', time: '', reason: '' }); }}
                    className="w-full text-xs font-bold text-slate-400 hover:text-slate-600 transition"
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* RIGHT: Appointments List */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="font-bold text-slate-800">Your Medical Schedule</h2>
                <button onClick={fetchData} className="text-xs font-bold text-blue-600 hover:underline">Refresh</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 border-b border-slate-100">
                    <tr className="text-[10px] text-slate-400 uppercase font-black tracking-widest">
                      <th className="px-6 py-4">Specialist</th>
                      <th className="px-6 py-4">Schedule</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {appointments.length > 0 ? appointments.map(app => (
                      <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-800">{app.doctorName}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Primary Care</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold text-slate-700">{app.date}</p>
                          <p className="text-xs text-slate-500">{app.time}</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${
                            app.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                            app.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-right">
                          <div className="flex gap-3 justify-end items-center">
                            {app.status === 'Pending' && (
                              <button onClick={() => startEdit(app)} className="text-[10px] font-black text-blue-600 uppercase hover:underline">
                                Edit
                              </button>
                            )}
                            {app.status !== 'Cancelled' && (
                              <button onClick={() => cancelAppointment(app.id)} className="text-[10px] font-black text-red-400 uppercase hover:text-red-600 transition">
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="4" className="px-6 py-20 text-center">
                          <p className="text-slate-400 text-sm italic">You haven't booked any appointments yet.</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;