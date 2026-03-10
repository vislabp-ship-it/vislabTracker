const { PrismaClient } = require('@prisma/client');

async function testConnection() {
    // Manually setting the URL to test if the direct one works
    const directUrl = "postgresql://postgres:hk8YiHD9%3FACn2p%2B@db.gpuqywgedspnlltlwutj.supabase.co:5432/postgres";
    const prisma = new PrismaClient({
        datasources: {
            db: {
                url: directUrl
            }
        }
    });

    try {
        console.log('Connecting to Direct URL...');
        await prisma.$connect();
        console.log('Connected!');

        console.log('Testing query...');
        const count = await prisma.user.count();
        console.log('User count:', count);

    } catch (e) {
        console.error('Connection failed:', e);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();
