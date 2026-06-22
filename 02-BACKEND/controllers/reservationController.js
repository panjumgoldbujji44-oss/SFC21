const Reservation = require('../models/Reservation');

// @desc    Create new reservation
// @route   POST /api/reservations
// @access  Private
exports.createReservation = async (req, res, next) => {
    try {
        req.body.user = req.user.id;

        const reservation = await Reservation.create(req.body);

        // Create Notification
        const Notification = require('../models/Notification');
        await Notification.create({
            message: `New table reservation requested by ${req.user.name} for ${reservation.guests} guests`,
            type: 'Reservation',
            linkId: reservation._id
        });

        res.status(201).json({
            success: true,
            data: reservation
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged in user reservations
// @route   GET /api/reservations/myreservations
// @access  Private
exports.getMyReservations = async (req, res, next) => {
    try {
        const reservations = await Reservation.find({ user: req.user.id }).sort('-createdAt');

        res.status(200).json({
            success: true,
            count: reservations.length,
            data: reservations
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin
exports.getReservations = async (req, res, next) => {
    try {
        const reservations = await Reservation.find().populate('user', 'name email phone').sort('-createdAt');

        res.status(200).json({
            success: true,
            count: reservations.length,
            data: reservations
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update reservation status
// @route   PUT /api/reservations/:id
// @access  Private/Admin
exports.updateReservation = async (req, res, next) => {
    try {
        let reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({ success: false, message: 'Reservation not found' });
        }

        reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: reservation
        });
    } catch (error) {
        next(error);
    }
};
