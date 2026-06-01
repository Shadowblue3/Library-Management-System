// src/routes/loanRoutes.js
const express = require('express');
const { issueBook, returnBook } = require('../controllers/loanController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/issue', protect, issueBook);
router.post('/return', protect, returnBook);

module.exports = router;
