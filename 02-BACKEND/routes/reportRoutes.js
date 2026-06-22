const express = require('express');
const { generateRevenuePDF, generateOrdersExcel } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/revenue/pdf', protect, authorize('admin'), generateRevenuePDF);
router.get('/orders/excel', protect, authorize('admin'), generateOrdersExcel);

module.exports = router;
