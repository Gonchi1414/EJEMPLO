const asyncHandler = require('../utils/asyncHandler');
const photosService = require('../services/photos.service');

const uploadOrReplacePhoto = asyncHandler(async (req, res) => {
  const result = await photosService.uploadOrReplacePhoto(
    req.params.id,
    req.params.slotIndex,
    req.file
  );

  res.status(result.replaced ? 200 : 201).json({
    success: true,
    message: result.replaced
      ? `Fotografía del espacio ${result.photo.slotIndex} reemplazada correctamente.`
      : `Fotografía subida y vinculada al espacio ${result.photo.slotIndex}.`,
    data: result.photo
  });
});

const deletePhoto = asyncHandler(async (req, res) => {
  const result = await photosService.deletePhoto(req.params.id, req.params.slotIndex);

  res.status(200).json({
    success: true,
    message: `Fotografía del espacio ${result.slotIndex} de la cita #${result.dateId} eliminada.`,
    data: result
  });
});

module.exports = {
  uploadOrReplacePhoto,
  deletePhoto
};
