const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const fs = require('fs');
const app = require('./server'); // Import the express app
const User = require('./models/User');
const Category = require('./models/Category');
const FoodItem = require('./models/FoodItem');

// Set environment variables
process.env.JWT_SECRET = 'localdevelopmentsecret123';
process.env.JWT_EXPIRE = '30d';
process.env.PORT = 5000;
process.env.CLIENT_URL = 'http://localhost:5173';

async function startLocalServer() {
    console.log("Starting Local Development Server with In-Memory Database...");
    
    // Start Memory Server
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    
    // Connect Mongoose
    await mongoose.connect(uri);
    console.log("✅ Connected to In-Memory MongoDB");

    // Seed Database
    try {
        console.log('Seeding Database with Menu Items...');
        const menuData = JSON.parse(fs.readFileSync(`${__dirname}/data/menu.json`, 'utf-8'));

        for (const category of menuData) {
            const createdCategory = await Category.create({ 
                name: category.categoryName, 
                description: `Delicious ${category.categoryName}`,
                image: 'https://via.placeholder.com/150'
            });
            
            const foodsToInsert = category.items.map(item => ({
                name: item.name,
                price: item.price,
                description: item.description,
                images: item.image ? [item.image] : [],
                category: createdCategory._id,
                isAvailable: true
            }));

            await FoodItem.insertMany(foodsToInsert);
        }
        console.log('✅ Menu Data Seeded');

        // Create Test Users
        await User.create({
            name: 'Test Customer',
            email: 'customer@test.com',
            password: 'password123',
            phone: '1234567890',
            role: 'customer'
        });
        
        await User.create({
            name: 'Admin User',
            email: 'admin@test.com',
            password: 'password123',
            phone: '0987654321',
            role: 'admin'
        });
        console.log('✅ Test Credentials Seeded (customer@test.com & admin@test.com)');

    } catch (err) {
        console.error('Failed to seed DB:', err);
    }

    // Start Express Server
    app.listen(process.env.PORT, () => {
        console.log(`\n🚀 Backend Server running locally on http://localhost:${process.env.PORT}`);
    });
}

startLocalServer();
