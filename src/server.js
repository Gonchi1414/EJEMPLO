const env = require('./config/env');
const { connectDb, disconnectDb } = require('./config/database');
const { ensureSeeded } = require('./database/seeds/seed');
const app = require('./app');

async function bootstrap() {
  await connectDb();
  const seedInfo = await ensureSeeded();
  if (!seedInfo.skipped) {
    console.log('[Seed] Catálogo inicializado en PostgreSQL:', seedInfo);
  }

  const server = app.listen(env.port, env.host, () => {
    console.log(`Bitácora de Amor API escuchando en http://${env.host}:${env.port}/api`);
  });

  const shutdown = (signal) => {
    console.log(`\nRecibida señal ${signal}. Cerrando servidor...`);
    server.close(async () => {
      await disconnectDb();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  return server;
}

if (require.main === module) {
  bootstrap().catch(async (err) => {
    console.error('Error al iniciar el servidor:', err);
    await disconnectDb();
    process.exit(1);
  });
}

module.exports = { bootstrap };
