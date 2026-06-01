// src/routes/bookRoutes.js
const express = require('express');
const { getBooks, addBook } = require('../controllers/bookController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getBooks);
router.post('/', protect, admin, addBook);

module.exports = router;
