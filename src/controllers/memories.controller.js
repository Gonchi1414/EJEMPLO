const asyncHandler = require('../utils/asyncHandler');
const memoriesService = require('../services/memories.service');
const { generateMemoryPdf } = require('../services/pdfExport.service');
const { generateMemoryImage } = require('../services/imageExport.service');

const upsertMemory = asyncHandler(async (req, res) => {
  const result = await memoriesService.upsertMemory(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: `Recuerdo personalizado de la cita #${result.date.number} guardado correctamente.`,
    data: result
  });
});

const getMemory = asyncHandler(async (req, res) => {
  const result = await memoriesService.getMemoryForDate(req.params.id);

  res.status(200).json({
    success: true,
    data: result
  });
});

const exportMemoryPdf = asyncHandler(async (req, res) => {
  const { printSize, orientation } = req.query;
  const context = await memoriesService.getExportContext(req.params.id, { printSize, orientation });
  const pdfBuffer = await generateMemoryPdf(context);

  const fileSlug = `bitacora-cita-${String(context.date.number).padStart(2, '0')}-${context.printSize.toLowerCase()}.pdf`;

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${fileSlug}"`);
  res.setHeader('Content-Length', pdfBuffer.length);
  res.status(200).send(pdfBuffer);
});

const exportMemoryImage = asyncHandler(async (req, res) => {
  const { format = 'png', resolution = 'hd', printSize, orientation } = req.query;
  const context = await memoriesService.getExportContext(req.params.id, { printSize, orientation });
  const exported = await generateMemoryImage(context, { format, resolution });

  const fileSlug = `bitacora-cita-${String(context.date.number).padStart(2, '0')}-${resolution}.${exported.extension}`;

  res.setHeader('Content-Type', exported.mimeType);
  res.setHeader('Content-Disposition', `attachment; filename="${fileSlug}"`);
  res.setHeader('X-Image-Width', String(exported.width));
  res.setHeader('X-Image-Height', String(exported.height));
  res.setHeader('Content-Length', exported.buffer.length);
  res.status(200).send(exported.buffer);
});

module.exports = {
  upsertMemory,
  getMemory,
  exportMemoryPdf,
  exportMemoryImage
};
