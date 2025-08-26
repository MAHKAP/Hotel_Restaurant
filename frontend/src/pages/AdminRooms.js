import React, { useEffect, useState } from 'react';

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '' });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', description: '', price: '', image: '' });
  const token = localStorage.getItem('adminToken');

  const fetchRooms = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/admin/rooms', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setRooms(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load rooms.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRooms();
    // eslint-disable-next-line
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    fetch('http://localhost:5000/api/admin/rooms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    })
      .then(res => res.json())
      .then(() => {
        setForm({ name: '', description: '', price: '', image: '' });
        fetchRooms();
      });
  };

  const handleEdit = (room) => {
    setEditId(room.id);
    setEditForm({
      name: room.name,
      description: room.description,
      price: room.price,
      image: room.image,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/api/admin/rooms/${editId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ ...editForm, price: Number(editForm.price) }),
    })
      .then(res => res.json())
      .then(() => {
        setEditId(null);
        setEditForm({ name: '', description: '', price: '', image: '' });
        fetchRooms();
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this room?')) return;
    fetch(`http://localhost:5000/api/admin/rooms/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(() => fetchRooms());
  };

  if (loading) return <p className="text-center text-gray-500">Loading rooms...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Manage Rooms</h2>
      {/* Add Room Form */}
      <form className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleAdd}>
        <input name="name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Room Name" required />
        <input name="price" value={form.price} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Price" type="number" required />
        <input name="image" value={form.image} onChange={handleChange} className="border rounded px-3 py-2 md:col-span-2" placeholder="Image URL (optional)" />
        <textarea name="description" value={form.description} onChange={handleChange} className="border rounded px-3 py-2 md:col-span-2" placeholder="Description" />
        <button type="submit" className="bg-blue-700 text-white py-2 rounded font-semibold hover:bg-blue-800 md:col-span-2">Add Room</button>
      </form>
      {/* Rooms Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Image</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map(room => (
              <tr key={room.id}>
                <td className="p-2 border">
                  <img src={room.image || 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80'} alt={room.name} className="h-16 w-24 object-cover rounded" />
                </td>
                <td className="p-2 border font-semibold">{editId === room.id ? (
                  <input name="name" value={editForm.name} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" />
                ) : room.name}</td>
                <td className="p-2 border">{editId === room.id ? (
                  <textarea name="description" value={editForm.description} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" />
                ) : room.description}</td>
                <td className="p-2 border">{editId === room.id ? (
                  <input name="price" value={editForm.price} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" type="number" />
                ) : `₹${room.price}`}</td>
                <td className="p-2 border">
                  {editId === room.id ? (
                    <>
                      <button onClick={handleUpdate} className="bg-green-600 text-white px-2 py-1 rounded mr-2 hover:bg-green-700">Save</button>
                      <button onClick={() => setEditId(null)} className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(room)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600">Edit</button>
                      <button onClick={() => handleDelete(room.id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
} 