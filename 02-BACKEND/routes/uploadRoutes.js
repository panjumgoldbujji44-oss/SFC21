const express = require('express');
const router = express.Router();
const { upload } = require('../config/cloudinary');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('admin'), upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'Please upload a file' });
    }
    
    res.status(200).json({
        success: true,
        data: {
            url: req.file.path
        }
    });
});

module.exports = router;
