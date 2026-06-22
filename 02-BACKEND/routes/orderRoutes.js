const express = require('express');
const { createOrder, getMyOrders, getOrders, updateOrder } = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, createOrder)
    .get(protect, authorize('admin'), getOrders);

router.route('/myorders')
    .get(protect, getMyOrders);

router.route('/:id')
    .put(protect, authorize('admin'), updateOrder);

module.exports = router;
