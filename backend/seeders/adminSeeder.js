const Admin = require('../models/admin.model');
const connectDB = require('../utils/database');
require('dotenv').config();

const createAdmin = async () => {
    try {
        await connectDB();

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email: 'admin@example.com' });
        if (existingAdmin) {
            console.log('Admin user already exists!');
            console.log('Email: admin@example.com');
            process.exit(0);
        }

        // Create new admin
        const admin = new Admin({
            username: 'admin',
            email: 'admin@example.com',
            password: 'admin123', // This will be hashed by the pre-save hook
            role: 'superadmin',
            isActive: true
        });

        await admin.save();

        console.log('✅ Admin user created successfully!');
        console.log('-----------------------------------');
        console.log('Email: admin@example.com');
        console.log('Password: admin123');
        console.log('-----------------------------------');
        console.log('⚠️  IMPORTANT: Change the password after first login!');

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
