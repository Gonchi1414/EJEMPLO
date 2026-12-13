const express = require('express');
const datesController = require('../controllers/dates.controller');
const photosController = require('../controllers/photos.controller');
const memoriesController = require('../controllers/memories.controller');
const { uploadSinglePhotoMiddleware } = require('../middlewares/uploadPhoto');

const router = express.Router();

// Catálogo de citas y progreso (filtros: ?status=all|pending|completed, ?category=, ?search=)
router.get('/', datesController.listDates);
router.get('/:id', datesController.getDateById);

// Registro / actualización de fecha de realización (marca completada automáticamente)
router.patch('/:id/completion', datesController.updateDateCompletion);
router.put('/:id/completion', datesController.updateDateCompletion);

// Gestión de fotografías por espacio (slotIndex) con validación estricta JPG/PNG
router.put('/:id/photos/:slotIndex', uploadSinglePhotoMiddleware, photosController.uploadOrReplacePhoto);
router.post('/:id/photos/:slotIndex', uploadSinglePhotoMiddleware, photosController.uploadOrReplacePhoto);
router.delete('/:id/photos/:slotIndex', photosController.deletePhoto);

// Recuerdos personalizados y exportación a PDF e Imagen HD
router.put('/:id/memory', memoriesController.upsertMemory);
router.post('/:id/memory', memoriesController.upsertMemory);
router.get('/:id/memory', memoriesController.getMemory);
router.get('/:id/memory/export/pdf', memoriesController.exportMemoryPdf);
router.get('/:id/memory/export/image', memoriesController.exportMemoryImage);

module.exports = router;
