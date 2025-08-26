const db = require('../db');
const bcrypt = require('bcryptjs');

const init = async () => {
  db.serialize(() => {
    // Admin table
    db.run(`CREATE TABLE IF NOT EXISTS admin (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )`);

    // Rooms table
    db.run(`CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      image TEXT
    )`);

    // Menu table
    db.run(`CREATE TABLE IF NOT EXISTS menu (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      image TEXT
    )`);

    // Bookings table
    db.run(`CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      guest_name TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      room_id INTEGER,
      menu_id INTEGER,
      date TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      FOREIGN KEY(room_id) REFERENCES rooms(id),
      FOREIGN KEY(menu_id) REFERENCES menu(id)
    )`);

    // Seed default admin if not exists
    db.get('SELECT * FROM admin WHERE username = ?', ['admin'], async (err, row) => {
      if (!row) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        db.run('INSERT INTO admin (username, password) VALUES (?, ?)', ['admin', hashedPassword]);
        console.log('Default admin user created: admin / admin123');
      }
    });
  });
};

init(); 