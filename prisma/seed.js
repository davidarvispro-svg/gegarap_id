const { PrismaClient } = require('@prisma/client');
const { PrismaLibSQL } = require('@prisma/adapter-libsql');
const { createClient } = require('@libsql/client');

async function main() {
  const libsql = createClient({
    url: process.env.DATABASE_URL || 'file:./dev.db',
  });
  const adapter = new PrismaLibSQL(libsql);
  const prisma = new PrismaClient({ adapter });

  await prisma.providerProfile.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({
    data: {
      name: 'Budi (Tukang Ledeng)',
      email: 'budi@example.com',
      role: 'PROVIDER',
      providerProfile: {
        create: {
          category: 'Tukang Ledeng',
          dailyRate: 150000,
          goPayNumber: '081234567890',
          isVerified: true,
          latitude: -7.7956,
          longitude: 110.3695,
        }
      }
    }
  });

  await prisma.user.create({
    data: {
      name: 'Agus (Tukang Listrik)',
      email: 'agus@example.com',
      role: 'PROVIDER',
      providerProfile: {
        create: {
          category: 'Tukang Listrik',
          dailyRate: 180000,
          goPayNumber: '081298765432',
          isVerified: true,
          latitude: -7.7828,
          longitude: 110.3755,
        }
      }
    }
  });

  await prisma.user.create({
    data: {
      name: 'Siti (Pembersih Rumah)',
      email: 'siti@example.com',
      role: 'PROVIDER',
      providerProfile: {
        create: {
          category: 'Pembersih Rumah',
          dailyRate: 120000,
          goPayNumber: '081211223344',
          isVerified: true,
          latitude: -7.8012,
          longitude: 110.3642,
        }
      }
    }
  });

  console.log('Seed completed.');
  await prisma.$disconnect();
}

main().catch(console.error);
