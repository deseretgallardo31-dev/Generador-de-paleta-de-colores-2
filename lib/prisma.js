// lib/prisma.js
import { PrismaClient } from '@prisma/client';

// Evita múltiples instancias de Prisma en desarrollo
let prisma;

if (!global.prisma) {
  global.prisma = new PrismaClient();
}

prisma = global.prisma;

export default prisma;