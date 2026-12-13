const path = require('node:path');
const multer = require('multer');
const env = require('../config/env');
const AppError = require('../utils/AppError');

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png']);
const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.mov',
  '.avi',
  '.webm',
  '.mkv',
  '.m4v',
  '.3gp',
  '.wmv',
  '.flv',
  '.mpeg',
  '.mpg'
]);

const storage = multer.memoryStorage();

function photoFileFilter(_req, file, cb) {
  const mime = (file.mimetype || '').toLowerCase();
  const ext = path.extname(file.originalname || '').toLowerCase();

  // Rechazo explícito e informativo para archivos de video
  if (mime.startsWith('video/') || VIDEO_EXTENSIONS.has(ext)) {
    return cb(
      new AppError(
        `Formato de video no admitido (${ext || mime}). Bitácora de Amor solo acepta fotografías en formato JPG/JPEG o PNG.`,
        415,
        'VIDEO_NOT_ALLOWED',
        { receivedMime: file.mimetype, receivedExtension: ext || null, allowedFormats: ['JPG', 'JPEG', 'PNG'] }
      )
    );
  }

  // Validar MIME y extensión estrictamente para JPG/JPEG y PNG
  if (!ALLOWED_MIME_TYPES.has(mime) || !ALLOWED_EXTENSIONS.has(ext)) {
    return cb(
      new AppError(
        `Formato de archivo no admitido (${ext || mime || 'desconocido'}). Solo se permiten imágenes JPG, JPEG o PNG.`,
        415,
        'UNSUPPORTED_MEDIA_TYPE',
        { receivedMime: file.mimetype, receivedExtension: ext || null, allowedFormats: ['JPG', 'JPEG', 'PNG'] }
      )
    );
  }

  return cb(null, true);
}

const uploadSinglePhotoMiddleware = multer({
  storage,
  fileFilter: photoFileFilter,
  limits: {
    fileSize: env.maxPhotoSizeBytes,
    files: 1
  }
}).single('photo');

module.exports = {
  uploadSinglePhotoMiddleware,
  ALLOWED_MIME_TYPES,
  ALLOWED_EXTENSIONS
};
