const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

const createOrUpdateUser = async () => {
    try {
        await connectDB();

        const email = 'admin@example.com';
        const password = '123456';
        const name = 'Admin User';

        console.log(`Checking user: ${email}`);

        const user = await User.findOne({ email });

        if (user) {
            console.log('User exists. Updating password...');
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt); // This triggers the save hook anyway
            // But let's follow the schema setup and save directly if we modify the field
            // Or just rely on findOne + save which triggers pre-save hook

            // Wait, the model has a pre-save hook.
            // If I modify user.password, it will be re-hashed if I save.
            // But here I'm setting it to the hashed value if I use updateOne.
            // Let's stick to assigning the plain text and saving, trusting the hook.

            user.password = password;
            await user.save();
            console.log(`User password updated to: ${password}`);
        } else {
            console.log('User does not exist. Creating...');
            const newUser = new User({
                name,
                email,
                password,
                isAdmin: true
            });
            // The model pre-save hook will hash this password
            await newUser.save();
            console.log(`User created with password: ${password}`);
        }

        console.log('-----------------------------------');
        console.log('Login Credentials:');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
        console.log('-----------------------------------');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

createOrUpdateUser();
