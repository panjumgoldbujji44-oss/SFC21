const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a category name'],
        unique: true,
        trim: true,
        maxlength: [50, 'Name can not be more than 50 characters']
    },
    image: {
        type: String,
        required: [true, 'Please add a category image URL']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Category', CategorySchema);
