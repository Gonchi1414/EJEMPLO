const express = require('express');
const templatesController = require('../controllers/templates.controller');

const router = express.Router();

router.get('/', templatesController.listTemplates);
router.get('/palettes', templatesController.listPalettes);
router.get('/:id', templatesController.getTemplateById);

module.exports = router;
