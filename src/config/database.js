const fs = require('node:fs');
const { PrismaClient } = require('@prisma/client');
const env = require('./env');

const globalForPrisma = globalThis;

const prisma =
  globalForPrisma.__bitacoraPrisma ||
  new PrismaClient({
    log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error']
  });

if (env.nodeEnv !== 'production') {
  globalForPrisma.__bitacoraPrisma = prisma;
}

/**
 * Asegura la existencia del directorio de subidas y valida la conexión con PostgreSQL (Neon).
 */
async function connectDb() {
  fs.mkdirSync(env.uploadsDir, { recursive: true });
  await prisma.$connect();
  return prisma;
}

async function disconnectDb() {
  await prisma.$disconnect();
}

module.exports = {
  prisma,
  connectDb,
  disconnectDb
};
