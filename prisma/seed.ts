import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const users = [
    { email: 'admin@vistracker.com', password: 'admin123', role: 'ADMINISTRADOR' },
    { email: 'gerente@vistracker.com', password: 'gerente123', role: 'GERENTE' },
    { email: 'empleado@vistracker.com', password: 'empleado123', role: 'EMPLEADO' },
    { email: 'calidad@vistracker.com', password: 'calidad123', role: 'CALIDAD' },
    { email: 'cliente@vistracker.com', password: 'cliente123', role: 'CLIENTE' },
  ]

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        password: user.password, // In a real app, hash this!
        role: user.role as any,
      },
    })
  }

  console.log('Seed finished.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
