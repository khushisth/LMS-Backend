/**
 * Database Connection Test
 * Tests the enhanced database configuration and connection
 */

import config from '../config/environment.js';
import { healthCheck, getConnectionStats } from '../config/database.js';

console.log('🧪 Testing Enhanced Database Connection\n');

// Test configuration loading
console.log('📋 Configuration Test:');
console.log('Database URI:', config.database.uri ? '✅ Configured' : '❌ Missing');
console.log('JWT Secret:', config.jwt.secret ? '✅ Configured' : '❌ Missing');
console.log('Environment:', config.server.nodeEnv);
console.log('Port:', config.server.port);

console.log('\n⏳ Waiting for database connection...');

// Wait a bit for connection to establish
setTimeout(async () => {
    try {
        console.log('\n📊 Current Connection State:');
        const stats = getConnectionStats();
        console.log('Ready State:', stats.readyStateText, `(${stats.readyState})`);
        
        console.log('\n🏥 Health Check:');
        const health = await healthCheck();
        console.log('Status:', health.status);
        console.log('Timestamp:', health.timestamp);
        
        if (health.status === 'healthy') {
            console.log('\n📊 Connection Statistics:');
            console.log('Host:', stats.host);
            console.log('Database Name:', stats.name);
            console.log('Collections:', stats.collections.length > 0 ? stats.collections : 'None yet');
            
            console.log('\n✅ Database connection test PASSED!');
            console.log('🎉 Phase 1.1 database optimization working correctly!');
        } else {
            console.log('\n❌ Database connection test FAILED!');
            console.log('Error:', health.error);
            
            // Still show connection stats for debugging
            console.log('\n🔍 Debug Info:');
            console.log('Host:', stats.host);
            console.log('Database Name:', stats.name);
            console.log('Ready State:', stats.readyStateText);
        }
        
    } catch (error) {
        console.log('\n❌ Database test error:', error.message);
    }
    
    console.log('\n🔚 Database connection test completed.');
    process.exit(0);
}, 5000);
