
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const createAdmin = async () => {
    try {
        const adminEmail = 'admin@smartbilling.com';
        const adminPassword = 'admin123';

        const userExists = await User.findOne({ email: adminEmail });

        if (userExists) {
            userExists.role = 'admin';
            await userExists.save();
            console.log(`User ${adminEmail} updated to Admin role.`);
        } else {
            const admin = await User.create({
                name: 'Super Admin',
                email: adminEmail,
                password: adminPassword,
                role: 'admin'
            });
            console.log(`Admin User Created: ${adminEmail} / ${adminPassword}`);
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

createAdmin();
