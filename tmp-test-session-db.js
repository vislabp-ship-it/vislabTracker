const { PrismaClient } = require('@prisma/client');

async function testConnection() {
    // Testing with port 5432 (Session mode) and NO pgbouncer=true
    const url = "postgresql://postgres.gpuqywgedspnlltlwutj:hk8YiHD9%3FACn2p%2B@aws-0-us-east-1.pooler.supabase.com:5432/postgres";
    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: url
            }
        }
    });

    try {
        console.log('Connecting to Pooler (Session mode, port 5432)...');
        await prisma.$connect();
        console.log('Connected!');

        console.log('Testing transaction...');
        await prisma.$transaction(async (tx) => {
            await tx.user.count();
        });
        console.log('Transaction success!');

    } catch (e) {
        console.error('Connection failed:', e);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();
