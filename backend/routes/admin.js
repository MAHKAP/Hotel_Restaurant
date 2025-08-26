const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authenticateToken = require('../middleware/auth');

// Admin login
router.post('/login', adminController.login);

// Rooms CRUD (protected)
router.get('/rooms', authenticateToken, adminController.getRooms);
router.post('/rooms', authenticateToken, adminController.addRoom);
router.put('/rooms/:id', authenticateToken, adminController.updateRoom);
router.delete('/rooms/:id', authenticateToken, adminController.deleteRoom);

// Menu CRUD (protected)
router.get('/menu', authenticateToken, adminController.getMenu);
router.post('/menu', authenticateToken, adminController.addMenu);
router.put('/menu/:id', authenticateToken, adminController.updateMenu);
router.delete('/menu/:id', authenticateToken, adminController.deleteMenu);

module.exports = router; 