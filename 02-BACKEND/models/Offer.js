const mongoose = require('mongoose');

const OfferSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add an offer title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    discountType: {
        type: String,
        enum: ['Percentage', 'Flat', 'Buy One Get One', 'Combo'],
        required: true
    },
    discountValue: {
        type: Number,
        required: function() {
            return this.discountType === 'Percentage' || this.discountType === 'Flat';
        }
    },
    couponCode: {
        type: String,
        uppercase: true,
        trim: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    validUntil: {
        type: Date
    },
    imageUrl: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Offer', OfferSchema);
