const express = require('express');
const { getCart, addToCart, removeFromCart, updateQuantity, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All cart routes require authentication

router
    .route('/')
    .get(getCart)
    .post(addToCart)
    .put(updateQuantity)
    .delete(clearCart);

router.route('/:itemId').delete(removeFromCart);

module.exports = router;
