const { PrismaClient } = require('@prisma/client');

const ref = 'gpuqywgedspnlltlwutj';
const pass = 'CoLQVrCg9M8BdIyf';

// Diferentes regiones posibles de Supabase
const regions = [
    'aws-0-us-east-1',
    'aws-0-us-west-1',
    'aws-0-us-west-2',
    'aws-0-eu-central-1',
    'aws-0-eu-west-1',
    'aws-0-eu-west-2',
    'aws-0-ap-southeast-1',
    'aws-0-ap-northeast-1',
    'aws-0-sa-east-1',
    'aws-0-ca-central-1',
];

async function tryRegion(region) {
    const url = `postgresql://postgres.${ref}:${pass}@${region}.pooler.supabase.com:5432/postgres`;
    const prisma = new PrismaClient({ datasources: { db: { url } } });
    try {
        await prisma.$connect();
        const r = await prisma.$queryRaw`SELECT 1 as ok`;
        console.log(`✅ FOUND! Region: ${region}`);
        await prisma.$disconnect();
        return true;
    } catch (e) {
        const msg = e.message.includes('Tenant') ? 'Wrong region' : e.message.slice(0, 50);
        console.log(`❌ ${region}: ${msg}`);
        await prisma.$disconnect();
        return false;
    }
}

(async () => {
    for (const region of regions) {
        const found = await tryRegion(region);
        if (found) break;
    }
    console.log('Done.');
})();
