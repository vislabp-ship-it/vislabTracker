const { PrismaClient } = require('@prisma/client');

async function testConnection() {
    const prisma = new PrismaClient();
    try {
        console.log('Connecting...');
        await prisma.$connect();
        console.log('Connected!');

        console.log('Testing query...');
        const count = await prisma.user.count();
        console.log('User count:', count);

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
