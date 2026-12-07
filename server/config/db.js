const mongoose = require('mongoose');

const connectDB = async () => {
    const atlasURI = process.env.MONGO_URI;
    const localURI = process.env.MONGO_LOCAL_URI || "mongodb://127.0.0.1:27017/cancer_db";

    if (atlasURI) {
        try {
            console.log("🌍 Attempting MongoDB Atlas Cloud connection...");
            const conn = await mongoose.connect(atlasURI, {
                serverSelectionTimeoutMS: 5000,
            });
            console.log(`🎯 MongoDB Cloud Connected: ${conn.connection.host}`);
            return true;
        } catch (cloudError) {
            console.error(`⚠️ Atlas Cloud Connection Failed: ${cloudError.message}`);
            console.log("🔄 Falling back to Local MongoDB Database...");
        }
    } else {
        console.log("ℹ️ No Atlas MONGO_URI found in .env. Using Local setup.");
    }

    try {
        console.log("🏠 Connecting to Local MongoDB...");
        const conn = await mongoose.connect(localURI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`🎯 MongoDB Connected Locally: ${conn.connection.host}`);
        return true;
    } catch (error) {
        console.error(`❌ Database Connection Error: ${error.message}`);
        console.error("⚠️ Continuing server startup without active DB connection; DB-backed endpoints will return 503 until MongoDB is reachable.");
        return false;
    }
};

module.exports = connectDB;