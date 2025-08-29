/**
 * Configuration Validation Script
 * Validates all environment variables and system setup for Library Management System
 */

import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import connectDB, { getConnectionStats, healthCheck } from '../config/database.js';
import config, { validateConfig } from '../config/environment.js';
import constants from '../config/constants.js';

/**
 * Validate environment configuration
 */
const validateEnvironment = () => {
    console.log('🔍 Validating environment configuration...');
    
    try {
        validateConfig();
        console.log('✅ Environment variables validation passed');
        return true;
    } catch (error) {
        console.error('❌ Environment validation failed:', error.message);
        return false;
    }
};

/**
 * Validate directory structure
 */
const validateDirectories = () => {
    console.log('📁 Validating directory structure...');
    
    const requiredDirs = [
        './uploads',
        './uploads/book-covers',
        './uploads/member-photos', 
        './uploads/profiles',
        './logs',
        './templates/email',
        './scripts'
    ];
    
    let allDirsExist = true;
    
    requiredDirs.forEach(dir => {
        const fullPath = path.resolve(dir);
        if (!fs.existsSync(fullPath)) {
            console.error(`❌ Missing directory: ${dir}`);
            allDirsExist = false;
        } else {
            console.log(`✅ Directory exists: ${dir}`);
        }
    });
    
    return allDirsExist;
};

/**
 * Validate database connection
 */
const validateDatabase = async () => {
    console.log('🗄️  Validating database connection...');
    
    try {
        const health = await healthCheck();
        
        if (health.status === 'healthy') {
            console.log('✅ Database connection is healthy');
            console.log('📊 Connection stats:', health.stats);
            return true;
        } else {
            console.error('❌ Database connection is unhealthy:', health.error);
            return false;
        }
    } catch (error) {
        console.error('❌ Database validation failed:', error.message);
        return false;
    }
};

/**
 * Validate package dependencies
 */
const validateDependencies = () => {
    console.log('📦 Validating package dependencies...');
    
    try {
        const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
        const requiredDeps = [
            'express',
            'mongoose',
            'jsonwebtoken',
            'bcryptjs',
            'joi',
            'moment',
            'uuid',
            'nodemailer',
            'multer',
            'helmet',
            'cors',
            'dotenv'
        ];
        
        let allDepsPresent = true;
        
        requiredDeps.forEach(dep => {
            if (packageJson.dependencies[dep]) {
                console.log(`✅ Dependency found: ${dep}@${packageJson.dependencies[dep]}`);
            } else {
                console.error(`❌ Missing dependency: ${dep}`);
                allDepsPresent = false;
            }
        });
        
        return allDepsPresent;
    } catch (error) {
        console.error('❌ Package validation failed:', error.message);
        return false;
    }
};

/**
 * Validate constants and configuration
 */
const validateConstants = () => {
    console.log('⚙️  Validating constants and configuration...');
    
    try {
        // Check if all required constants are defined
        const requiredConstants = [
            'USER_ROLES',
            'MEMBER_TYPES', 
            'TRANSACTION_TYPES',
            'BOOK_STATUS',
            'PERMISSIONS'
        ];
        
        let allConstantsValid = true;
        
        requiredConstants.forEach(constant => {
            if (constants[constant]) {
                console.log(`✅ Constant defined: ${constant}`);
            } else {
                console.error(`❌ Missing constant: ${constant}`);
                allConstantsValid = false;
            }
        });
        
        return allConstantsValid;
    } catch (error) {
        console.error('❌ Constants validation failed:', error.message);
        return false;
    }
};

/**
 * Generate system report
 */
const generateSystemReport = () => {
    console.log('\n📋 SYSTEM CONFIGURATION REPORT');
    console.log('=====================================');
    console.log(`🕒 Timestamp: ${new Date().toISOString()}`);
    console.log(`🖥️  Node.js Version: ${process.version}`);
    console.log(`🌍 Environment: ${config.server.nodeEnv}`);
    console.log(`🚪 Port: ${config.server.port}`);
    console.log(`🗄️  Database: ${config.database.name}`);
    console.log(`📧 Email Service: ${config.email.service}`);
    console.log(`📁 Upload Directory: ${config.upload.dir}`);
    console.log(`🔐 JWT Expires In: ${config.jwt.expiresIn}`);
    console.log('=====================================\n');
};

/**
 * Main validation function
 */
const runValidation = async () => {
    console.log('🔍 LIBRARY MANAGEMENT SYSTEM - CONFIGURATION VALIDATION');
    console.log('=======================================================\n');
    
    generateSystemReport();
    
    const results = {
        environment: validateEnvironment(),
        directories: validateDirectories(),
        dependencies: validateDependencies(),
        constants: validateConstants(),
        database: false // Will be set after database check
    };
    
    // Database validation (requires connection)
    try {
        results.database = await validateDatabase();
    } catch (error) {
        console.error('❌ Database validation error:', error.message);
        results.database = false;
    }
    
    // Summary
    console.log('\n📊 VALIDATION SUMMARY');
    console.log('=====================');
    
    Object.entries(results).forEach(([key, passed]) => {
        const status = passed ? '✅ PASSED' : '❌ FAILED';
        console.log(`${key.toUpperCase().padEnd(12)}: ${status}`);
    });
    
    const allPassed = Object.values(results).every(result => result === true);
    
    if (allPassed) {
        console.log('\n🎉 ALL VALIDATIONS PASSED! System ready for library management operations.');
        return true;
    } else {
        console.log('\n⚠️  SOME VALIDATIONS FAILED! Please fix the issues before proceeding.');
        return false;
    }
};

// Run validation if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    runValidation()
        .then((success) => {
            process.exit(success ? 0 : 1);
        })
        .catch((error) => {
            console.error('💥 Validation script failed:', error);
            process.exit(1);
        });
}

export { runValidation, validateEnvironment, validateDirectories, validateDatabase };
