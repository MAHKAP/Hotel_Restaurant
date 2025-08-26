import React, { useEffect, useState } from 'react';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/rooms')
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load rooms.');
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading rooms...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Our Rooms</h2>
      {rooms.length === 0 ? (
        <p className="text-center text-gray-500">No rooms available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map(room => (
            <div key={room.id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
              <img
                src={room.image || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80'}
                alt={room.name}
                className="h-32 w-full object-cover rounded mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
              <p className="text-gray-600 mb-2 text-center">{room.description}</p>
              <div className="text-lg font-bold text-blue-700">₹{room.price}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 