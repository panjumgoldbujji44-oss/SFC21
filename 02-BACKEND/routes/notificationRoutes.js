const express = require('express');
const { getNotifications, markAsRead, markAllAsRead } = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(protect, authorize('admin'), getNotifications);

router.route('/read-all')
    .put(protect, authorize('admin'), markAllAsRead);

router.route('/:id/read')
    .put(protect, authorize('admin'), markAsRead);

module.exports = router;
