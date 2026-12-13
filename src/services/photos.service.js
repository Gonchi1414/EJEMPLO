const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const sharp = require('sharp');
const { prisma } = require('../config/database');
const env = require('../config/env');
const AppError = require('../utils/AppError');
const { inspectImageSignature } = require('../utils/fileSignature');
const { parseDateId, buildPhotoDto } = require('./dates.service');

function parseSlotIndex(rawSlotIndex) {
  const parsed = Number(rawSlotIndex);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 4) {
    throw new AppError(
      'El número de espacio fotográfico (slotIndex) debe ser un entero positivo (1 a 4).',
      400,
      'INVALID_SLOT_INDEX'
    );
  }
  return parsed;
}

async function assertSlotExists(dateId, slotIndex) {
  const dateRow = await prisma.dateItem.findUnique({
    where: { id: dateId },
    select: { id: true, requiredPhotos: true }
  });

  if (!dateRow) {
    throw new AppError(`No se encontró la cita #${dateId}.`, 404, 'DATE_NOT_FOUND');
  }

  const slotRow = await prisma.dateSlot.findUnique({
    where: {
      dateId_slotIndex: {
        dateId,
        slotIndex
      }
    }
  });

  if (!slotRow) {
    throw new AppError(
      `La cita #${dateId} solo dispone de ${dateRow.requiredPhotos} espacio(s) fotográfico(s) (1 a ${dateRow.requiredPhotos}).`,
      400,
      'SLOT_OUT_OF_RANGE',
      { dateId, requestedSlot: slotIndex, requiredPhotos: dateRow.requiredPhotos }
    );
  }

  return slotRow;
}

function safeUnlink(filePath) {
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (err) {
    console.warn(`No se pudo eliminar archivo previo (${filePath}):`, err.message);
  }
}

/**
 * Sube o reemplaza la fotografía de un espacio específico de la cita.
 * Realiza triple validación: Multer MIME/extensión + magic bytes + lectura Sharp.
 */
async function uploadOrReplacePhoto(rawDateId, rawSlotIndex, file) {
  const dateId = parseDateId(rawDateId);
  const slotIndex = parseSlotIndex(rawSlotIndex);
  await assertSlotExists(dateId, slotIndex);

  if (!file || !file.buffer || file.buffer.length === 0) {
    throw new AppError(
      'Debes adjuntar una fotografía en formato JPG/JPEG o PNG dentro del campo "photo".',
      400,
      'PHOTO_FILE_REQUIRED'
    );
  }

  // 1. Validación real por firma binaria (magic bytes)
  const signature = inspectImageSignature(file.buffer);
  if (!signature.valid) {
    if (signature.isVideo) {
      throw new AppError(
        `El archivo "${file.originalname}" contiene datos de video (${signature.detectedType}). Los videos están estrictamente prohibidos; sube únicamente imágenes JPG/JPEG o PNG.`,
        415,
        'VIDEO_NOT_ALLOWED',
        { detectedType: signature.detectedType, allowedFormats: ['JPG', 'JPEG', 'PNG'] }
      );
    }

    throw new AppError(
      `El contenido binario del archivo "${file.originalname}" no corresponde a una imagen JPG/JPEG ni PNG válida.`,
      415,
      'INVALID_IMAGE_SIGNATURE',
      { allowedFormats: ['JPG', 'JPEG', 'PNG'] }
    );
  }

  // 2. Verificación estructural y extracción de dimensiones con Sharp
  let metadata;
  try {
    metadata = await sharp(file.buffer).metadata();
  } catch (_err) {
    throw new AppError(
      'La imagen está dañada o no se pudo decodificar como JPG/PNG válido.',
      400,
      'CORRUPTED_IMAGE'
    );
  }

  if (!metadata || (metadata.format !== 'jpeg' && metadata.format !== 'png')) {
    throw new AppError(
      `Formato decodificado no admitido (${metadata?.format || 'desconocido'}). Solo se permiten JPG/JPEG y PNG.`,
      415,
      'UNSUPPORTED_MEDIA_TYPE'
    );
  }

  fs.mkdirSync(env.uploadsDir, { recursive: true });

  const normalizedExt = metadata.format === 'png' ? 'png' : 'jpg';
  const normalizedMime = metadata.format === 'png' ? 'image/png' : 'image/jpeg';
  const photoId = randomUUID();
  const filename = `date-${String(dateId).padStart(3, '0')}-slot-${slotIndex}-${photoId}.${normalizedExt}`;
  const targetPath = path.join(env.uploadsDir, filename);

  fs.writeFileSync(targetPath, file.buffer);

  let previousFilePath = null;
  let savedRow = null;

  try {
    savedRow = await prisma.$transaction(async (tx) => {
      const existing = await tx.photo.findUnique({
        where: {
          dateId_slotIndex: {
            dateId,
            slotIndex
          }
        }
      });

      if (existing) {
        previousFilePath = existing.storagePath;
        await tx.photo.delete({ where: { id: existing.id } });
      }

      return tx.photo.create({
        data: {
          id: photoId,
          dateId,
          slotIndex,
          filename,
          originalName: file.originalname || filename,
          mimeType: normalizedMime,
          extension: normalizedExt,
          sizeBytes: file.size,
          width: metadata.width || null,
          height: metadata.height || null,
          storagePath: targetPath
        }
      });
    });
  } catch (err) {
    safeUnlink(targetPath);
    throw err;
  }

  if (previousFilePath && previousFilePath !== targetPath) {
    safeUnlink(previousFilePath);
  }

  return {
    replaced: Boolean(previousFilePath),
    photo: buildPhotoDto(savedRow)
  };
}

/**
 * Elimina la fotografía asociada a un espacio específico de una cita.
 */
async function deletePhoto(rawDateId, rawSlotIndex) {
  const dateId = parseDateId(rawDateId);
  const slotIndex = parseSlotIndex(rawSlotIndex);
  await assertSlotExists(dateId, slotIndex);

  const existing = await prisma.photo.findUnique({
    where: {
      dateId_slotIndex: {
        dateId,
        slotIndex
      }
    }
  });

  if (!existing) {
    throw new AppError(
      `No existe ninguna fotografía cargada en el espacio ${slotIndex} de la cita #${dateId}.`,
      404,
      'PHOTO_NOT_FOUND'
    );
  }

  await prisma.photo.delete({ where: { id: existing.id } });
  safeUnlink(existing.storagePath);

  return {
    deletedPhotoId: existing.id,
    dateId,
    slotIndex
  };
}

module.exports = {
  uploadOrReplacePhoto,
  deletePhoto
};
