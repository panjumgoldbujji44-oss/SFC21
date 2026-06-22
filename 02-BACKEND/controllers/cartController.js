const Cart = require('../models/Cart');

// Helper to recalculate totals
const calculateTotals = (cart) => {
    cart.totalQuantity = cart.items.reduce((acc, item) => acc + item.quantity, 0);
    cart.totalAmount = cart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    return cart;
};

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id }).populate('items.foodItem', 'name images price');
        
        if (!cart) {
            cart = await Cart.create({ user: req.user.id, items: [] });
        }
        
        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Add item to cart or update quantity
// @route   POST /api/cart
// @access  Private
exports.addToCart = async (req, res, next) => {
    try {
        const { foodItem, quantity, price } = req.body;

        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            cart = new Cart({ user: req.user.id, items: [] });
        }

        const itemIndex = cart.items.findIndex(p => p.foodItem.toString() === foodItem);

        if (itemIndex > -1) {
            // product exists in the cart, update the quantity
            cart.items[itemIndex].quantity += quantity || 1;
        } else {
            // product does not exists in cart, add new item
            cart.items.push({ foodItem, quantity: quantity || 1, price });
        }

        cart = calculateTotals(cart);
        await cart.save();

        cart = await Cart.findById(cart._id).populate('items.foodItem', 'name images price');

        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
exports.removeFromCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.foodItem.toString() !== req.params.itemId);

        cart = calculateTotals(cart);
        await cart.save();

        cart = await Cart.findById(cart._id).populate('items.foodItem', 'name images price');

        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart
// @access  Private
exports.updateQuantity = async (req, res, next) => {
    try {
        const { foodItem, quantity } = req.body;
        
        let cart = await Cart.findOne({ user: req.user.id });

        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(p => p.foodItem.toString() === foodItem);

        if (itemIndex > -1) {
            if (quantity <= 0) {
                cart.items.splice(itemIndex, 1);
            } else {
                cart.items[itemIndex].quantity = quantity;
            }
        }

        cart = calculateTotals(cart);
        await cart.save();

        cart = await Cart.findById(cart._id).populate('items.foodItem', 'name images price');

        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        next(error);
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res, next) => {
    try {
        let cart = await Cart.findOne({ user: req.user.id });

        if (cart) {
            cart.items = [];
            cart.totalQuantity = 0;
            cart.totalAmount = 0;
            await cart.save();
        }

        res.status(200).json({ success: true, data: cart });
    } catch (error) {
        next(error);
    }
};
