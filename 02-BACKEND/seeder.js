const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');

// Load env variables
dotenv.config();

// Load models
const Category = require('./models/Category');
const FoodItem = require('./models/FoodItem');

// Read JSON files
const menuData = JSON.parse(fs.readFileSync(`${__dirname}/data/menu.json`, 'utf-8'));

// Connect to DB
const seedDB = async () => {
  try {
    if(!process.env.MONGO_URI) {
      console.error("Please add MONGO_URI in .env file to seed the database!");
      process.exit(1);
    }
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');

    // Delete existing data
    await FoodItem.deleteMany();
    await Category.deleteMany();
    console.log('Existing Menu Cleared...');

    // Insert new data
    for (const category of menuData) {
      // Create category
      const createdCategory = await Category.create({ name: category.categoryName, description: `Delicious ${category.categoryName}` });
      
      // Create food items for this category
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

    console.log('New Menu Successfully Imported!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
