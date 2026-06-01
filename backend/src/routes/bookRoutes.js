// src/routes/bookRoutes.js
const express = require('express');
const { getBooks, addBook, getCategories, getAuthors } = require('../controllers/bookController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getBooks);
router.post('/', protect, admin, addBook);
router.get('/categories', protect, admin, getCategories);
router.get('/authors', protect, admin, getAuthors);

module.exports = router;
