const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const rootDir = process.cwd();

function resolveFromRoot(targetPath, fallbackRelative) {
  const chosen = targetPath || fallbackRelative;
  return path.isAbsolute(chosen) ? chosen : path.resolve(rootDir, chosen);
}

const maxPhotoSizeMb = Number(process.env.MAX_PHOTO_SIZE_MB || 10);

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 3000),
  host: process.env.HOST || '0.0.0.0',
  appBaseUrl: (process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`).replace(/\/+$/, ''),
  databaseUrl: process.env.DATABASE_URL || '',
  uploadsDir: resolveFromRoot(process.env.UPLOADS_DIR, 'storage/uploads'),
  maxPhotoSizeMb: Number.isFinite(maxPhotoSizeMb) && maxPhotoSizeMb > 0 ? maxPhotoSizeMb : 10,
  maxPhotoSizeBytes: (Number.isFinite(maxPhotoSizeMb) && maxPhotoSizeMb > 0 ? maxPhotoSizeMb : 10) * 1024 * 1024,
  corsOrigin: process.env.CORS_ORIGIN || '*'
};

module.exports = env;
