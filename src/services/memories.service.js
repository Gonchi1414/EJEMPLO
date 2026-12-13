const fs = require('node:fs');
const { prisma } = require('../config/database');
const AppError = require('../utils/AppError');
const { resolvePalette } = require('../utils/palettes');
const { PRINT_SIZES } = require('../utils/printDimensions');
const { parseDateId, getDateById } = require('./dates.service');
const { getTemplateById } = require('./templates.service');

const VALID_PRINT_SIZES = new Set(Object.keys(PRINT_SIZES));
const VALID_ORIENTATIONS = new Set(['portrait', 'landscape']);

/**
 * Crea o actualiza la personalización del recuerdo de una cita en PostgreSQL.
 */
async function upsertMemory(rawDateId, payload = {}) {
  const dateId = parseDateId(rawDateId);
  const dateDetail = await getDateById(dateId);

  const templateId = payload.templateId || 'classic-frame';
  const template = await getTemplateById(templateId);

  if (!template.supportedCounts.includes(dateDetail.requiredPhotos)) {
    throw new AppError(
      `La plantilla "${template.name}" (${template.id}) soporta ${template.supportedCounts.join(', ')} foto(s), pero la cita #${dateId} requiere ${dateDetail.requiredPhotos} foto(s).`,
      400,
      'TEMPLATE_PHOTO_COUNT_MISMATCH',
      {
        templateId: template.id,
        supportedCounts: template.supportedCounts,
        requiredPhotos: dateDetail.requiredPhotos
      }
    );
  }

  const printSize = String(payload.printSize || 'A4').toUpperCase();
  if (!VALID_PRINT_SIZES.has(printSize)) {
    throw new AppError(
      `Tamaño de impresión no válido ("${printSize}"). Valores permitidos: ${Array.from(VALID_PRINT_SIZES).join(', ')}.`,
      400,
      'INVALID_PRINT_SIZE'
    );
  }

  if (!template.supportedSizes.includes(printSize)) {
    throw new AppError(
      `La plantilla "${template.name}" no soporta el tamaño "${printSize}". Tamaños compatibles: ${template.supportedSizes.join(', ')}.`,
      400,
      'UNSUPPORTED_TEMPLATE_SIZE'
    );
  }

  const orientation = String(payload.orientation || 'portrait').toLowerCase();
  if (!VALID_ORIENTATIONS.has(orientation)) {
    throw new AppError(
      'La orientación debe ser "portrait" o "landscape".',
      400,
      'INVALID_ORIENTATION'
    );
  }

  const customTitle =
    typeof payload.customTitle === 'string' && payload.customTitle.trim()
      ? payload.customTitle.trim()
      : dateDetail.title;

  if (customTitle.length > 120) {
    throw new AppError('El título personalizado no debe superar los 120 caracteres.', 400, 'TITLE_TOO_LONG');
  }

  const customMessage = typeof payload.customMessage === 'string' ? payload.customMessage.trim() : '';
  if (customMessage.length > 500) {
    throw new AppError('El mensaje personalizado no debe superar los 500 caracteres.', 400, 'MESSAGE_TOO_LONG');
  }

  const { paletteId, colors } = resolvePalette(payload.paletteId || 'rose-blush', payload.paletteColors || {});
  const showDate = payload.showDate === undefined ? true : Boolean(payload.showDate);
  const showDateNumber = payload.showDateNumber === undefined ? true : Boolean(payload.showDateNumber);

  await prisma.memory.upsert({
    where: { dateId },
    create: {
      dateId,
      templateId: template.id,
      customTitle,
      customMessage,
      paletteId,
      paletteColors: colors,
      printSize,
      orientation,
      showDate,
      showDateNumber
    },
    update: {
      templateId: template.id,
      customTitle,
      customMessage,
      paletteId,
      paletteColors: colors,
      printSize,
      orientation,
      showDate,
      showDateNumber
    }
  });

  return getMemoryForDate(dateId);
}

/**
 * Obtiene el recuerdo personalizado junto con la información de la cita,
 * plantilla elegida y fotografías asociadas por espacio.
 */
async function getMemoryForDate(rawDateId) {
  const dateId = parseDateId(rawDateId);
  const dateDetail = await getDateById(dateId);

  if (!dateDetail.memory) {
    throw new AppError(
      `La cita #${dateId} aún no tiene un recuerdo personalizado guardado. Créalo primero con PUT /api/dates/${dateId}/memory.`,
      404,
      'MEMORY_NOT_FOUND'
    );
  }

  const template = await getTemplateById(dateDetail.memory.templateId);

  return {
    memory: dateDetail.memory,
    date: {
      id: dateDetail.id,
      number: dateDetail.number,
      title: dateDetail.title,
      description: dateDetail.description,
      category: dateDetail.category,
      requiredPhotos: dateDetail.requiredPhotos,
      uploadedPhotosCount: dateDetail.uploadedPhotosCount,
      isCompleted: dateDetail.isCompleted,
      completedAt: dateDetail.completedAt
    },
    template,
    slots: dateDetail.slots
  };
}

/**
 * Construye el contexto completo con rutas físicas de las fotografías para exportar PDF o Imagen HD.
 */
async function getExportContext(rawDateId, queryOverrides = {}) {
  const context = await getMemoryForDate(rawDateId);

  if (context.date.uploadedPhotosCount === 0) {
    throw new AppError(
      `Debes subir al menos una fotografía en la cita #${context.date.number} antes de exportar el recuerdo.`,
      400,
      'NO_PHOTOS_TO_EXPORT'
    );
  }

  const photoRows = await prisma.photo.findMany({
    where: { dateId: context.date.id },
    select: { slotIndex: true, storagePath: true }
  });

  const pathBySlot = new Map(photoRows.map((row) => [row.slotIndex, row.storagePath]));

  const slotsWithFiles = context.slots.map((slot) => {
    const filePath = pathBySlot.get(slot.slotIndex) || null;
    return {
      ...slot,
      filePath: filePath && fs.existsSync(filePath) ? filePath : null
    };
  });

  let printSize = context.memory.printSize;
  if (queryOverrides.printSize) {
    const candidate = String(queryOverrides.printSize).toUpperCase();
    if (!VALID_PRINT_SIZES.has(candidate)) {
      throw new AppError(`Tamaño de impresión no válido: "${candidate}".`, 400, 'INVALID_PRINT_SIZE');
    }
    printSize = candidate;
  }

  let orientation = context.memory.orientation;
  if (queryOverrides.orientation) {
    const candidate = String(queryOverrides.orientation).toLowerCase();
    if (!VALID_ORIENTATIONS.has(candidate)) {
      throw new AppError(`Orientación no válida: "${candidate}".`, 400, 'INVALID_ORIENTATION');
    }
    orientation = candidate;
  }

  return {
    ...context,
    printSize,
    orientation,
    slotsWithFiles
  };
}

module.exports = {
  upsertMemory,
  getMemoryForDate,
  getExportContext
};
