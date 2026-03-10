const fs = require('fs');
const dotenv = require('dotenv');

const envFile = fs.readFileSync('.env', 'utf8');
const config = dotenv.parse(envFile);

const dbUrl = config.DATABASE_URL;
if (dbUrl) {
    console.log('DATABASE_URL length:', dbUrl.length);
    console.log('DATABASE_URL hex:', Buffer.from(dbUrl).toString('hex'));
    console.log('DATABASE_URL:', dbUrl);
} else {
    console.log('DATABASE_URL not found in .env');
}
