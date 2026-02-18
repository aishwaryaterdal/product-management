const mongoose = require('mongoose');
const User = require('./models/userModel');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

const verifyLogin = async () => {
    try {
        await connectDB();

        const email = 'admin@example.com';
        const password = '123456';

        console.log(`Verifying login for: ${email}`);

        const user = await User.findOne({ email });

        if (!user) {
            console.log('User NOT found!');
            process.exit(1);
        }

        console.log('User found.');
        const isMatch = await user.matchPassword(password);

        if (isMatch) {
            console.log('SUCCESS: Password matches!');
        } else {
            console.log('FAILURE: Password does NOT match.');
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

verifyLogin();
