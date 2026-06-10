const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');

const envPath = path.join(process.cwd(), '.env');
const envLines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
for (const line of envLines) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const index = trimmed.indexOf('=');
  if (index === -1) continue;
  const key = trimmed.slice(0, index).trim();
  let value = trimmed.slice(index + 1).trim();
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    value = value.slice(1, -1);
  }
  process.env[key] = value;
}

const prisma = new PrismaClient();

(async () => {
  await prisma.$executeRawUnsafe(`DROP TYPE IF EXISTS "Role";`);
  await prisma.$executeRawUnsafe(`CREATE TYPE "Role" AS ENUM ('ADMIN', 'CALIDAD', 'PRODUCCION', 'GERENCIA');`);

  await prisma.$executeRawUnsafe(`
    ALTER TABLE "User"
    ADD COLUMN IF NOT EXISTS "role" "Role" NOT NULL DEFAULT 'PRODUCCION';
  `);

  const email = 'admin@admin.com';
  const password = 'admin';

  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    console.log(JSON.stringify({ status: 'exists', email: existing.email, role: existing.role }));
    await prisma.$disconnect();
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashed,
      role: 'ADMIN',
    },
  });

  console.log(JSON.stringify({ status: 'created', email: user.email, role: user.role }));
  await prisma.$disconnect();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
