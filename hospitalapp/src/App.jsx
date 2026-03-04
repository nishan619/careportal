import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Login from "./components/Login";
import Registration from "./components/Registration";
import ForgetPassword from "./components/ForgetPassword";
import PatientDashboard from "./components/PatientDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Landing from "./components/Landing";

// 🔒 Protected Route: Only logged-in users with the right role can enter
const ProtectedRoute = ({ children, allowedRole }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    // If an admin tries to go to patient dashboard, or vice versa
    return role === "admin" 
      ? <Navigate to="/admin-dashboard" replace /> 
      : <Navigate to="/patient-dashboard" replace />;
  }

  return children;
};

// 🔓 Public Route: Prevents logged-in users from seeing Login/Register
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token) {
    return role === "admin" 
      ? <Navigate to="/admin-dashboard" replace /> 
      : <Navigate to="/patient-dashboard" replace />;
  }

  return children;
};

function App() {
  return (
    <Router>
      {/* Toast Notifications */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: { borderRadius: '10px', background: '#333', color: '#fff' }
        }} 
      />
      
      <Routes>
        {/* 1. Public Pages */}
        <Route path="/" element={<Landing />} />
        
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        
        <Route path="/register" element={
          <PublicRoute>
            <Registration />
          </PublicRoute>
        } />
        
        <Route path="/forgot-password" element={<ForgetPassword />} />

        {/* 2. Patient Protected Routes */}
        <Route 
          path="/patient-dashboard" 
          element={
            <ProtectedRoute allowedRole="user">
              <PatientDashboard />
            </ProtectedRoute>
          } 
        />

        {/* 3. Admin Protected Routes */}
        <Route 
          path="/admin-dashboard" 
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* 4. Catch-All Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;