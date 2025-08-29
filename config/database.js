import mongoose from "mongoose";
import config, { validateConfig } from "./environment.js";

// Validate configuration before connecting
validateConfig();

/**
 * Enhanced Database Connection for Library Management System
 * Includes connection pooling, error handling, and performance monitoring
 */

// MongoDB connection options optimized for library operations
const connectionOptions = {
    ...config.database.options,
    // Connection pool settings
    maxPoolSize: 10, // Maximum number of connections
    minPoolSize: 2,  // Minimum number of connections
    maxIdleTimeMS: 30000, // Close connections after 30 seconds of inactivity
    
    // Performance settings
    serverSelectionTimeoutMS: 5000, // How long to try selecting a server
    socketTimeoutMS: 45000, // How long a send or receive on a socket can take
    
    // Reliability settings
    heartbeatFrequencyMS: 10000, // How often to check server status
    retryWrites: true,
    w: 'majority' // Write concern
};

// Connection event handlers
mongoose.connection.on('connected', () => {
    console.log(`✅ MongoDB connected successfully}`);
    
});

mongoose.connection.on('error', (error) => {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    
    // Log detailed error in development
    if (config.isDevelopment) {
        console.error('Full error details:', error);
    }
});

mongoose.connection.on('disconnected', () => {
    console.log('⚠️  MongoDB disconnected');
});

// Graceful shutdown
process.on('SIGINT', async () => {
    try {
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed through app termination');
        process.exit(0);
    } catch (error) {
        console.error('Error during database shutdown:', error);
        process.exit(1);
    }
});

/**
 * Connect to MongoDB with enhanced error handling and retry logic
 */
const connectDB = async () => {
    try {
        // Configure Mongoose settings
        mongoose.set('strictQuery', false);
        
        // Enable mongoose debug mode in development
        if (config.isDevelopment) {
            mongoose.set('debug', true);
        }

        // Disable buffering for immediate errors
        mongoose.set('bufferCommands', false);

        // Connect to MongoDB
        await mongoose.connect(config.database.uri, connectionOptions);

        // Create necessary indexes after connection
        await createIndexes();

    } catch (error) {
        console.error(`💥 MongoDB Connection Error: ${error.message}`);
        
        // Retry connection after 5 seconds
        console.log('⏰ Retrying connection in 5 seconds...');
        setTimeout(connectDB, 5000);
    }
};

/**
 * Create database indexes for optimal performance
 * This will be called after successful connection
 */
const createIndexes = async () => {
    try {
        console.log('📝 Creating database indexes...');

        // Get all collections that might not exist yet
        const collections = await mongoose.connection.db.listCollections().toArray();
        const collectionNames = collections.map(col => col.name);

        // Users collection indexes
        if (collectionNames.includes('users')) {
            const usersCollection = mongoose.connection.db.collection('users');
            await usersCollection.createIndex({ email: 1 }, { unique: true });
            await usersCollection.createIndex({ 'profile.firstName': 1, 'profile.lastName': 1 });
            await usersCollection.createIndex({ role: 1, isActive: 1 });
        }

        // Books collection indexes (will be created later but documented here)
        // Note: These will be created when the Books model is implemented
        const plannedIndexes = {
            books: [
                { title: 'text', 'authors.fullName': 'text', description: 'text' }, // Full-text search
                { isbn: 1 }, // Unique ISBN lookup
                { categories: 1, status: 1 }, // Category and status filtering
                { 'inventory.availableCopies': 1 }, // Availability queries
                { createdAt: -1 } // Newest books first
            ],
            members: [
                { membershipId: 1 }, // Unique membership ID
                { userId: 1 }, // User reference
                { memberType: 1, status: 1 }, // Member type and status filtering
                { expiryDate: 1 } // Membership expiry tracking
            ],
            transactions: [
                { memberId: 1, status: 1 }, // Member transactions
                { bookId: 1, status: 1 }, // Book transactions
                { dueDate: 1, status: 1 }, // Overdue book queries
                { borrowDate: -1 } // Recent transactions first
            ],
            reservations: [
                { memberId: 1, status: 1 }, // Member reservations
                { bookId: 1, status: 1 }, // Book reservations
                { reservationDate: -1 } // Recent reservations first
            ],
            fines: [
                { memberId: 1, status: 1 }, // Member fines
                { dateIssued: -1 }, // Recent fines first
                { status: 1, dueDate: 1 } // Payment tracking
            ]
        };

        console.log('✅ Database indexes creation completed');
        console.log('📋 Planned indexes for future collections:', Object.keys(plannedIndexes));

    } catch (error) {
        console.error('❌ Error creating indexes:', error.message);
        // Don't fail the connection for index creation errors
    }
};

/**
 * Get database connection statistics
 */
export const getConnectionStats = () => {
    const connection = mongoose.connection;
    return {
        readyState: connection.readyState,
        readyStateText: ['disconnected', 'connected', 'connecting', 'disconnecting'][connection.readyState],
        host: connection.host || 'Not connected',
        port: connection.port || 'Not connected',
        name: connection.name || 'Not connected',
        collections: Object.keys(connection.collections || {}),
        connectionOptions: connectionOptions
    };
};

/**
 * Health check for database connection
 */
export const healthCheck = async () => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return {
                status: 'unhealthy',
                error: 'Database not connected',
                timestamp: new Date()
            };
        }
        
        await mongoose.connection.db.admin().ping();
        return {
            status: 'healthy',
            timestamp: new Date(),
            stats: getConnectionStats()
        };
    } catch (error) {
        return {
            status: 'unhealthy',
            error: error.message,
            timestamp: new Date()
        };
    }
};

// Initialize connection
connectDB()
    .then(() => {
        console.log("🚀 Database connection established successfully.");
        
        // Log connection statistics in development
        if (config.isDevelopment) {
            console.log("📊 Connection Stats:", getConnectionStats());
        }
    })
    .catch((error) => {
        console.error("💥 Database connection failed:", error);
    });

export default connectDB;
