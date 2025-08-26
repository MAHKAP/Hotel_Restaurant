const db = require('../db');

exports.getRooms = (req, res) => {
  db.all('SELECT * FROM rooms', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.getMenu = (req, res) => {
  db.all('SELECT * FROM menu', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.createBooking = (req, res) => {
  const { guest_name, guest_email, room_id, menu_id, date } = req.body;
  console.log('Received booking:', req.body); // <-- Add this line
  if (!guest_name || !guest_email || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  db.run(
    'INSERT INTO bookings (guest_name, guest_email, room_id, menu_id, date) VALUES (?, ?, ?, ?, ?)',
    [guest_name, guest_email, room_id || null, menu_id || null, date],
    function (err) {
      if (err) {
        console.error('DB Insert Error:', err); // <-- Add this line
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, guest_name, guest_email, room_id, menu_id, date });
    }
  );
};

exports.getBookingsByEmail = (req, res) => {
  const { email } = req.params;
  db.all('SELECT * FROM bookings WHERE guest_email = ?', [email], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}; 