const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main() {
  try {
    // 1. Drop existing enum if any
    try {
        await prisma.$executeRawUnsafe(`ALTER TABLE "User" DROP COLUMN IF EXISTS "role";`);
        await prisma.$executeRawUnsafe(`DROP TYPE IF EXISTS "Role" CASCADE;`);
        console.log('Dropped old Role type and column');
    } catch(e) { console.log('Drop error', e.message) }

    // 2. Create the enum
    await prisma.$executeRawUnsafe(`CREATE TYPE "Role" AS ENUM ('ADMIN', 'CALIDAD', 'PRODUCCION', 'GERENCIA');`);
    console.log('Created Role enum');

    // 3. Add column to User
    await prisma.$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN "role" "Role" NOT NULL DEFAULT 'PRODUCCION'::"Role";`);
    console.log('Added role column');

    // 4. Create Admin User
    const email = 'admin@admin.com';
    const password = 'admin';
    const hashed = await bcrypt.hash(password, 10);
    
    // Using raw SQL for insert to bypass Prisma client if it's outdated in the Node process cache
    await prisma.$executeRawUnsafe(`
        INSERT INTO "User" (id, email, password, "role", "updatedAt") 
        VALUES (gen_random_uuid(), '${email}', '${hashed}', 'ADMIN', NOW())
        ON CONFLICT (email) DO NOTHING;
    `);
    console.log('Admin user ensured');
    
    // Check users
    const users = await prisma.$queryRawUnsafe(`SELECT * FROM "User"`);
    console.log('Current users:', users);

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
