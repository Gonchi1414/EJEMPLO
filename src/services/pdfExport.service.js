const PDFDocument = require('pdfkit');
const sharp = require('sharp');
const { getCanvasSize, computeMemoryLayout } = require('../utils/printDimensions');

function formatSpanishDate(isoDate) {
  if (!isoDate) return 'Fecha pendiente por registrar';
  const parsed = new Date(isoDate.length === 10 ? `${isoDate}T12:00:00Z` : isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(parsed);
}

/**
 * Prepara la fotografía con rotación EXIF automática y recorte exacto al rectángulo de destino,
 * devolviendo un buffer JPEG/PNG de alta calidad listo para incrustar en PDFKit.
 */
async function preparePhotoBufferForPdf(filePath, targetW, targetH) {
  const pixelW = Math.max(200, Math.round(targetW * 3));
  const pixelH = Math.max(200, Math.round(targetH * 3));
  return sharp(filePath)
    .rotate()
    .resize(pixelW, pixelH, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 92 })
    .toBuffer();
}

/**
 * Genera un PDF listo para imprimir combinando plantilla, paleta, fotos y textos.
 */
async function generateMemoryPdf(exportContext) {
  const { memory, date, template, printSize, orientation, slotsWithFiles } = exportContext;
  const colors = memory.paletteColors;
  const { width, height } = getCanvasSize(printSize, orientation, 'pdf');
  const layout = computeMemoryLayout(width, height, template.layoutType, date.requiredPhotos);

  // Preparar imágenes recortadas en paralelo antes de dibujar el PDF
  const preparedImages = await Promise.all(
    layout.slots.map(async (slotBox) => {
      const slotData = slotsWithFiles.find((s) => s.slotIndex === slotBox.slotIndex);
      if (!slotData || !slotData.filePath) {
        return { slotBox, slotData, buffer: null };
      }

      const inset = template.layoutType === 'polaroid' ? 10 : 0;
      const bottomExtra = template.layoutType === 'polaroid' ? 24 : 0;
      const imgW = Math.max(40, slotBox.width - inset * 2);
      const imgH = Math.max(40, slotBox.height - inset - bottomExtra);
      const buffer = await preparePhotoBufferForPdf(slotData.filePath, imgW, imgH);
      return { slotBox, slotData, buffer, inset, bottomExtra, imgW, imgH };
    })
  );

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: [width, height],
      margin: 0,
      info: {
        Title: `Bitácora de Amor - Cita #${date.number}: ${memory.customTitle}`,
        Author: 'Bitácora de Amor',
        Subject: `Recuerdo personalizado (${template.name})`
      }
    });

    const chunks = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // 1. Fondo completo
    doc.rect(0, 0, width, height).fill(colors.background);

    // 2. Decoraciones según plantilla
    if (template.layoutType === 'classic_frame') {
      doc
        .lineWidth(2.5)
        .strokeColor(colors.primary)
        .rect(layout.margin * 0.45, layout.margin * 0.45, width - layout.margin * 0.9, height - layout.margin * 0.9)
        .stroke();

      doc
        .lineWidth(0.8)
        .strokeColor(colors.secondary)
        .rect(layout.margin * 0.62, layout.margin * 0.62, width - layout.margin * 1.24, height - layout.margin * 1.24)
        .stroke();
    } else if (template.layoutType === 'editorial') {
      doc
        .lineWidth(1)
        .strokeColor(colors.secondary)
        .moveTo(layout.margin, layout.headerRect.y + layout.headerRect.height - 8)
        .lineTo(width - layout.margin, layout.headerRect.y + layout.headerRect.height - 8)
        .stroke();
    } else if (template.layoutType === 'film_strip' && layout.filmStripRect) {
      const fsr = layout.filmStripRect;
      doc.roundedRect(fsr.x, fsr.y, fsr.width, fsr.height, 6).fill('#15171E');

      // Perforaciones laterales estilo película 35mm
      const holeW = fsr.width * 0.048;
      const holeH = holeW * 1.35;
      const step = holeH * 1.9;
      for (let y = fsr.y + 12; y + holeH < fsr.y + fsr.height - 8; y += step) {
        doc.roundedRect(fsr.x + fsr.width * 0.04, y, holeW, holeH, 2).fill(colors.background);
        doc.roundedRect(fsr.x + fsr.width - fsr.width * 0.04 - holeW, y, holeW, holeH, 2).fill(colors.background);
      }
    }

    // 3. Encabezado (Insignia de número de cita, título y fecha)
    const { headerRect } = layout;
    let cursorY = headerRect.y + 4;

    if (memory.showDateNumber) {
      doc
        .fillColor(colors.primary)
        .font('Helvetica-Bold')
        .fontSize(10)
        .text(`CITA #${String(date.number).padStart(2, '0')} · BITÁCORA DE AMOR`, headerRect.x, cursorY, {
          width: headerRect.width,
          align: 'center'
        });
      cursorY += 16;
    }

    doc
      .fillColor(colors.text)
      .font('Times-Bold')
      .fontSize(22)
      .text(memory.customTitle, headerRect.x, cursorY, {
        width: headerRect.width,
        align: 'center',
        ellipsis: true
      });
    cursorY += 30;

    if (memory.showDate) {
      doc
        .fillColor(colors.accent)
        .font('Helvetica')
        .fontSize(10.5)
        .text(formatSpanishDate(date.completedAt), headerRect.x, cursorY, {
          width: headerRect.width,
          align: 'center'
        });
    }

    // 4. Fotografías por espacio
    for (const item of preparedImages) {
      const { slotBox, slotData, buffer } = item;
      const cx = slotBox.x + slotBox.width / 2;
      const cy = slotBox.y + slotBox.height / 2;

      doc.save();
      if (slotBox.rotationDeg) {
        doc.rotate(slotBox.rotationDeg, { origin: [cx, cy] });
      }

      if (template.layoutType === 'polaroid') {
        // Sombra suave + marco Polaroid
        doc.roundedRect(slotBox.x + 3, slotBox.y + 4, slotBox.width, slotBox.height, 4).fillOpacity(0.12).fill('#000000');
        doc.fillOpacity(1);
        doc.roundedRect(slotBox.x, slotBox.y, slotBox.width, slotBox.height, 4).fill(colors.frame);
        doc
          .lineWidth(0.7)
          .strokeColor(colors.secondary)
          .roundedRect(slotBox.x, slotBox.y, slotBox.width, slotBox.height, 4)
          .stroke();

        if (buffer) {
          doc.image(buffer, slotBox.x + item.inset, slotBox.y + item.inset, {
            width: item.imgW,
            height: item.imgH
          });
        } else {
          doc
            .rect(slotBox.x + 10, slotBox.y + 10, slotBox.width - 20, slotBox.height - 34)
            .fill(colors.secondary);
        }

        doc
          .fillColor(colors.text)
          .font('Times-Italic')
          .fontSize(9)
          .text(slotData?.title || `Espacio ${slotBox.slotIndex}`, slotBox.x + 10, slotBox.y + slotBox.height - 19, {
            width: slotBox.width - 20,
            align: 'center',
            ellipsis: true
          });
      } else {
        const radius = template.layoutType === 'collage' ? 10 : 2;
        if (buffer) {
          doc.save();
          doc.roundedRect(slotBox.x, slotBox.y, slotBox.width, slotBox.height, radius).clip();
          doc.image(buffer, slotBox.x, slotBox.y, {
            width: slotBox.width,
            height: slotBox.height
          });
          doc.restore();

          if (template.layoutType === 'classic_frame' || template.layoutType === 'scrapbook') {
            doc
              .lineWidth(2)
              .strokeColor(colors.frame)
              .roundedRect(slotBox.x, slotBox.y, slotBox.width, slotBox.height, radius)
              .stroke();
          }
        } else {
          doc
            .lineWidth(1)
            .dash(4, { space: 4 })
            .strokeColor(colors.secondary)
            .roundedRect(slotBox.x, slotBox.y, slotBox.width, slotBox.height, radius)
            .stroke()
            .undash();
          doc
            .fillColor(colors.accent)
            .font('Helvetica')
            .fontSize(9)
            .text(`Espacio ${slotBox.slotIndex} sin foto`, slotBox.x, cy - 5, {
              width: slotBox.width,
              align: 'center'
            });
        }

        // Cintas decorativas en esquinas para Scrapbook
        if (template.layoutType === 'scrapbook') {
          doc.save();
          doc.fillOpacity(0.75).fillColor(colors.secondary);
          doc.rect(slotBox.x - 6, slotBox.y - 4, 28, 10).fill();
          doc.rect(slotBox.x + slotBox.width - 22, slotBox.y + slotBox.height - 6, 28, 10).fill();
          doc.restore();
        }
      }

      doc.restore();
    }

    // 5. Pie de página con dedicatoria personalizada
    const { footerRect } = layout;
    if (memory.customMessage) {
      doc
        .fillColor(colors.text)
        .font('Times-Italic')
        .fontSize(12)
        .text(`“${memory.customMessage}”`, footerRect.x + 12, footerRect.y + 8, {
          width: footerRect.width - 24,
          align: 'center'
        });
    }

    doc
      .fillColor(colors.accent)
      .font('Helvetica')
      .fontSize(8.5)
      .text(
        `Plantilla: ${template.name} · Formato ${printSize} · El reto de las 100 citas`,
        footerRect.x,
        height - layout.margin * 0.88,
        {
          width: footerRect.width,
          align: 'center'
        }
      );

    doc.end();
  });
}

module.exports = {
  generateMemoryPdf
};
