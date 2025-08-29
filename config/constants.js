/**
 * Constants for Library Management System
 * Centralized constants and enums used throughout the application
 */

// User Roles
export const USER_ROLES = {
  ADMIN: 'admin',
  LIBRARIAN: 'librarian', 
  STAFF: 'staff',
  MEMBER: 'member',
  GUEST: 'guest'
};

// Member Types
export const MEMBER_TYPES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  STAFF: 'staff',
  PUBLIC: 'public'
};

// Member Status
export const MEMBER_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  EXPIRED: 'expired',
  PENDING: 'pending'
};

// Book Status
export const BOOK_STATUS = {
  ACTIVE: 'active',
  WITHDRAWN: 'withdrawn',
  MAINTENANCE: 'maintenance'
};

// Book Formats
export const BOOK_FORMATS = {
  HARDCOVER: 'hardcover',
  PAPERBACK: 'paperback',
  EBOOK: 'ebook',
  AUDIOBOOK: 'audiobook'
};

// Transaction Types
export const TRANSACTION_TYPES = {
  BORROW: 'borrow',
  RETURN: 'return',
  RENEW: 'renew',
  RESERVE: 'reserve',
  CANCEL: 'cancel'
};

// Transaction Status
export const TRANSACTION_STATUS = {
  ACTIVE: 'active',
  RETURNED: 'returned',
  OVERDUE: 'overdue',
  LOST: 'lost',
  DAMAGED: 'damaged'
};

// Reservation Status
export const RESERVATION_STATUS = {
  ACTIVE: 'active',
  FULFILLED: 'fulfilled',
  CANCELLED: 'cancelled',
  EXPIRED: 'expired'
};

// Fine Types
export const FINE_TYPES = {
  OVERDUE: 'overdue',
  DAMAGE: 'damage',
  LOST: 'lost',
  PROCESSING: 'processing'
};

// Fine Status
export const FINE_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  WAIVED: 'waived',
  CANCELLED: 'cancelled'
};

// Payment Methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  ONLINE: 'online',
  WAIVER: 'waiver'
};

// Gender Options
export const GENDER_OPTIONS = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other'
};

// Employment Types (for migrated staff)
export const EMPLOYMENT_TYPES = {
  FULL_TIME: 'full-time',
  PART_TIME: 'part-time',
  CONTRACT: 'contract'
};

// Notification Types
export const NOTIFICATION_TYPES = {
  BOOK_DUE_REMINDER: 'book_due_reminder',
  BOOK_OVERDUE: 'book_overdue',
  BOOK_AVAILABLE: 'book_available',
  MEMBERSHIP_EXPIRY: 'membership_expiry',
  FINE_NOTIFICATION: 'fine_notification',
  RESERVATION_FULFILLED: 'reservation_fulfilled'
};

// File Upload Types
export const UPLOAD_TYPES = {
  BOOK_COVER: 'book_cover',
  MEMBER_PHOTO: 'member_photo',
  PROFILE_IMAGE: 'profile_image',
  DOCUMENT: 'document'
};

// Search Categories
export const SEARCH_CATEGORIES = {
  ALL: 'all',
  BOOKS: 'books',
  MEMBERS: 'members',
  TRANSACTIONS: 'transactions',
  AUTHORS: 'authors'
};

// Sort Options
export const SORT_OPTIONS = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
  TITLE_ASC: 'title_asc',
  TITLE_DESC: 'title_desc',
  AUTHOR_ASC: 'author_asc',
  AUTHOR_DESC: 'author_desc',
  POPULARITY: 'popularity',
  RELEVANCE: 'relevance'
};

// API Response Status
export const API_STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
  VALIDATION_ERROR: 'validation_error',
  UNAUTHORIZED: 'unauthorized',
  FORBIDDEN: 'forbidden',
  NOT_FOUND: 'not_found'
};

// Error Codes
export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  RESOURCE_NOT_FOUND: 'RESOURCE_NOT_FOUND',
  DUPLICATE_RESOURCE: 'DUPLICATE_RESOURCE',
  BUSINESS_LOGIC_ERROR: 'BUSINESS_LOGIC_ERROR',
  EXTERNAL_SERVICE_ERROR: 'EXTERNAL_SERVICE_ERROR',
  DATABASE_ERROR: 'DATABASE_ERROR',
  FILE_UPLOAD_ERROR: 'FILE_UPLOAD_ERROR'
};

// Default Values
export const DEFAULTS = {
  PAGINATION_LIMIT: 20,
  SEARCH_LIMIT: 100,
  BORROWING_PERIOD_DAYS: 14,
  MAX_RENEWALS: 2,
  RESERVATION_HOLD_DAYS: 3,
  OVERDUE_FINE_PER_DAY: 1.00,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  MEMBERSHIP_VALIDITY_MONTHS: 12
};

// Regular Expressions
export const REGEX_PATTERNS = {
  ISBN: /^(?:ISBN(?:-13)?:?\s*)?(?:978|979)?\d{9}[\dX]$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s\-\(\)]+$/,
  MEMBERSHIP_ID: /^LMS\d{6}$/,
  BOOK_ID: /^BK\d{6}$/,
  TRANSACTION_ID: /^TXN\d{8}$/
};

// Permissions
export const PERMISSIONS = {
  // Book permissions
  'books:read': 'Read books',
  'books:write': 'Create/Update books',
  'books:delete': 'Delete books',
  
  // Member permissions
  'members:read': 'Read members',
  'members:write': 'Create/Update members',
  'members:delete': 'Delete members',
  
  // Transaction permissions
  'transactions:read': 'Read transactions',
  'transactions:write': 'Create/Update transactions',
  'transactions:read:own': 'Read own transactions',
  'transactions:write:own': 'Create/Update own transactions',
  
  // Reservation permissions
  'reservations:read': 'Read reservations',
  'reservations:write': 'Create/Update reservations',
  'reservations:read:own': 'Read own reservations',
  'reservations:write:own': 'Create/Update own reservations',
  
  // Fine permissions
  'fines:read': 'Read fines',
  'fines:write': 'Create/Update fines',
  'fines:waive': 'Waive fines',
  
  // Report permissions
  'reports:read': 'Read reports',
  'reports:generate': 'Generate reports',
  
  // Profile permissions
  'profile:read': 'Read profile',
  'profile:write': 'Update profile',
  
  // Admin permissions
  'admin:all': 'All administrative permissions'
};

export default {
  USER_ROLES,
  MEMBER_TYPES,
  MEMBER_STATUS,
  BOOK_STATUS,
  BOOK_FORMATS,
  TRANSACTION_TYPES,
  TRANSACTION_STATUS,
  RESERVATION_STATUS,
  FINE_TYPES,
  FINE_STATUS,
  PAYMENT_METHODS,
  GENDER_OPTIONS,
  EMPLOYMENT_TYPES,
  NOTIFICATION_TYPES,
  UPLOAD_TYPES,
  SEARCH_CATEGORIES,
  SORT_OPTIONS,
  API_STATUS,
  ERROR_CODES,
  DEFAULTS,
  REGEX_PATTERNS,
  PERMISSIONS
};
