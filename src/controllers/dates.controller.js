const asyncHandler = require('../utils/asyncHandler');
const datesService = require('../services/dates.service');
const AppError = require('../utils/AppError');

const listDates = asyncHandler(async (req, res) => {
  const { status = 'all', category, search } = req.query;
  const result = await datesService.listDates({ status, category, search });

  res.status(200).json({
    success: true,
    data: result
  });
});

const getDateById = asyncHandler(async (req, res) => {
  const date = await datesService.getDateById(req.params.id);

  res.status(200).json({
    success: true,
    data: date
  });
});

const updateDateCompletion = asyncHandler(async (req, res) => {
  if (!req.body || !Object.prototype.hasOwnProperty.call(req.body, 'completedAt')) {
    throw new AppError(
      'Debes enviar el campo "completedAt" en el cuerpo JSON (fecha ISO o null para desmarcar).',
      400,
      'COMPLETED_AT_REQUIRED'
    );
  }

  const result = await datesService.updateDateCompletion(req.params.id, req.body.completedAt);

  res.status(200).json({
    success: true,
    message: result.date.isCompleted
      ? `Cita #${result.date.number} marcada como completada.`
      : `Cita #${result.date.number} marcada nuevamente como pendiente.`,
    data: result
  });
});

module.exports = {
  listDates,
  getDateById,
  updateDateCompletion
};
