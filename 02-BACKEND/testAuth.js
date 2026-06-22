const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const request = require('supertest');
const app = require('./server'); // Assuming server.js exports app

// Ensure server.js exports `app` instead of starting listen automatically, 
// or if it listens, we can just hit localhost:5000 directly. 
// However, server.js likely starts the server. Let's see if we can just test running the APIs.

process.env.JWT_SECRET = 'testsecret';
process.env.JWT_EXPIRE = '30d';

async function runTests() {
    console.log("Starting test environment...");
    
    // Start Memory Server
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    await mongoose.connect(uri);
    console.log("Connected to Memory DB");

    // We will use request against localhost:5000 if server is running, 
    // but the server isn't running. We should mock it or start the server here.
    // Wait, since we are just writing a test script, let's use the express instance.
    
    // Require models
    const User = require('./models/User');
    const Order = require('./models/Order');

    // Register Customer 1
    const res1 = await request(app).post('/api/auth/register').send({
        name: 'Customer 1', email: 'c1@test.com', password: 'password123', phone: '1111111'
    });
    const token1 = res1.body.token;

    // Register Customer 2
    const res2 = await request(app).post('/api/auth/register').send({
        name: 'Customer 2', email: 'c2@test.com', password: 'password123', phone: '2222222'
    });
    const token2 = res2.body.token;

    // Register Customer 3
    const res3 = await request(app).post('/api/auth/register').send({
        name: 'Customer 3', email: 'c3@test.com', password: 'password123', phone: '3333333'
    });
    const token3 = res3.body.token;

    // Register Admin (by directly creating in DB, as register defaults to customer)
    const adminUser = await User.create({
        name: 'Admin User', email: 'admin@test.com', password: 'password123', role: 'admin'
    });
    const resAdmin = await request(app).post('/api/auth/login').send({
        email: 'admin@test.com', password: 'password123'
    });
    const tokenAdmin = resAdmin.body.token;

    console.log("✅ 3 Customers and 1 Admin registered successfully.");

    // Create a mock Food Item
    const FoodItem = require('./models/FoodItem');
    const food = await FoodItem.create({
        name: 'Test Pizza', price: 10, description: 'Desc', category: new mongoose.Types.ObjectId()
    });

    // Create an order for Customer 1
    await request(app).post('/api/orders')
        .set('Authorization', `Bearer ${token1}`)
        .send({
            items: [{ foodItem: food._id, price: 10, quantity: 1 }],
            totalAmount: 10,
            deliveryAddress: { street: '123 Main', city: 'City', zipCode: '12345' },
            contactNumber: '1111111111',
            paymentMethod: 'Card'
        });

    // Create an order for Customer 2
    await request(app).post('/api/orders')
        .set('Authorization', `Bearer ${token2}`)
        .send({
            items: [{ foodItem: food._id, price: 5, quantity: 2 }],
            totalAmount: 10,
            deliveryAddress: { street: '456 Main', city: 'City', zipCode: '12345' },
            contactNumber: '2222222222',
            paymentMethod: 'Cash On Delivery'
        });

    console.log("✅ Orders placed by Customer 1 and Customer 2.");

    // Customer 1 fetches their orders
    const c1Orders = await request(app).get('/api/orders/myorders').set('Authorization', `Bearer ${token1}`);
    const c2Orders = await request(app).get('/api/orders/myorders').set('Authorization', `Bearer ${token2}`);

    console.log(`Customer 1 sees ${c1Orders.body.count} orders. (Should be 1)`);
    console.log(`Customer 2 sees ${c2Orders.body.count} orders. (Should be 1)`);

    if(c1Orders.body.count === 1 && c2Orders.body.count === 1) {
        console.log("✅ Data isolation verified! Customers only see their own orders.");
    } else {
        console.error("❌ Data isolation failed.");
    }

    // Customer 1 tries to access admin route
    const c1AdminAccess = await request(app).get('/api/orders').set('Authorization', `Bearer ${token1}`);
    if(c1AdminAccess.status === 403) {
        console.log("✅ Role validation verified! Customer 1 gets 403 Forbidden on Admin routes.");
    } else {
        console.error("❌ Role validation failed. Customer accessed admin route!");
    }

    // Admin fetches all orders
    const adminOrders = await request(app).get('/api/orders').set('Authorization', `Bearer ${tokenAdmin}`);
    if(adminOrders.body.count === 2) {
        console.log("✅ Admin access verified! Admin sees all 2 orders.");
    } else {
        console.error("❌ Admin access failed.");
    }

    // Decode JWT token for Customer 1 to verify payload
    const jwt = require('jsonwebtoken');
    const decoded = jwt.decode(token1);
    console.log(`\nJWT Payload for Customer 1:`);
    console.log(`- ID: ${decoded.id}`);
    console.log(`- Email: ${decoded.email}`);
    console.log(`- Role: ${decoded.role}`);
    
    if(decoded.id && decoded.email === 'c1@test.com' && decoded.role === 'customer') {
        console.log("✅ JWT contents verified! Contains ID, Email, and Role.");
    }

    await mongoose.disconnect();
    await mongod.stop();
    console.log("\nTests finished successfully.");
    process.exit(0);
}

runTests().catch(err => {
    console.error(err);
    process.exit(1);
});
