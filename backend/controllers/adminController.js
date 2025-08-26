const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

exports.login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  db.get('SELECT * FROM admin WHERE username = ?', [username], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '2h' });
    res.json({ token });
  });
};

// ROOMS CRUD
exports.getRooms = (req, res) => {
  db.all('SELECT * FROM rooms', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.addRoom = (req, res) => {
  const { name, description, price, image } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });
  db.run(
    'INSERT INTO rooms (name, description, price, image) VALUES (?, ?, ?, ?)',
    [name, description || '', price, image || ''],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, description, price, image });
    }
  );
};

exports.updateRoom = (req, res) => {
  const { id } = req.params;
  const { name, description, price, image } = req.body;
  db.run(
    'UPDATE rooms SET name = ?, description = ?, price = ?, image = ? WHERE id = ?',
    [name, description, price, image, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
};

exports.deleteRoom = (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM rooms WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
};

// MENU CRUD
exports.getMenu = (req, res) => {
  db.all('SELECT * FROM menu', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.addMenu = (req, res) => {
  const { name, description, price, image } = req.body;
  if (!name || !price) return res.status(400).json({ error: 'Name and price are required' });
  db.run(
    'INSERT INTO menu (name, description, price, image) VALUES (?, ?, ?, ?)',
    [name, description || '', price, image || ''],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, description, price, image });
    }
  );
};

exports.updateMenu = (req, res) => {
  const { id } = req.params;
  const { name, description, price, image } = req.body;
  db.run(
    'UPDATE menu SET name = ?, description = ?, price = ?, image = ? WHERE id = ?',
    [name, description, price, image, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
};

exports.deleteMenu = (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM menu WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
}; 