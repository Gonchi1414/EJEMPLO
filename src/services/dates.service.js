const { prisma } = require('../config/database');
const env = require('../config/env');
const AppError = require('../utils/AppError');

const VALID_STATUS_FILTERS = new Set(['all', 'pending', 'completed']);

function parseDateId(rawId) {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 100) {
    throw new AppError(
      'El identificador de la cita debe ser un número entero entre 1 y 100.',
      400,
      'INVALID_DATE_ID'
    );
  }
  return parsed;
}

/**
 * Valida estrictamente una fecha ISO (YYYY-MM-DD o ISO-8601 completa),
 * rechazando fechas imposibles como 2026-02-30.
 */
function parseAndValidateCompletionDate(rawValue) {
  if (rawValue === null) {
    return null;
  }

  if (typeof rawValue !== 'string' || !rawValue.trim()) {
    throw new AppError(
      'El campo "completedAt" debe ser una fecha válida en formato ISO (ej. "2026-12-13" o "2026-12-13T20:30:00Z") o null.',
      400,
      'INVALID_COMPLETED_AT'
    );
  }

  const trimmed = rawValue.trim();

  const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (dateOnlyMatch) {
    const year = Number(dateOnlyMatch[1]);
    const month = Number(dateOnlyMatch[2]);
    const day = Number(dateOnlyMatch[3]);
    const candidate = new Date(Date.UTC(year, month - 1, day));
    if (
      candidate.getUTCFullYear() !== year ||
      candidate.getUTCMonth() + 1 !== month ||
      candidate.getUTCDate() !== day
    ) {
      throw new AppError(
        `La fecha "${trimmed}" no es válida en el calendario.`,
        400,
        'INVALID_COMPLETED_AT'
      );
    }
    return candidate;
  }

  const timestamp = Date.parse(trimmed);
  if (Number.isNaN(timestamp)) {
    throw new AppError(
      `El valor "${trimmed}" no corresponde a una fecha ISO-8601 válida.`,
      400,
      'INVALID_COMPLETED_AT'
    );
  }

  return new Date(timestamp);
}

/**
 * Calcula el progreso global sobre las 100 citas del catálogo en PostgreSQL.
 */
async function getProgressSummary() {
  const [total, completed] = await Promise.all([
    prisma.dateItem.count(),
    prisma.dateItem.count({ where: { completedAt: { not: null } } })
  ]);

  const effectiveTotal = total || 100;
  const pending = effectiveTotal - completed;
  const percentage = effectiveTotal > 0 ? Math.round((completed / effectiveTotal) * 10000) / 100 : 0;

  return {
    total: effectiveTotal,
    completed,
    pending,
    percentage
  };
}

function buildPhotoDto(photoRow) {
  if (!photoRow) return null;
  return {
    id: photoRow.id,
    dateId: photoRow.dateId,
    slotIndex: photoRow.slotIndex,
    filename: photoRow.filename,
    originalName: photoRow.originalName,
    mimeType: photoRow.mimeType,
    extension: photoRow.extension,
    sizeBytes: photoRow.sizeBytes,
    width: photoRow.width,
    height: photoRow.height,
    url: `${env.appBaseUrl}/uploads/${photoRow.filename}`,
    uploadedAt: photoRow.uploadedAt instanceof Date ? photoRow.uploadedAt.toISOString() : photoRow.uploadedAt
  };
}

/**
 * Lista las citas del catálogo filtrando por status (all | pending | completed),
 * categoría o texto, e incluye siempre el cálculo de progreso global.
 */
