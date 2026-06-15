// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://yogeshjadhav01265_db_user:1nuz9g7KohY2nypQ@realestate.fkqy0eb.mongodb.net/jadhav-builders?appName=realestate');
//     console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error(`❌ MongoDB Error: ${error.message}`);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;

// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     // 1. Ensure we fall back to a safe placeholder if the .env didn't load properly
//     const dbUri = process.env.MONGODB_URI;
    
//     if (!dbUri) {
//       throw new Error("MONGODB_URI is not defined in your .env file!");
//     }

//     // 2. Pass 'family: 4' inside options to force IPv4 resolution
//     const conn = await mongoose.connect(dbUri, {
//       family: 4 
//     });
    
//     console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
//   } catch (error) {
//     console.error(`❌ MongoDB Error: ${error.message}`);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;

// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     // Legacy Connection String (Bypasses SRV lookup entirely)
//     const legacyUri = 'mongodb://yogeshjadhav01265_db_user:1nuz9g7KohY2nypQ@realestate-shard-00-00.fkqy0eb.mongodb.net:27017,realestate-shard-00-01.fkqy0eb.mongodb.net:27017,realestate-shard-00-02.fkqy0eb.mongodb.net:27017/jadhav-builders?ssl=true&replicaSet=atlas-13m9v8-shard-0&authSource=admin&retryWrites=true&w=majority';

//     console.log('🔄 Attempting legacy database connection...');
    
//     const conn = await mongoose.connect(legacyUri, {
//       family: 4 // Explicitly force IPv4
//     });
    
//     console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
//   } catch (error) {
//     console.error(`❌ MongoDB Error: ${error.message}`);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Points to your local machine instead of the cloud cloud
    const localUri = 'mongodb://127.0.0.1:27017/jadhav-builders';

    console.log('🔄 Connecting to Local MongoDB...');
    
    const conn = await mongoose.connect(localUri);
    
    console.log(`✅ Local MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;