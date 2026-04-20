const mongoose = require('mongoose');
const readline = require('readline');
const Admin = require('../models/admin.model');
require('dotenv').config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => {
    return new Promise((resolve) => {
        rl.question(query, resolve);
    });
};

const createAdmin = async () => {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGODB_URL);
        console.log(' Database connected successfully\n');

        console.log('=== Create Admin Account ===\n');

        // Get admin details from user input
        const username = await question('Enter username: ');
        const email = await question('Enter email: ');
        const password = await question('Enter password: ');
        const roleInput = await question('Enter role (admin/superadmin) [default: admin]: ');
        const role = roleInput.trim() || 'admin';

        // Validate inputs
        if (!username || !email || !password) {
            console.error('\nL Error: Username, email, and password are required!');
            process.exit(1);
        }

        if (!['admin', 'superadmin'].includes(role)) {
            console.error('\nL Error: Role must be either "admin" or "superadmin"');
            process.exit(1);
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ $or: [{ email }, { username }] });
        if (existingAdmin) {
            console.error('\nL Error: Admin with this email or username already exists!');
            process.exit(1);
        }

        // Create admin
        const admin = new Admin({
            username,
            email,
            password,
            role,
            isActive: true
        });

        await admin.save();

        console.log('\n Admin account created successfully!');
        console.log('\nAdmin Details:');
        console.log('');
        console.log(`Username: ${admin.username}`);
        console.log(`Email: ${admin.email}`);
        console.log(`Role: ${admin.role}`);
        console.log(`ID: ${admin._id}`);
        console.log('\n');

        process.exit(0);

    } catch (error) {
        console.error('\nL Error creating admin:', error.message);
        process.exit(1);
    } finally {
        rl.close();
    }
};

// Run the seeder
createAdmin();
