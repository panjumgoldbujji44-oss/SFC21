const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');

// Route files
const auth = require('./routes/authRoutes');
const food = require('./routes/foodRoutes');
const orders = require('./routes/orderRoutes');
const reservations = require('./routes/reservationRoutes');
const users = require('./routes/userRoutes');
const offers = require('./routes/offerRoutes');
const analytics = require('./routes/analyticsRoutes');
const upload = require('./routes/uploadRoutes');
const reports = require('./routes/reportRoutes');
const notifications = require('./routes/notificationRoutes');
const cart = require('./routes/cartRoutes');

// Load env vars
dotenv.config();

// Connect to database
// connectDB(); // Uncomment when valid MONGO_URI is added

const app = express();

// Body parser
app.use(express.json());

// Cookie parser
app.use(cookieParser());

// Enable CORS
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));

// Mount routers
app.use('/api/auth', auth);
app.use('/api/food', food);
app.use('/api/orders', orders);
app.use('/api/reservations', reservations);
app.use('/api/users', users);
app.use('/api/offers', offers);
app.use('/api/analytics', analytics);
app.use('/api/upload', upload);
app.use('/api/reports', reports);
app.use('/api/notifications', notifications);
app.use('/api/cart', cart);

app.get('/', (req, res) => {
    res.send('SFC Family Restaurant API is running...');
});

// Error middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
}

module.exports = app;
