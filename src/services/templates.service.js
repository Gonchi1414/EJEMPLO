const { prisma } = require('../config/database');
const AppError = require('../utils/AppError');

function mapTemplateRow(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    layoutType: row.layoutType,
    supportedCounts: row.supportedCounts,
    minPhotos: row.minPhotos,
    maxPhotos: row.maxPhotos,
    defaultPalette: row.defaultPalette,
    supportedSizes: row.supportedSizes,
    previewConfig: row.previewConfig,
    isFree: row.isFree,
    sortOrder: row.sortOrder
  };
}

/**
 * Lista las plantillas gratuitas filtrables por cantidad de fotografías requerida.
 */
async function listTemplates({ photoCount, layoutType } = {}) {
  let parsedPhotoCount = null;
  if (photoCount !== undefined && photoCount !== '') {
    parsedPhotoCount = Number(photoCount);
    if (!Number.isInteger(parsedPhotoCount) || parsedPhotoCount < 1 || parsedPhotoCount > 4) {
      throw new AppError(
        'El parámetro "photoCount" debe ser un número entero entre 1 y 4.',
        400,
        'INVALID_PHOTO_COUNT'
      );
    }
  }

  const rows = await prisma.template.findMany({
    orderBy: { sortOrder: 'asc' }
  });

  let templates = rows.map(mapTemplateRow);

  if (parsedPhotoCount !== null) {
    templates = templates.filter(
      (tpl) => Array.isArray(tpl.supportedCounts) && tpl.supportedCounts.includes(parsedPhotoCount)
    );
  }

  if (layoutType && String(layoutType).trim()) {
    const targetLayout = String(layoutType).trim().toLowerCase();
    templates = templates.filter((tpl) => tpl.layoutType.toLowerCase() === targetLayout);
  }

  return {
    count: templates.length,
    photoCountFilter: parsedPhotoCount,
    templates
  };
}

async function getTemplateById(templateId) {
  if (!templateId || typeof templateId !== 'string') {
    throw new AppError('El identificador de plantilla es obligatorio.', 400, 'INVALID_TEMPLATE_ID');
  }

  const row = await prisma.template.findUnique({
    where: { id: templateId.trim() }
  });

  if (!row) {
    throw new AppError(`No se encontró la plantilla "${templateId}".`, 404, 'TEMPLATE_NOT_FOUND');
  }

  return mapTemplateRow(row);
}

module.exports = {
  listTemplates,
  getTemplateById
};
