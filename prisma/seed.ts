// Seed script to populate database with demo data
import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Créer l'utilisateur de démonstration
  const demoUser = await prisma.user.upsert({
    where: { email: 'rayane@esisa.ma' },
    update: {},
    create: {
      email: 'rayane@esisa.ma',
      name: 'Rayane Taleb',
      password: await bcryptjs.hash('rayane123', 10),
    },
  });

  console.log(`✅ Demo user created/updated: ${demoUser.email}`);

  // Créer quelques étudiants de démonstration
  const students = [
    {
      firstName: 'Ahmed',
      lastName: 'Hassan',
      email: 'ahmed.hassan@esisa.ma',
      phone: '+212 6 12 34 5678',
      address: 'Casablanca, Morocco',
      studentId: 'STU20240001',
      major: 'Informatique',
      gpa: 3.85,
      status: 'active',
      userId: demoUser.id,
    },
    {
      firstName: 'Fatima',
      lastName: 'Amina',
      email: 'fatima.amina@esisa.ma',
      phone: '+212 6 23 45 6789',
      address: 'Rabat, Morocco',
      studentId: 'STU20240002',
      major: 'Génie Logiciel',
      gpa: 3.92,
      status: 'active',
      userId: demoUser.id,
    },
    {
      firstName: 'Mohamed',
      lastName: 'Karim',
      email: 'mohamed.karim@esisa.ma',
      phone: '+212 6 34 56 7890',
      address: 'Fès, Morocco',
      studentId: 'STU20240003',
      major: 'Sécurité Informatique',
      gpa: 3.75,
      status: 'active',
      userId: demoUser.id,
    },
    {
      firstName: 'Noor',
      lastName: 'Layla',
      email: 'noor.layla@esisa.ma',
      phone: '+212 6 45 67 8901',
      address: 'Tangier, Morocco',
      studentId: 'STU20240004',
      major: 'Réseaux et Télécommunications',
      gpa: 3.68,
      status: 'active',
      userId: demoUser.id,
    },
  ];

  for (const student of students) {
    await prisma.student.upsert({
      where: { email: student.email },
      update: {},
      create: student,
    });
    console.log(`✅ Student created: ${student.firstName} ${student.lastName}`);
  }

  console.log('🎉 Database seeded successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error seeding database:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
