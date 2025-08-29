import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config();

/**
 * Environment Configuration for Library Management System
 * Centralized configuration management for all environment variables
 */
const config = {
  // Server Configuration
  server: {
    port: process.env.PORT || 8000,
    nodeEnv: process.env.NODE_ENV || 'development',
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:8000/api'
  },

  // Database Configuration
  database: {
    uri: process.env.MONGO_URI,
    name: process.env.DB_NAME || 'library_management_system',
    options: {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    }
  },

  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'fallback_secret_key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'fallback_refresh_secret',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d'
  },

  // Email Configuration
  email: {
    service: process.env.EMAIL_SERVICE || 'gmail',
    user: process.env.EMAIL_USER,
    password: process.env.EMAIL_PASS,
    from: process.env.EMAIL_FROM || 'Library System <noreply@library.com>',
    templates: {
      dir: process.env.EMAIL_TEMPLATE_DIR || './templates/email',
      bookDueReminder: process.env.BOOK_DUE_REMINDER_TEMPLATE || 'book-due-reminder.html',
      bookOverdue: process.env.BOOK_OVERDUE_TEMPLATE || 'book-overdue.html',
      bookAvailable: process.env.BOOK_AVAILABLE_TEMPLATE || 'book-available.html',
      membershipExpiry: process.env.MEMBERSHIP_EXPIRY_TEMPLATE || 'membership-expiry.html',
      fineNotification: process.env.FINE_NOTIFICATION_TEMPLATE || 'fine-notification.html'
    }
  },

  // File Upload Configuration
  upload: {
    dir: process.env.UPLOAD_DIR || './uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 5242880, // 5MB
    allowedFileTypes: (process.env.ALLOWED_FILE_TYPES || 'jpg,jpeg,png,pdf,doc,docx').split(','),
    bookCoverDir: process.env.BOOK_COVER_DIR || './uploads/book-covers',
    memberPhotosDir: process.env.MEMBER_PHOTOS_DIR || './uploads/member-photos',
    profileImagesDir: process.env.PROFILE_IMAGES_DIR || './uploads/profiles'
  },

  // Library System Configuration
  library: {
    defaultBorrowingPeriod: parseInt(process.env.DEFAULT_BORROWING_PERIOD) || 14,
    maxRenewals: parseInt(process.env.MAX_RENEWALS) || 2,
    defaultBorrowingLimit: parseInt(process.env.DEFAULT_BORROWING_LIMIT) || 5,
    overdueFinePerDay: parseFloat(process.env.OVERDUE_FINE_PER_DAY) || 1.00,
    membershipValidityMonths: parseInt(process.env.MEMBERSHIP_VALIDITY_MONTHS) || 12,
    
    // Member type specific configurations
    memberLimits: {
      student: parseInt(process.env.STUDENT_BORROWING_LIMIT) || 5,
      faculty: parseInt(process.env.FACULTY_BORROWING_LIMIT) || 10,
      staff: parseInt(process.env.STAFF_BORROWING_LIMIT) || 7,
      public: parseInt(process.env.PUBLIC_BORROWING_LIMIT) || 3
    }
  },

  // System Limits
  limits: {
    maxReservationQueue: parseInt(process.env.MAX_RESERVATION_QUEUE) || 50,
    reservationHoldDays: parseInt(process.env.RESERVATION_HOLD_DAYS) || 3,
    maxSearchResults: parseInt(process.env.MAX_SEARCH_RESULTS) || 100,
    paginationLimit: parseInt(process.env.PAGINATION_LIMIT) || 20
  },

  // Security Configuration
  security: {
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 12,
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 900000, // 15 minutes
    rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || './logs/app.log',
    errorFile: process.env.ERROR_LOG_FILE || './logs/error.log'
  },

  // Admin Configuration
  admin: {
    email: process.env.ADMIN_EMAIL || 'admin@library.com',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  },

  // Development flags
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test'
};

/**
 * Validate required environment variables
 */
export const validateConfig = () => {
  const required = [
    'MONGO_URI',
    'JWT_SECRET',
    'EMAIL_USER',
    'EMAIL_PASS'
  ];

  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    console.error('Missing required environment variables:', missing);
    if (config.isProduction) {
      process.exit(1);
    }
  }
};

/**
 * Get borrowing limit for specific member type
 */
export const getBorrowingLimit = (memberType) => {
  return config.library.memberLimits[memberType] || config.library.defaultBorrowingLimit;
};

/**
 * Get full upload path for specific type
 */
export const getUploadPath = (type) => {
  const paths = {
    bookCover: config.upload.bookCoverDir,
    memberPhoto: config.upload.memberPhotosDir,
    profile: config.upload.profileImagesDir,
    general: config.upload.dir
  };
  
  return paths[type] || paths.general;
};

export default config;
