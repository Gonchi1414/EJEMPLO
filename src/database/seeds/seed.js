const { prisma, connectDb, disconnectDb } = require('../../config/database');
const DATES_100 = require('./dates100.data');
const FREE_TEMPLATES = require('./templates.data');

/**
 * Ejecuta el seed idempotente del catálogo fijo de 100 citas,
 * sus espacios/guías de pose y el catálogo de plantillas gratuitas en Neon PostgreSQL.
 * Preserva intacto el progreso de la pareja (completed_at, photos, memories).
 */
async function runSeed() {
  if (DATES_100.length !== 100) {
    throw new Error(`El catálogo debe contener exactamente 100 citas. Encontradas: ${DATES_100.length}`);
  }

  for (const item of DATES_100) {
    if (!Array.isArray(item.slots) || item.slots.length !== item.requiredPhotos) {
      throw new Error(
        `La cita #${item.number} declara requiredPhotos=${item.requiredPhotos} pero tiene ${item.slots?.length} slots`
      );
    }
  }

  // Inserción rápida inicial por lotes y actualización idempotente del catálogo
  const existingDatesCount = await prisma.dateItem.count();

  if (existingDatesCount === 0) {
    await prisma.dateItem.createMany({
      data: DATES_100.map((item) => ({
        id: item.number,
        number: item.number,
        title: item.title,
        description: item.description,
        category: item.category,
        requiredPhotos: item.requiredPhotos
      })),
      skipDuplicates: true
    });

    const allSlots = DATES_100.flatMap((item) =>
      item.slots.map((slot) => ({
        dateId: item.number,
        slotIndex: slot.slotIndex,
        title: slot.title,
        poseGuide: slot.poseGuide,
        framingGuide: slot.framingGuide,
        compositionTip: slot.compositionTip
      }))
    );

    await prisma.dateSlot.createMany({
      data: allSlots,
      skipDuplicates: true
    });
  } else {
    // Upsert idempotente por lotes en transacción preservando completedAt, photos y memories
    await prisma.$transaction(
      DATES_100.map((item) =>
        prisma.dateItem.upsert({
          where: { id: item.number },
          create: {
            id: item.number,
            number: item.number,
            title: item.title,
            description: item.description,
            category: item.category,
            requiredPhotos: item.requiredPhotos
          },
          update: {
            number: item.number,
            title: item.title,
            description: item.description,
            category: item.category,
            requiredPhotos: item.requiredPhotos
          }
        })
      )
    );

    const slotOps = DATES_100.flatMap((item) =>
      item.slots.map((slot) =>
        prisma.dateSlot.upsert({
          where: {
            dateId_slotIndex: {
              dateId: item.number,
              slotIndex: slot.slotIndex
            }
          },
          create: {
            dateId: item.number,
            slotIndex: slot.slotIndex,
            title: slot.title,
            poseGuide: slot.poseGuide,
            framingGuide: slot.framingGuide,
            compositionTip: slot.compositionTip
          },
          update: {
            title: slot.title,
            poseGuide: slot.poseGuide,
            framingGuide: slot.framingGuide,
            compositionTip: slot.compositionTip
          }
        })
      )
    );

    await prisma.$transaction(slotOps);
  }

  await prisma.$transaction(
    FREE_TEMPLATES.map((tpl) =>
      prisma.template.upsert({
        where: { id: tpl.id },
        create: {
          id: tpl.id,
          name: tpl.name,
          description: tpl.description,
          layoutType: tpl.layoutType,
          supportedCounts: tpl.supportedCounts,
          minPhotos: tpl.minPhotos,
          maxPhotos: tpl.maxPhotos,
          defaultPalette: tpl.defaultPalette,
          supportedSizes: tpl.supportedSizes,
          previewConfig: tpl.previewConfig,
          isFree: true,
          sortOrder: tpl.sortOrder
        },
        update: {
          name: tpl.name,
          description: tpl.description,
          layoutType: tpl.layoutType,
          supportedCounts: tpl.supportedCounts,
          minPhotos: tpl.minPhotos,
          maxPhotos: tpl.maxPhotos,
          defaultPalette: tpl.defaultPalette,
          supportedSizes: tpl.supportedSizes,
          previewConfig: tpl.previewConfig,
          isFree: true,
          sortOrder: tpl.sortOrder
        }
      })
    )
  );

  const [totalDates, totalSlots, totalTemplates] = await Promise.all([
    prisma.dateItem.count(),
    prisma.dateSlot.count(),
    prisma.template.count()
  ]);

  return { totalDates, totalSlots, totalTemplates };
}

/**
 * Asegura al iniciar el servidor que el catálogo esté poblado en Neon PostgreSQL.
 */
async function ensureSeeded() {
  const [count, tplCount] = await Promise.all([
    prisma.dateItem.count(),
    prisma.template.count()
  ]);

  if (count !== 100 || tplCount === 0) {
    return runSeed();
  }

  return { totalDates: count, totalTemplates: tplCount, skipped: true };
}

if (require.main === module) {
  (async () => {
    try {
      await connectDb();
      const stats = await runSeed();
      console.log('Seed Prisma (Neon PostgreSQL) completado exitosamente:', stats);
    } catch (error) {
      console.error('Error ejecutando seed:', error);
      process.exitCode = 1;
    } finally {
      await disconnectDb();
    }
  })();
}

module.exports = {
  runSeed,
  ensureSeeded
};
