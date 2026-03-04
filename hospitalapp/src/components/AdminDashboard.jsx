import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [allAppointments, setAllAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [newDoctor, setNewDoctor] = useState({ name: '', specialty: '', availableTime: '' });

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const [appRes, docRes] = await Promise.all([
        axios.get('http://localhost:5000/api/appointments/all', config),
        axios.get('http://localhost:5000/api/doctors/all')
      ]);
      setAllAppointments(appRes.data);
      setDoctors(docRes.data);
    } catch (err) {
      toast.error("Failed to sync data");
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    const loading = toast.loading("Adding doctor...");
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/doctors/add', newDoctor, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Doctor registered!", { id: loading });
      setNewDoctor({ name: '', specialty: '', availableTime: '' });
      fetchData();
    } catch (err) {
      toast.error("Error adding doctor", { id: loading });
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to remove this doctor?")) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/doctors/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Doctor removed");
      fetchData();
    } catch (err) {
      toast.error("Could not delete doctor");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/appointments/update/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Booking ${status}`);
      fetchData();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-slate-900 font-sans">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black">H</div>
          <div>
            <h1 className="text-lg font-bold leading-none">Admin Control</h1>
            <p className="text-xs text-slate-500 mt-1">Hospital Management System v2.0</p>
          </div>
        </div>
        <button 
          onClick={() => { localStorage.clear(); window.location.href="/login"; }}
          className="text-sm font-bold text-slate-500 hover:text-red-600 transition-colors"
        >
          Logout
        </button>
      </nav>

      <main className="max-w-7xl mx-auto p-6 lg:p-10">
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Appointments</p>
            <h3 className="text-3xl font-black mt-2">{allAppointments.length}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Medical Staff</p>
            <h3 className="text-3xl font-black mt-2 text-indigo-600">{doctors.length}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pending Tasks</p>
            <h3 className="text-3xl font-black mt-2 text-amber-500">
              {allAppointments.filter(a => a.status === 'Pending').length}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* LEFT SIDE: Management */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Form Section */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-bold flex items-center gap-2">Register Specialist</h2>
              </div>
              <form onSubmit={handleAddDoctor} className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Doctor Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={newDoctor.name} onChange={e => setNewDoctor({...newDoctor, name: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Area of Specialty</label>
                  <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={newDoctor.specialty} onChange={e => setNewDoctor({...newDoctor, specialty: e.target.value})} required />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Availability (e.g. 9AM - 5PM)</label>
                  <input type="text" className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all" value={newDoctor.availableTime} onChange={e => setNewDoctor({...newDoctor, availableTime: e.target.value})} required />
                </div>
                <button className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200">
                  Save Doctor Profile
                </button>
              </form>
            </section>

            {/* Staff List */}
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h2 className="font-bold">Medical Staff</h2>
                <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded text-slate-500">{doctors.length}</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
                {doctors.map(doc => (
                  <div key={doc.id} className="p-4 flex justify-between items-center hover:bg-slate-50 transition">
                    <div>
                      <p className="font-bold text-sm">{doc.name}</p>
                      <p className="text-xs text-indigo-600 font-semibold">{doc.specialty}</p>
                    </div>
                    <button onClick={() => deleteDoctor(doc.id)} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition">
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT SIDE: Appointments */}
          <div className="lg:col-span-8">
            <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100">
                <h2 className="font-bold">Active Appointment Requests</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 border-b border-slate-100">
                    <tr className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                      <th className="px-6 py-4">Patient Details</th>
                      <th className="px-6 py-4">Specialist / Time</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Decisions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {allAppointments.map(app => (
                      <tr key={app.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-5">
                          <p className="font-bold text-slate-800">{app.User?.name}</p>
                          <p className="text-xs text-slate-400">{app.User?.email}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-bold text-slate-700">{app.doctorName}</p>
                          <p className="text-xs text-slate-500">{app.date} • {app.time}</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${
                            app.status === 'Confirmed' 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : app.status === 'Cancelled' 
                              ? 'bg-red-100 text-red-700' 
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex gap-2 justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => updateStatus(app.id, 'Confirmed')} 
                              className="px-3 py-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-100"
                            >
                              Approve
                            </button>
                            <button 
                              onClick={() => updateStatus(app.id, 'Cancelled')} 
                              className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition"
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;