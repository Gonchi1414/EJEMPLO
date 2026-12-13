const multer = require('multer');
const env = require('../config/env');
const AppError = require('../utils/AppError');

/**
 * Middleware global de manejo de errores.
 * Normaliza errores de Multer, AppError operacionales, JSON malformado y fallos inesperados.
 */
function errorHandler(err, req, res, _next) {
  // Error de parsing JSON en express.json()
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'El cuerpo de la petición no contiene un JSON válido.'
      }
    });
  }

  // Errores propios de Multer (límites de tamaño o campo inesperado)
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({
        success: false,
        error: {
          code: 'FILE_TOO_LARGE',
          message: `La fotografía excede el tamaño máximo permitido de ${env.maxPhotoSizeMb} MB.`
        }
      });
    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE' || err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_UPLOAD_FIELD',
          message: 'Debes enviar exactamente un archivo de imagen en el campo multipart "photo".'
        }
      });
    }

    return res.status(400).json({
      success: false,
      error: {
        code: 'UPLOAD_ERROR',
        message: `Error al procesar el archivo subido: ${err.message}`
      }
    });
  }

  // Errores operacionales controlados (AppError)
  if (err instanceof AppError || (err && typeof err.statusCode === 'number')) {
    const statusCode = err.statusCode || 400;
    const response = {
      success: false,
      error: {
        code: err.code || 'BAD_REQUEST',
        message: err.message
      }
    };
    if (err.details) {
      response.error.details = err.details;
    }
    return res.status(statusCode).json(response);
  }

  // Error inesperado no controlado
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err);

  return res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message:
        env.nodeEnv === 'production'
          ? 'Ocurrió un error interno inesperado en el servidor.'
          : err.message || 'Error interno del servidor'
    }
  });
}

module.exports = errorHandler;
