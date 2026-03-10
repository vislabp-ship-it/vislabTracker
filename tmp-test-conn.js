const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: "postgresql://postgres.gpuqywgedspnlltlwutj:CoLQVrCg9M8BdIyf@aws-0-us-east-1.pooler.supabase.com:5432/postgres"
        }
    }
});

async function main() {
    try {
        console.log('🔌 Conectando...');
        await prisma.$connect();
        console.log('✅ Conectado!');

        console.log('📋 Probando query...');
        const branches = await prisma.branch.findMany();
        console.log('✅ Branches:', branches);

        console.log('🔄 Probando transaction...');
        await prisma.$transaction(async (tx) => {
            await tx.branch.deleteMany();
            await tx.branch.createMany({
                data: [
                    { name: 'Sucursal Test 1' },
                    { name: 'Sucursal Test 2' },
                ]
            });
        });
        console.log('✅ Transaction OK!');

        const result = await prisma.branch.findMany();
        console.log('📦 Sucursales creadas:', result);

    } catch (e) {
        console.error('❌ Error:', e.message);
    } finally {
        await prisma.$disconnect();
    }
}

main();
