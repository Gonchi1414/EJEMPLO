const express = require('express');
const { prisma } = require('../config/database');
const asyncHandler = require('../utils/asyncHandler');
const datesRoutes = require('./dates.routes');
const templatesRoutes = require('./templates.routes');

const router = express.Router();

router.get(
  '/health',
  asyncHandler(async (_req, res) => {
    const [totalDates, totalTemplates] = await Promise.all([
      prisma.dateItem.count(),
      prisma.template.count()
    ]);

    res.status(200).json({
      success: true,
      data: {
        service: 'Bitácora de Amor API',
        database: 'Neon PostgreSQL (Prisma)',
        status: 'ok',
        catalogDates: totalDates,
        freeTemplates: totalTemplates,
        timestamp: new Date().toISOString()
      }
    });
  })
);

router.use('/dates', datesRoutes);
router.use('/templates', templatesRoutes);

module.exports = router;
