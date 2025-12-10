const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        console.error('');
        console.error('💡 Troubleshooting:');
        console.error('   1. Check your MongoDB connection string in .env file');
        console.error('   2. Verify username and password are correct');
        console.error('   3. For Atlas: Check IP whitelist (allow 0.0.0.0/0)');
        console.error('   4. For local MongoDB: Ensure service is running');
        console.error('');
        process.exit(1);
    }
};

module.exports = connectDB;
