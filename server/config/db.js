
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        let uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/MiniInvoiceCloud';
        // Force IPv4 loopback to avoid ECONNREFUSED ::1 issues
        if (uri.includes('localhost')) {
            uri = uri.replace('localhost', '127.0.0.1');
        }

        const conn = await mongoose.connect(uri);

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
