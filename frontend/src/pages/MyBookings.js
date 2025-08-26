import React from 'react';

export default function MyBookings() {
  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      <form className="mb-6">
        <label className="block mb-1 font-medium">Enter your email to view bookings</label>
        <input type="email" className="w-full border rounded px-3 py-2 mb-2" required />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">View Bookings</button>
      </form>
      <div id="bookings-list">
        {/* Bookings will be listed here */}
        <p className="text-gray-500">No bookings to show.</p>
      </div>
    </div>
  );
} 