async function listDates({ status = 'all', category, search } = {}) {
  const normalizedStatus = String(status).toLowerCase();
  if (!VALID_STATUS_FILTERS.has(normalizedStatus)) {
    throw new AppError(
      'El filtro "status" solo admite los valores: all, pending o completed.',
      400,
      'INVALID_STATUS_FILTER'
    );
  }

  const where = {};

  if (normalizedStatus === 'completed') {
    where.completedAt = { not: null };
  } else if (normalizedStatus === 'pending') {
    where.completedAt = null;
  }

  if (category && String(category).trim()) {
    where.category = { equals: String(category).trim(), mode: 'insensitive' };
  }

  if (search && String(search).trim()) {
    const term = String(search).trim();
    const numericTerm = Number(term);
    where.OR = [
      { title: { contains: term, mode: 'insensitive' } },
      { description: { contains: term, mode: 'insensitive' } },
      ...(Number.isInteger(numericTerm) && numericTerm >= 1 && numericTerm <= 100
        ? [{ number: numericTerm }]
        : [])
    ];
  }

  const [rows, progress] = await Promise.all([
    prisma.dateItem.findMany({
      where,
      orderBy: { number: 'asc' },
      include: {
        slots: {
          select: {
            photo: { select: { id: true } }
          }
        },
        memory: {
          select: { id: true }
        }
      }
    }),
    getProgressSummary()
  ]);

  const items = rows.map((row) => ({
    id: row.id,
    number: row.number,
    title: row.title,
    description: row.description,
    category: row.category,
    requiredPhotos: row.requiredPhotos,
    uploadedPhotosCount: row.slots.filter((s) => Boolean(s.photo)).length,
    isCompleted: row.completedAt !== null,
    completedAt: row.completedAt ? row.completedAt.toISOString() : null,
    hasMemory: Boolean(row.memory),
    updatedAt: row.updatedAt.toISOString()
  }));

  return {
    progress,
    filter: normalizedStatus,
    count: items.length,
    dates: items
  };
}

/**
 * Obtiene el detalle completo de una cita incluyendo sus espacios/guías de pose,
 * las fotografías subidas por espacio y la personalización de recuerdo (si existe).
 */
async function getDateById(rawId) {
  const dateId = parseDateId(rawId);

  const dateRow = await prisma.dateItem.findUnique({
    where: { id: dateId },
    include: {
      slots: {
        orderBy: { slotIndex: 'asc' },
        include: {
          photo: true
        }
      },
      memory: true
    }
  });

  if (!dateRow) {
    throw new AppError(`No se encontró la cita #${dateId}.`, 404, 'DATE_NOT_FOUND');
  }

  const slots = dateRow.slots.map((slot) => ({
    slotIndex: slot.slotIndex,
    title: slot.title,
    poseGuide: slot.poseGuide,
    framingGuide: slot.framingGuide,
    compositionTip: slot.compositionTip,
    photo: buildPhotoDto(slot.photo)
  }));

  const uploadedPhotosCount = slots.filter((s) => Boolean(s.photo)).length;

  return {
    id: dateRow.id,
    number: dateRow.number,
    title: dateRow.title,
    description: dateRow.description,
    category: dateRow.category,
    requiredPhotos: dateRow.requiredPhotos,
    uploadedPhotosCount,
    isCompleted: dateRow.completedAt !== null,
    completedAt: dateRow.completedAt ? dateRow.completedAt.toISOString() : null,
    slots,
    memory: dateRow.memory
      ? {
          id: dateRow.memory.id,
          templateId: dateRow.memory.templateId,
          customTitle: dateRow.memory.customTitle,
          customMessage: dateRow.memory.customMessage,
          paletteId: dateRow.memory.paletteId,
          paletteColors: dateRow.memory.paletteColors,
          printSize: dateRow.memory.printSize,
          orientation: dateRow.memory.orientation,
          showDate: dateRow.memory.showDate,
          showDateNumber: dateRow.memory.showDateNumber,
          createdAt: dateRow.memory.createdAt.toISOString(),
          updatedAt: dateRow.memory.updatedAt.toISOString()
        }
      : null,
    createdAt: dateRow.createdAt.toISOString(),
    updatedAt: dateRow.updatedAt.toISOString()
  };
}

/**
 * Registra o actualiza la fecha de realización de una cita.
 * Al asignar una fecha válida, la cita queda completada automáticamente.
 */
async function updateDateCompletion(rawId, rawCompletedAt) {
  const dateId = parseDateId(rawId);
  const completedAt = parseAndValidateCompletionDate(rawCompletedAt);

  const existing = await prisma.dateItem.findUnique({
    where: { id: dateId },
    select: { id: true }
  });

  if (!existing) {
    throw new AppError(`No se encontró la cita #${dateId}.`, 404, 'DATE_NOT_FOUND');
  }

  await prisma.dateItem.update({
    where: { id: dateId },
    data: { completedAt }
  });

  const [date, progress] = await Promise.all([getDateById(dateId), getProgressSummary()]);

  return {
    date,
    progress
  };
}

module.exports = {
  parseDateId,
  getProgressSummary,
  buildPhotoDto,
  listDates,
  getDateById,
  updateDateCompletion
};
