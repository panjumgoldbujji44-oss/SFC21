const express = require('express');
const { createReservation, getMyReservations, getReservations, updateReservation } = require('../controllers/reservationController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, createReservation)
    .get(protect, authorize('admin'), getReservations);

router.route('/myreservations')
    .get(protect, getMyReservations);

router.route('/:id')
    .put(protect, authorize('admin'), updateReservation);

module.exports = router;
