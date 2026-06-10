const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');

async function main() {
  try {
    // 3. Add column to User
    try {
      await prisma.$executeRawUnsafe(`ALTER TABLE "User" ADD COLUMN "role" "Role" NOT NULL DEFAULT 'PRODUCCION'::"Role";`);
      console.log('Added role column');
    } catch(e) {
      console.log('Role column probably already exists or error:', e.message);
    }

    // 4. Create Admin User
    const email = 'admin@admin.com';
    const password = 'admin';
    const hashed = await bcrypt.hash(password, 10);
    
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
