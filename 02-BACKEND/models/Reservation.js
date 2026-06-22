const mongoose = require('mongoose');

const ReservationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    date: {
        type: Date,
        required: [true, 'Please add a reservation date']
    },
    time: {
        type: String,
        required: [true, 'Please add a reservation time']
    },
    guests: {
        type: Number,
        required: [true, 'Please specify the number of guests'],
        min: 1,
        max: 20
    },
    notes: {
        type: String,
        maxlength: 500
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending'
    },
    tableAssigned: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Reservation', ReservationSchema);
