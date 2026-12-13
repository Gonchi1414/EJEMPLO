const asyncHandler = require('../utils/asyncHandler');
const templatesService = require('../services/templates.service');
const { PRESET_PALETTES } = require('../utils/palettes');

const listTemplates = asyncHandler(async (req, res) => {
  const { photoCount, layoutType } = req.query;
  const result = await templatesService.listTemplates({ photoCount, layoutType });

  res.status(200).json({
    success: true,
    data: result
  });
});

const getTemplateById = asyncHandler(async (req, res) => {
  const template = await templatesService.getTemplateById(req.params.id);

  res.status(200).json({
    success: true,
    data: template
  });
});

const listPalettes = asyncHandler(async (_req, res) => {
  const palettes = Object.values(PRESET_PALETTES);

  res.status(200).json({
    success: true,
    data: {
      count: palettes.length,
      palettes
    }
  });
});

module.exports = {
  listTemplates,
  getTemplateById,
  listPalettes
};
