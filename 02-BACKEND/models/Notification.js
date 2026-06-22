const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['Order', 'Reservation', 'System'],
        required: true
    },
    isRead: {
        type: Boolean,
        default: false
    },
    linkId: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Notification', NotificationSchema);
