const express = require('express');
const { getFoodItems, getFoodItem, createFoodItem, updateFoodItem, deleteFoodItem } = require('../controllers/foodController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

const reviewRouter = require('./reviewRoutes');
router.use('/:foodId/reviews', reviewRouter);

router.route('/')
    .get(getFoodItems)
    .post(protect, authorize('admin'), createFoodItem);

router.route('/:id')
    .get(getFoodItem)
    .put(protect, authorize('admin'), updateFoodItem)
    .delete(protect, authorize('admin'), deleteFoodItem);

module.exports = router;
