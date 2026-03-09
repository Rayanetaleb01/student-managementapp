// Client Prisma pour accéder à la base de données
import { PrismaClient } from '@prisma/client';

// Éviter l'instanciation multiple du client Prisma en développement
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['warn', 'error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
