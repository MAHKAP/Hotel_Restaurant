const express = require('express');
const router = express.Router();
const guestController = require('../controllers/guestController');

// Get all rooms
router.get('/rooms', guestController.getRooms);

// Get all menu items
router.get('/menu', guestController.getMenu);

// Create a new booking
router.post('/bookings', guestController.createBooking);

// (Optional) Get bookings by guest email
router.get('/bookings/:email', guestController.getBookingsByEmail);

router.get('/bookings', (req, res) => {
    const db = require('../db');
    db.all('SELECT * FROM bookings', [], (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

module.exports = router; 