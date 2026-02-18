const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();

connectDB();

const resetPassword = async () => {
    try {
        const email = 'admin@example.com';
        const password = '123456';

        console.log(`Resetting password for: ${email}`);

        // Generate a new hash for '123456'
        const salt = await bcrypt.genSalt(10);
        const validHash = await bcrypt.hash(password, salt);

        // Update directly to bypass any middleware
        await User.updateOne({ email }, { password: validHash });

        console.log(`Password reset to '123456' successfully.`);

        // Verify
        const user = await User.findOne({ email });
        const isMatch = await bcrypt.compare(password, user.password);
        console.log(`Verification match result: ${isMatch}`);

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

resetPassword();
