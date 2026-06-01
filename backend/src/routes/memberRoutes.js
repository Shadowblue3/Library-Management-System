// src/routes/memberRoutes.js
const express = require('express');
const { getMembers, addMember } = require('../controllers/memberController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', protect, getMembers);
router.post('/', protect, addMember);

module.exports = router;
