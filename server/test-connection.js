const mongoose = require('mongoose');
const dns = require('dns');

// Try using Google's DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']);

const MONGO_URI = 'mongodb+srv://yogeshjadhav01265_db_user:yogesh1907@realestate.fkqy0eb.mongodb.net/jadhav-builders?retryWrites=true&w=majority';

console.log('🔍 Testing MongoDB Atlas connection...');
console.log('📡 Using Google DNS: 8.8.8.8, 8.8.4.4');

mongoose.connect(MONGO_URI, {
  family: 4, // Force IPv4
  serverSelectionTimeoutMS: 10000,
})
  .then(() => {
    console.log('✅ MongoDB Connected Successfully!');
    console.log('📊 Database:', mongoose.connection.db.databaseName);
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Connection Failed:', err.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Check MongoDB Atlas Network Access (add your IP: 0.0.0.0/0)');
    console.log('2. Verify database user and password');
    console.log('3. Check if firewall/antivirus is blocking MongoDB');
    console.log('4. Try using VPN or different network');
    process.exit(1);
  });
