/**
 * Migration Script for Employee Management to Library Management System
 * This script handles the initial data migration and setup
 */

import mongoose from 'mongoose';
import config from '../config/environment.js';
import { User } from '../models/User.js';
import { Employee } from '../models/employee.js';
import constants from '../config/constants.js';

const { USER_ROLES, MEMBER_TYPES } = constants;

/**
 * Migrate existing employee data to library system
 */
const migrateEmployeeData = async () => {
    try {
        console.log('🔄 Starting employee data migration...');
        
        // Get all existing employees
        const employees = await Employee.find({}).populate('userId');
        console.log(`📊 Found ${employees.length} employees to migrate`);
        
        let migratedCount = 0;
        
        for (const employee of employees) {
            if (employee.userId) {
                // Update user role based on employee position
                const userRole = determineUserRole(employee.position);
                
                await User.findByIdAndUpdate(employee.userId._id, {
                    role: userRole,
                    migratedFromEmployee: true,
                    legacyEmployeeId: employee._id,
                    'profile.firstName': employee.firstName,
                    'profile.lastName': employee.lastName,
                    'profile.phone': employee.contactNumber,
                    'profile.dateOfBirth': employee.dateOfBirth,
                    'profile.gender': employee.gender
                });
                
                migratedCount++;
            }
        }
        
        console.log(`✅ Successfully migrated ${migratedCount} employee records`);
        
    } catch (error) {
        console.error('❌ Error during employee migration:', error);
        throw error;
    }
};

/**
 * Determine user role based on employee position
 */
const determineUserRole = (position) => {
    if (!position) return USER_ROLES.MEMBER;
    
    const pos = position.toLowerCase();
    
    if (pos.includes('admin') || pos.includes('manager')) {
        return USER_ROLES.ADMIN;
    } else if (pos.includes('librarian')) {
        return USER_ROLES.LIBRARIAN;
    } else if (pos.includes('staff') || pos.includes('assistant')) {
        return USER_ROLES.STAFF;
    }
    
    return USER_ROLES.MEMBER;
};

/**
 * Create initial admin user if not exists
 */
const createInitialAdmin = async () => {
    try {
        const adminExists = await User.findOne({ role: USER_ROLES.ADMIN });
        
        if (!adminExists) {
            console.log('👑 Creating initial admin user...');
            
            const adminUser = new User({
                email: config.admin.email,
                password: config.admin.password, // This will be hashed by the User model
                role: USER_ROLES.ADMIN,
                profile: {
                    firstName: 'System',
                    lastName: 'Administrator'
                },
                isActive: true
            });
            
            await adminUser.save();
            console.log('✅ Initial admin user created successfully');
        } else {
            console.log('ℹ️  Admin user already exists');
        }
    } catch (error) {
        console.error('❌ Error creating admin user:', error);
        throw error;
    }
};

/**
 * Main migration function
 */
const runMigration = async () => {
    try {
        console.log('🚀 Starting Library Management System migration...');
        console.log('📅 Migration Date:', new Date().toISOString());
        
        // Connect to database
        await mongoose.connect(config.database.uri, config.database.options);
        console.log('🔗 Connected to database for migration');
        
        // Run migrations
        await createInitialAdmin();
        await migrateEmployeeData();
        
        console.log('🎉 Migration completed successfully!');
        
    } catch (error) {
        console.error('💥 Migration failed:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
};

// Run migration if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    runMigration();
}

export { runMigration, migrateEmployeeData, createInitialAdmin };
