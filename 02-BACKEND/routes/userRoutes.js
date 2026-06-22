const express = require('express');
const { getUsers, getUser, updateProfile } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.put('/profile', protect, updateProfile);

// Admin routes
router.route('/')
    .get(protect, authorize('admin'), getUsers);

router.route('/:id')
    .get(protect, authorize('admin'), getUser);

module.exports = router;
