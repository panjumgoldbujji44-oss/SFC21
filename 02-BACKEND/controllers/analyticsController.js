const Order = require('../models/Order');
const User = require('../models/User');
const Reservation = require('../models/Reservation');

// @desc    Get dashboard statistics
// @route   GET /api/analytics
// @access  Private/Admin
exports.getDashboardStats = async (req, res, next) => {
    try {
        const totalOrders = await Order.countDocuments();
        const totalCustomers = await User.countDocuments({ role: 'customer' });
        const totalReservations = await Reservation.countDocuments();

        const revenueAggregation = await Order.aggregate([
            { $match: { status: { $ne: 'Cancelled' } } },
            { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
        ]);
        
        const totalRevenue = revenueAggregation.length > 0 ? revenueAggregation[0].totalRevenue : 0;

        res.status(200).json({
            success: true,
            data: {
                totalOrders,
                totalCustomers,
                totalReservations,
                totalRevenue
            }
        });
    } catch (error) {
        next(error);
    }
};
