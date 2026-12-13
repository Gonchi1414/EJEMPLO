const sharp = require('sharp');
const { getCanvasSize, computeMemoryLayout } = require('../utils/printDimensions');

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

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
 * Envuelve texto en múltiples líneas aproximadas para renderizado SVG limpio.
 */
function wrapTextLines(text, maxCharsPerLine = 54, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines = [];
  let current = '';

  for (const word of words) {
    if ((current ? `${current} ${word}` : word).length <= maxCharsPerLine) {
      current = current ? `${current} ${word}` : word;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

/**
 * Genera una exportación de imagen en alta resolución (HD o UHD 300 DPI)
 * componiendo gráficos vectoriales SVG + fotografías recortadas con Sharp.
 */
async function generateMemoryImage(exportContext, options = {}) {
  const format = String(options.format || 'png').toLowerCase() === 'jpg' ? 'jpeg' : 'png';
  const resolution = String(options.resolution || 'hd').toLowerCase() === 'uhd' ? 'uhd' : 'hd';

  const { memory, date, template, printSize, orientation, slotsWithFiles } = exportContext;
  const colors = memory.paletteColors;
  const { width, height } = getCanvasSize(printSize, orientation, resolution);
  const scale = width / getCanvasSize(printSize, orientation, 'pdf').width;
  const layout = computeMemoryLayout(width, height, template.layoutType, date.requiredPhotos);

  const composites = [];
  const svgOverlayParts = [];

  // Fondo base + decoraciones de plantilla
  let decorSvg = `<rect width="${width}" height="${height}" fill="${escapeXml(colors.background)}" />`;

  if (template.layoutType === 'classic_frame') {
    const m1 = Math.round(layout.margin * 0.45);
    const m2 = Math.round(layout.margin * 0.62);
    decorSvg += `
      <rect x="${m1}" y="${m1}" width="${width - m1 * 2}" height="${height - m1 * 2}"
            fill="none" stroke="${escapeXml(colors.primary)}" stroke-width="${Math.round(3 * scale)}" />
      <rect x="${m2}" y="${m2}" width="${width - m2 * 2}" height="${height - m2 * 2}"
            fill="none" stroke="${escapeXml(colors.secondary)}" stroke-width="${Math.round(1.2 * scale)}" />
    `;
  } else if (template.layoutType === 'editorial') {
    const lineY = Math.round(layout.headerRect.y + layout.headerRect.height - 8 * scale);
    decorSvg += `
      <line x1="${layout.margin}" y1="${lineY}" x2="${width - layout.margin}" y2="${lineY}"
            stroke="${escapeXml(colors.secondary)}" stroke-width="${Math.max(2, Math.round(scale))}" />
    `;
  } else if (template.layoutType === 'film_strip' && layout.filmStripRect) {
    const fsr = layout.filmStripRect;
    decorSvg += `<rect x="${fsr.x}" y="${fsr.y}" width="${fsr.width}" height="${fsr.height}" rx="${Math.round(10 * scale)}" fill="#15171E" />`;
    const holeW = Math.round(fsr.width * 0.048);
    const holeH = Math.round(holeW * 1.35);
    const step = Math.round(holeH * 1.9);
    for (let y = fsr.y + 12 * scale; y + holeH < fsr.y + fsr.height - 8 * scale; y += step) {
      decorSvg += `
        <rect x="${Math.round(fsr.x + fsr.width * 0.04)}" y="${Math.round(y)}" width="${holeW}" height="${holeH}" rx="4" fill="${escapeXml(colors.background)}" />
        <rect x="${Math.round(fsr.x + fsr.width - fsr.width * 0.04 - holeW)}" y="${Math.round(y)}" width="${holeW}" height="${holeH}" rx="4" fill="${escapeXml(colors.background)}" />
      `;
    }
  }

  // Encabezado vectorial
  const { headerRect, footerRect } = layout;
  const centerX = Math.round(width / 2);
  let textY = Math.round(headerRect.y + 22 * scale);

  if (memory.showDateNumber) {
    decorSvg += `
      <text x="${centerX}" y="${textY}" text-anchor="middle"
            font-family="Arial, Helvetica, sans-serif" font-weight="700"
            font-size="${Math.round(11 * scale)}" letter-spacing="${Math.round(2 * scale)}"
            fill="${escapeXml(colors.primary)}">
        CITA #${String(date.number).padStart(2, '0')} · BITÁCORA DE AMOR
      </text>
    `;
    textY += Math.round(28 * scale);
  }

  decorSvg += `
    <text x="${centerX}" y="${textY}" text-anchor="middle"
          font-family="Georgia, 'Times New Roman', serif" font-weight="700"
          font-size="${Math.round(23 * scale)}" fill="${escapeXml(colors.text)}">
      ${escapeXml(memory.customTitle)}
    </text>
  `;
  textY += Math.round(22 * scale);

  if (memory.showDate) {
    decorSvg += `
      <text x="${centerX}" y="${textY}" text-anchor="middle"
            font-family="Arial, Helvetica, sans-serif"
            font-size="${Math.round(11 * scale)}" fill="${escapeXml(colors.accent)}">
        ${escapeXml(formatSpanishDate(date.completedAt))}
      </text>
    `;
  }

  const baseBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${decorSvg}</svg>`;
  composites.push({ input: Buffer.from(baseBgSvg), top: 0, left: 0 });

  // Procesar cada espacio fotográfico
  for (const slotBox of layout.slots) {
    const slotData = slotsWithFiles.find((s) => s.slotIndex === slotBox.slotIndex);
    const sx = Math.round(slotBox.x);
    const sy = Math.round(slotBox.y);
    const sw = Math.round(slotBox.width);
    const sh = Math.round(slotBox.height);

    const isPolaroid = template.layoutType === 'polaroid';
    const inset = isPolaroid ? Math.round(12 * scale) : 0;
    const bottomExtra = isPolaroid ? Math.round(28 * scale) : 0;
    const imgW = Math.max(50, sw - inset * 2);
    const imgH = Math.max(50, sh - inset - bottomExtra);

    if (isPolaroid) {
      svgOverlayParts.push(`
        <rect x="${sx + Math.round(4 * scale)}" y="${sy + Math.round(5 * scale)}" width="${sw}" height="${sh}" rx="${Math.round(6 * scale)}" fill="#000000" fill-opacity="0.12" />
        <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${Math.round(6 * scale)}" fill="${escapeXml(colors.frame)}" stroke="${escapeXml(colors.secondary)}" stroke-width="${Math.max(1, Math.round(scale))}" />
        <text x="${Math.round(sx + sw / 2)}" y="${Math.round(sy + sh - 10 * scale)}" text-anchor="middle"
              font-family="Georgia, serif" font-style="italic" font-size="${Math.round(9.5 * scale)}" fill="${escapeXml(colors.text)}">
          ${escapeXml(slotData?.title || `Espacio ${slotBox.slotIndex}`)}
        </text>
      `);
    }

    if (slotData && slotData.filePath) {
      const radius = template.layoutType === 'collage' ? Math.round(12 * scale) : 0;
      let photoImg = sharp(slotData.filePath)
        .rotate()
        .resize(imgW, imgH, { fit: 'cover', position: 'centre' });

      if (radius > 0) {
        const maskSvg = Buffer.from(
          `<svg width="${imgW}" height="${imgH}"><rect x="0" y="0" width="${imgW}" height="${imgH}" rx="${radius}" ry="${radius}" fill="#fff"/></svg>`
        );
        photoImg = photoImg.ensureAlpha().composite([{ input: maskSvg, blend: 'dest-in' }]);
      }

      const photoBuffer = await photoImg.png().toBuffer();

      composites.push({
        input: photoBuffer,
        left: sx + inset,
        top: sy + inset
      });

      if (template.layoutType === 'classic_frame' || template.layoutType === 'scrapbook') {
        svgOverlayParts.push(`
          <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="none"
                stroke="${escapeXml(colors.frame)}" stroke-width="${Math.round(3 * scale)}" />
        `);
      }

      if (template.layoutType === 'scrapbook') {
        const tapeW = Math.round(34 * scale);
        const tapeH = Math.round(11 * scale);
        svgOverlayParts.push(`
          <rect x="${sx - Math.round(6 * scale)}" y="${sy - Math.round(5 * scale)}" width="${tapeW}" height="${tapeH}" fill="${escapeXml(colors.secondary)}" fill-opacity="0.8" />
          <rect x="${sx + sw - tapeW + Math.round(6 * scale)}" y="${sy + sh - tapeH + Math.round(5 * scale)}" width="${tapeW}" height="${tapeH}" fill="${escapeXml(colors.secondary)}" fill-opacity="0.8" />
        `);
      }
    } else {
      svgOverlayParts.push(`
        <rect x="${sx + inset}" y="${sy + inset}" width="${imgW}" height="${imgH}"
              fill="${escapeXml(colors.secondary)}" fill-opacity="0.25"
              stroke="${escapeXml(colors.accent)}" stroke-width="${Math.max(2, Math.round(scale))}" stroke-dasharray="10,8" />
        <text x="${Math.round(sx + sw / 2)}" y="${Math.round(sy + sh / 2)}" text-anchor="middle"
              font-family="Arial, sans-serif" font-size="${Math.round(11 * scale)}" fill="${escapeXml(colors.accent)}">
          Espacio ${slotBox.slotIndex} sin fotografía
        </text>
      `);
    }
  }

  // Footer con dedicatoria
  const footerLines = wrapTextLines(memory.customMessage ? `“${memory.customMessage}”` : '', 56, 3);
  let footerY = Math.round(footerRect.y + 24 * scale);
  for (const line of footerLines) {
    svgOverlayParts.push(`
      <text x="${centerX}" y="${footerY}" text-anchor="middle"
            font-family="Georgia, 'Times New Roman', serif" font-style="italic"
            font-size="${Math.round(13 * scale)}" fill="${escapeXml(colors.text)}">
        ${escapeXml(line)}
      </text>
    `);
    footerY += Math.round(18 * scale);
  }

  svgOverlayParts.push(`
    <text x="${centerX}" y="${Math.round(height - layout.margin * 0.45)}" text-anchor="middle"
          font-family="Arial, sans-serif" font-size="${Math.round(9 * scale)}" fill="${escapeXml(colors.accent)}">
      Plantilla: ${escapeXml(template.name)} · Formato ${escapeXml(printSize)} (${width}×${height}px) · El reto de las 100 citas
    </text>
  `);

  // Nota: para Polaroid, las tarjetas deben quedar detrás de las fotos y los bordes/textos encima.
  // Insertamos los overlays vectoriales con cuidado: tarjetas Polaroid antes de las fotos, detalles finales al final.
  const finalComposites = [];
  finalComposites.push(composites[0]); // fondo + encabezado
  if (template.layoutType === 'polaroid') {
    const preCardsSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${svgOverlayParts.join('')}</svg>`;
    finalComposites.push({ input: Buffer.from(preCardsSvg), top: 0, left: 0 });
    finalComposites.push(...composites.slice(1));
  } else {
    finalComposites.push(...composites.slice(1));
    const topDecorSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${svgOverlayParts.join('')}</svg>`;
    finalComposites.push({ input: Buffer.from(topDecorSvg), top: 0, left: 0 });
  }

  let pipeline = sharp({
    create: {
      width,
      height,
      channels: 4,
      background: colors.background
    }
  }).composite(finalComposites);

  if (format === 'jpeg') {
    const buffer = await pipeline.jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toBuffer();
    return { buffer, mimeType: 'image/jpeg', extension: 'jpg', width, height };
  }

  const buffer = await pipeline.png({ compressionLevel: 6 }).toBuffer();
  return { buffer, mimeType: 'image/png', extension: 'png', width, height };
}

module.exports = {
  generateMemoryImage
};
