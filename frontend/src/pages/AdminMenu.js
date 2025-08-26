import React, { useEffect, useState } from 'react';

export default function AdminMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', description: '', price: '', image: '' });
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', description: '', price: '', image: '' });
  const token = localStorage.getItem('adminToken');

  const fetchMenu = () => {
    setLoading(true);
    fetch('http://localhost:5000/api/admin/menu', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setMenu(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load menu.');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMenu();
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
    fetch('http://localhost:5000/api/admin/menu', {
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
        fetchMenu();
      });
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditForm({
      name: item.name,
      description: item.description,
      price: item.price,
      image: item.image,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    fetch(`http://localhost:5000/api/admin/menu/${editId}`, {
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
        fetchMenu();
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    fetch(`http://localhost:5000/api/admin/menu/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(() => fetchMenu());
  };

  if (loading) return <p className="text-center text-gray-500">Loading menu...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-12 p-8 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Manage Menu</h2>
      {/* Add Menu Form */}
      <form className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleAdd}>
        <input name="name" value={form.name} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Menu Name" required />
        <input name="price" value={form.price} onChange={handleChange} className="border rounded px-3 py-2" placeholder="Price" type="number" required />
        <input name="image" value={form.image} onChange={handleChange} className="border rounded px-3 py-2 md:col-span-2" placeholder="Image URL (optional)" />
        <textarea name="description" value={form.description} onChange={handleChange} className="border rounded px-3 py-2 md:col-span-2" placeholder="Description" />
        <button type="submit" className="bg-blue-700 text-white py-2 rounded font-semibold hover:bg-blue-800 md:col-span-2">Add Menu Item</button>
      </form>
      {/* Menu Table */}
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
            {menu.map(item => (
              <tr key={item.id}>
                <td className="p-2 border">
                  <img src={item.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80'} alt={item.name} className="h-16 w-24 object-cover rounded" />
                </td>
                <td className="p-2 border font-semibold">{editId === item.id ? (
                  <input name="name" value={editForm.name} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" />
                ) : item.name}</td>
                <td className="p-2 border">{editId === item.id ? (
                  <textarea name="description" value={editForm.description} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" />
                ) : item.description}</td>
                <td className="p-2 border">{editId === item.id ? (
                  <input name="price" value={editForm.price} onChange={handleEditChange} className="border rounded px-2 py-1 w-full" type="number" />
                ) : `₹${item.price}`}</td>
                <td className="p-2 border">
                  {editId === item.id ? (
                    <>
                      <button onClick={handleUpdate} className="bg-green-600 text-white px-2 py-1 rounded mr-2 hover:bg-green-700">Save</button>
                      <button onClick={() => setEditId(null)} className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEdit(item)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600">Edit</button>
                      <button onClick={() => handleDelete(item.id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Delete</button>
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