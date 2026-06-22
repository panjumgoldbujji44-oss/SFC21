const FoodItem = require('../models/FoodItem');
const Category = require('../models/Category');

// @desc    Get all food items
// @route   GET /api/food
// @access  Public
exports.getFoodItems = async (req, res, next) => {
    try {
        let query;
        const reqQuery = { ...req.query };
        const removeFields = ['select', 'sort', 'page', 'limit'];
        removeFields.forEach(param => delete reqQuery[param]);

        let queryStr = JSON.stringify(reqQuery);
        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

        query = FoodItem.find(JSON.parse(queryStr)).populate({
            path: 'category',
            select: 'name'
        });

        const foods = await query;
        res.status(200).json({ success: true, count: foods.length, data: foods });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single food item
// @route   GET /api/food/:id
// @access  Public
exports.getFoodItem = async (req, res, next) => {
    try {
        const food = await FoodItem.findById(req.params.id).populate('category');
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }
        res.status(200).json({ success: true, data: food });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new food item
// @route   POST /api/food
// @access  Private/Admin
exports.createFoodItem = async (req, res, next) => {
    try {
        const food = await FoodItem.create(req.body);
        res.status(201).json({ success: true, data: food });
    } catch (error) {
        next(error);
    }
};

// @desc    Update food item
// @route   PUT /api/food/:id
// @access  Private/Admin
exports.updateFoodItem = async (req, res, next) => {
    try {
        let food = await FoodItem.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }
        food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: food });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete food item
// @route   DELETE /api/food/:id
// @access  Private/Admin
exports.deleteFoodItem = async (req, res, next) => {
    try {
        const food = await FoodItem.findById(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }
        await food.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};
