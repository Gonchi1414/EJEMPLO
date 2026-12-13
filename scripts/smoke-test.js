const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const sharp = require('sharp');

// Cargar variables de entorno (.env con DATABASE_URL de Neon) antes de importar la app
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const testUploadsDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bitacora-smoke-uploads-'));
process.env.NODE_ENV = 'test';
process.env.PORT = '0';
process.env.UPLOADS_DIR = testUploadsDir;

const { prisma, connectDb, disconnectDb } = require('../src/config/database');
const { ensureSeeded } = require('../src/database/seeds/seed');
const app = require('../src/app');

async function runTests() {
  await connectDb();
  await ensureSeeded();

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/api`;

  // Guardar estado previo de cita #1 para restaurar al finalizar
  const prevDate1 = await prisma.dateItem.findUnique({ where: { id: 1 } });

  try {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.data.catalogDates, 100);
    assert.equal(healthJson.data.freeTemplates, 6);

    // 2. Listado completo y progreso inicial
    const listAllRes = await fetch(`${baseUrl}/dates`);
    assert.equal(listAllRes.status, 200);
    const listAll = await listAllRes.json();
    assert.equal(listAll.data.count, 100);
    assert.equal(listAll.data.progress.total, 100);

    // 3. Detalle de cita #1 con espacios y guías
    const detailRes = await fetch(`${baseUrl}/dates/1`);
    assert.equal(detailRes.status, 200);
    const detailJson = await detailRes.json();
    assert.equal(detailJson.data.requiredPhotos, 2);
    assert.equal(detailJson.data.slots.length, 2);
    assert.ok(detailJson.data.slots[0].poseGuide);
    assert.ok(detailJson.data.slots[0].framingGuide);
    assert.ok(detailJson.data.slots[0].compositionTip);

    // 4. Validación de fecha inválida en completion
    const badDateRes = await fetch(`${baseUrl}/dates/1/completion`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completedAt: '2026-02-30' })
    });
    assert.equal(badDateRes.status, 400);

    // 5. Registrar fecha de realización -> completa automáticamente
    const completeRes = await fetch(`${baseUrl}/dates/1/completion`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completedAt: '2026-12-13' })
    });
    assert.equal(completeRes.status, 200);
    const completeJson = await completeRes.json();
    assert.equal(completeJson.data.date.isCompleted, true);
    assert.ok(completeJson.data.progress.completed >= 1);

    // 6. Filtros all / completed / pending
    const completedList = await (await fetch(`${baseUrl}/dates?status=completed`)).json();
    const pendingList = await (await fetch(`${baseUrl}/dates?status=pending`)).json();
    assert.equal(completedList.data.count + pendingList.data.count, 100);
    assert.ok(completedList.data.dates.some((d) => d.id === 1));

    // 7. Subida de fotos reales JPG y PNG + reemplazo
    const jpegBuf = await sharp({
      create: { width: 800, height: 600, channels: 3, background: { r: 220, g: 120, b: 140 } }
    })
      .jpeg()
      .toBuffer();

    const pngBuf = await sharp({
      create: { width: 800, height: 600, channels: 4, background: { r: 100, g: 160, b: 200, alpha: 1 } }
    })
      .png()
      .toBuffer();

    const form1 = new FormData();
    form1.append('photo', new Blob([jpegBuf], { type: 'image/jpeg' }), 'picnic-1.jpg');
    const up1 = await fetch(`${baseUrl}/dates/1/photos/1`, { method: 'PUT', body: form1 });
    assert.equal(up1.status, 201);
    const up1Json = await up1.json();
    assert.equal(up1Json.data.mimeType, 'image/jpeg');

    const form2 = new FormData();
    form2.append('photo', new Blob([pngBuf], { type: 'image/png' }), 'picnic-2.png');
    const up2 = await fetch(`${baseUrl}/dates/1/photos/2`, { method: 'PUT', body: form2 });
    assert.equal(up2.status, 201);

    // Reemplazar espacio 1 con PNG -> 200 y limpia archivo anterior
    const formReplace = new FormData();
    formReplace.append('photo', new Blob([pngBuf], { type: 'image/png' }), 'picnic-1-v2.png');
    const rep1 = await fetch(`${baseUrl}/dates/1/photos/1`, { method: 'PUT', body: formReplace });
    assert.equal(rep1.status, 200);
    assert.equal(fs.existsSync(path.join(testUploadsDir, up1Json.data.filename)), false);

    // 8. Rechazo estricto de video MP4 real y video MP4 camuflado como .jpg
    const fakeMp4Header = Buffer.from([
      0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x6d, 0x70, 0x34, 0x32, 0x00, 0x00, 0x00, 0x00
    ]);

    const formVideo = new FormData();
    formVideo.append('photo', new Blob([fakeMp4Header], { type: 'video/mp4' }), 'clip.mp4');
    const rejVideo = await fetch(`${baseUrl}/dates/1/photos/1`, { method: 'PUT', body: formVideo });
    assert.equal(rejVideo.status, 415);
    const rejVideoJson = await rejVideo.json();
    assert.equal(rejVideoJson.error.code, 'VIDEO_NOT_ALLOWED');

    const formSpoofed = new FormData();
    formSpoofed.append('photo', new Blob([fakeMp4Header], { type: 'image/jpeg' }), 'disfrazado.jpg');
    const rejSpoofed = await fetch(`${baseUrl}/dates/1/photos/1`, { method: 'PUT', body: formSpoofed });
    assert.equal(rejSpoofed.status, 415);
    const rejSpoofedJson = await rejSpoofed.json();
    assert.equal(rejSpoofedJson.error.code, 'VIDEO_NOT_ALLOWED');

    // Rechazo de WebP
    const formWebp = new FormData();
    formWebp.append('photo', new Blob([Buffer.from('RIFF1234WEBP')], { type: 'image/webp' }), 'foto.webp');
    const rejWebp = await fetch(`${baseUrl}/dates/1/photos/1`, { method: 'PUT', body: formWebp });
    assert.equal(rejWebp.status, 415);

    // Rechazo de slot fuera de rango
    const formSlotOor = new FormData();
    formSlotOor.append('photo', new Blob([jpegBuf], { type: 'image/jpeg' }), 'extra.jpg');
    const rejSlot = await fetch(`${baseUrl}/dates/1/photos/3`, { method: 'PUT', body: formSlotOor });
    assert.equal(rejSlot.status, 400);

    // 9. Plantillas gratuitas filtrables por cantidad de fotos
    const tplRes = await fetch(`${baseUrl}/templates?photoCount=2`);
    assert.equal(tplRes.status, 200);
    const tplJson = await tplRes.json();
    assert.ok(tplJson.data.count >= 4);
    assert.ok(tplJson.data.templates.every((t) => t.isFree === true && t.supportedCounts.includes(2)));

    // 10. Guardar recuerdo personalizado y validar incompatibilidad de plantilla
    const badMemRes = await fetch(`${baseUrl}/dates/2/memory`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId: 'editorial-minimal' })
    });
    assert.equal(badMemRes.status, 400);

    const memRes = await fetch(`${baseUrl}/dates/1/memory`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        templateId: 'polaroid-classic',
        customTitle: 'Nuestro Primer Atardecer',
        customMessage: 'Cada minuto contigo convierte lo cotidiano en magia.',
        paletteId: 'rose-blush',
        printSize: 'A4',
        orientation: 'portrait'
      })
    });
    assert.equal(memRes.status, 200);

    // 11. Exportar PDF listo para imprimir
    const pdfRes = await fetch(`${baseUrl}/dates/1/memory/export/pdf`);
    assert.equal(pdfRes.status, 200);
    assert.equal(pdfRes.headers.get('content-type'), 'application/pdf');
    const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
    assert.equal(pdfBuf.subarray(0, 5).toString('ascii'), '%PDF-');
    assert.ok(pdfBuf.length > 5000);

    // 12. Exportar Imagen HD (PNG) y UHD (JPG)
    const hdPngRes = await fetch(`${baseUrl}/dates/1/memory/export/image?format=png&resolution=hd`);
    assert.equal(hdPngRes.status, 200);
    assert.equal(hdPngRes.headers.get('content-type'), 'image/png');
    const hdPngBuf = Buffer.from(await hdPngRes.arrayBuffer());
    const hdMeta = await sharp(hdPngBuf).metadata();
    assert.equal(hdMeta.width, 1754);
    assert.equal(hdMeta.height, 2480);

    const uhdJpgRes = await fetch(`${baseUrl}/dates/1/memory/export/image?format=jpg&resolution=uhd`);
    assert.equal(uhdJpgRes.status, 200);
    assert.equal(uhdJpgRes.headers.get('content-type'), 'image/jpeg');
    const uhdJpgBuf = Buffer.from(await uhdJpgRes.arrayBuffer());
    const uhdMeta = await sharp(uhdJpgBuf).metadata();
    assert.equal(uhdMeta.width, 2480);
    assert.equal(uhdMeta.height, 3508);

    // 13. Eliminar foto de espacio 2
    const delRes = await fetch(`${baseUrl}/dates/1/photos/2`, { method: 'DELETE' });
    assert.equal(delRes.status, 200);

    console.log('TODOS LOS TESTS SMOKE CON PRISMA + NEON POSTGRES PASARON EXITOSAMENTE (13/13).');
  } finally {
    // Limpiar datos de prueba en Neon para dejar la BD limpia
    await prisma.memory.deleteMany({ where: { dateId: 1 } });
    await prisma.photo.deleteMany({ where: { dateId: 1 } });
    await prisma.dateItem.update({
      where: { id: 1 },
      data: { completedAt: prevDate1 ? prevDate1.completedAt : null }
    });
    await new Promise((resolve) => server.close(resolve));
    await disconnectDb();
    fs.rmSync(testUploadsDir, { recursive: true, force: true });
  }
}

runTests().catch(async (err) => {
  console.error('Fallo en smoke test:', err);
  await disconnectDb();
  fs.rmSync(testUploadsDir, { recursive: true, force: true });
  process.exit(1);
});
