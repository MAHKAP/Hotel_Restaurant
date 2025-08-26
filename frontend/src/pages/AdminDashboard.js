import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };
  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded shadow text-center">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
      <div className="flex flex-col md:flex-row justify-center gap-6 mb-6">
        <Link to="/admin/rooms" className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition">Manage Rooms</Link>
        <Link to="/admin/menu" className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition">Manage Menu</Link>
      </div>
      <button onClick={handleLogout} className="mt-4 text-red-600 hover:underline">Logout</button>
    </div>
  );
} 