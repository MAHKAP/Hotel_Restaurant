import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Menu from './pages/Menu';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminRooms from './pages/AdminRooms';
import AdminMenu from './pages/AdminMenu';

function App() {
  const isAdminAuth = !!localStorage.getItem('adminToken');
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <header className="sticky top-0 z-50">
          <nav className="container mx-auto flex items-center justify-between py-4 px-4 mt-4 rounded-xl shadow-lg bg-gradient-to-r from-blue-800 via-blue-600 to-blue-400">
            <div className="text-2xl font-extrabold text-white tracking-wide drop-shadow">Hotel & Restaurant</div>
            <ul className="flex space-x-6">
              <li><Link to="/" className="text-white font-semibold hover:text-yellow-300 transition">Home</Link></li>
              <li><Link to="/rooms" className="text-white font-semibold hover:text-yellow-300 transition">Rooms</Link></li>
              <li><Link to="/menu" className="text-white font-semibold hover:text-yellow-300 transition">Menu</Link></li>
              <li><Link to="/booking" className="text-white font-semibold hover:text-yellow-300 transition">Booking</Link></li>
              <li><Link to="/mybookings" className="text-white font-semibold hover:text-yellow-300 transition">My Bookings</Link></li>
              <li><Link to="/admin/login" className="text-white font-semibold hover:text-yellow-300 transition">Admin</Link></li>
            </ul>
          </nav>
        </header>
        <main className="container mx-auto py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/mybookings" element={<MyBookings />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={isAdminAuth ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
            <Route path="/admin/rooms" element={isAdminAuth ? <AdminRooms /> : <Navigate to="/admin/login" />} />
            <Route path="/admin/menu" element={isAdminAuth ? <AdminMenu /> : <Navigate to="/admin/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
