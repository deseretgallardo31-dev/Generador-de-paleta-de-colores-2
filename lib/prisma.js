// lib/prisma.js
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis;

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query', 'error', 'warn'], // Para debug
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

// Prueba de conexión al iniciar (opcional)
prisma.$connect()
  .then(() => console.log('✅ Conectado a PostgreSQL via Prisma'))
  .catch(err => {
    console.error('❌ Error conectando a la BD:', err.message);
    console.error('URL usada:', process.env.DATABASE_URL?.replace(/:[^:]*@/, ':****@'));
  });