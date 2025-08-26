import React, { useEffect, useState } from 'react';

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/menu')
      .then(res => res.json())
      .then(data => {
        setMenu(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load menu.');
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center text-gray-500">Loading menu...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Our Menu</h2>
      {menu.length === 0 ? (
        <p className="text-center text-gray-500">No menu items available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menu.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
              <img
                src={item.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80'}
                alt={item.name}
                className="h-32 w-full object-cover rounded mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
              <p className="text-gray-600 mb-2 text-center">{item.description}</p>
              <div className="text-lg font-bold text-blue-700">₹{item.price}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 