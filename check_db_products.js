const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Product = require('./models/productModel');

dotenv.config();
connectDB();

const checkProducts = async () => {
    try {
        const count = await Product.countDocuments();
        console.log(`Product count in DB: ${count}`);

        if (count > 0) {
            const products = await Product.find().limit(3);
            console.log('Sample products:', JSON.stringify(products, null, 2));
        }

        process.exit();
    } catch (error) {
        console.error('Error checking products:', error);
        process.exit(1);
    }
};

checkProducts();
