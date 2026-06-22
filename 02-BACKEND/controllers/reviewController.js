const Review = require('../models/Review');
const FoodItem = require('../models/FoodItem');

// @desc    Get reviews for a food item
// @route   GET /api/food/:foodId/reviews
// @access  Public
exports.getReviews = async (req, res, next) => {
    try {
        const reviews = await Review.find({ foodItem: req.params.foodId }).populate('user', 'name');

        res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Add review
// @route   POST /api/food/:foodId/reviews
// @access  Private
exports.addReview = async (req, res, next) => {
    try {
        req.body.foodItem = req.params.foodId;
        req.body.user = req.user.id;

        const food = await FoodItem.findById(req.params.foodId);
        if (!food) {
            return res.status(404).json({ success: false, message: 'Food item not found' });
        }

        const review = await Review.create(req.body);

        // Update food item average rating
        const reviews = await Review.find({ foodItem: req.params.foodId });
        const avg = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
        food.rating = avg;
        await food.save();

        res.status(201).json({
            success: true,
            data: review
        });
    } catch (error) {
        next(error);
    }
};
