/**
 * Dimensiones de impresión y cálculo unificado de cuadrículas de diseño
 * compartido por los exportadores PDF (PDFKit) e Imagen HD (Sharp).
 */

const PRINT_SIZES = {
  A4: {
    id: 'A4',
    label: 'A4 (210 × 297 mm)',
    pdfPoints: { width: 595.28, height: 841.89 },
    hdPixels: { width: 1754, height: 2480 },
    uhdPixels: { width: 2480, height: 3508 }
  },
  A5: {
    id: 'A5',
    label: 'A5 (148 × 210 mm)',
    pdfPoints: { width: 419.53, height: 595.28 },
    hdPixels: { width: 1240, height: 1754 },
    uhdPixels: { width: 1748, height: 2480 }
  },
  LETTER: {
    id: 'LETTER',
    label: 'Carta / Letter (8.5 × 11 in)',
    pdfPoints: { width: 612, height: 792 },
    hdPixels: { width: 1800, height: 2329 },
    uhdPixels: { width: 2550, height: 3300 }
  },
  SQUARE_HD: {
    id: 'SQUARE_HD',
    label: 'Cuadrado HD (20 × 20 cm)',
    pdfPoints: { width: 720, height: 720 },
    hdPixels: { width: 2048, height: 2048 },
    uhdPixels: { width: 3000, height: 3000 }
  }
};

function getCanvasSize(printSize, orientation, mode = 'pdf') {
  const spec = PRINT_SIZES[printSize] || PRINT_SIZES.A4;
  let base;
  if (mode === 'pdf') {
    base = spec.pdfPoints;
  } else if (mode === 'uhd') {
    base = spec.uhdPixels;
  } else {
    base = spec.hdPixels;
  }

  if (orientation === 'landscape' && printSize !== 'SQUARE_HD') {
    return { width: base.height, height: base.width };
  }
  return { width: base.width, height: base.height };
}

/**
 * Calcula los rectángulos de cada fotografía según la plantilla y cantidad de espacios.
 * Todas las coordenadas se expresan en las unidades del lienzo (puntos PDF o píxeles HD).
 */
function computeMemoryLayout(canvasWidth, canvasHeight, layoutType, slotCount) {
  const margin = Math.round(Math.min(canvasWidth, canvasHeight) * 0.065);
  const headerHeight = Math.round(canvasHeight * 0.145);
  const footerHeight = Math.round(canvasHeight * 0.16);

  const contentX = margin;
  const contentY = margin + headerHeight;
  const contentW = canvasWidth - margin * 2;
  const contentH = canvasHeight - margin * 2 - headerHeight - footerHeight;
  const gap = Math.round(Math.min(contentW, contentH) * 0.032);

  const slots = [];

  // Tira de cine: columna centrada vertical con proporciones panorámicas
  if (layoutType === 'film_strip') {
    const stripW = Math.min(contentW * 0.72, contentH * 0.75);
    const stripX = (canvasWidth - stripW) / 2;
    const innerPadX = stripW * 0.13;
    const photoW = stripW - innerPadX * 2;
    const totalPadY = gap * (slotCount + 1);
    const photoH = (contentH - totalPadY) / slotCount;

    for (let i = 0; i < slotCount; i += 1) {
      slots.push({
        slotIndex: i + 1,
        x: stripX + innerPadX,
        y: contentY + gap + i * (photoH + gap),
        width: photoW,
        height: photoH,
        rotationDeg: 0
      });
    }

    return {
      margin,
      headerRect: { x: margin, y: margin, width: contentW, height: headerHeight },
      contentRect: { x: contentX, y: contentY, width: contentW, height: contentH },
      footerRect: { x: margin, y: contentY + contentH + gap * 0.4, width: contentW, height: footerHeight },
      filmStripRect: { x: stripX, y: contentY, width: stripW, height: contentH },
      slots
    };
  }

  // Collage asimétrico cuando hay 3 fotos
  if (layoutType === 'collage' && slotCount === 3) {
    const topH = contentH * 0.57;
    const bottomH = contentH - topH - gap;
    const halfW = (contentW - gap) / 2;

    slots.push(
      { slotIndex: 1, x: contentX, y: contentY, width: contentW, height: topH, rotationDeg: 0 },
      { slotIndex: 2, x: contentX, y: contentY + topH + gap, width: halfW, height: bottomH, rotationDeg: 0 },
      { slotIndex: 3, x: contentX + halfW + gap, y: contentY + topH + gap, width: halfW, height: bottomH, rotationDeg: 0 }
    );
  } else if (slotCount === 1) {
    slots.push({
      slotIndex: 1,
      x: contentX,
      y: contentY,
      width: contentW,
      height: contentH,
      rotationDeg: layoutType === 'polaroid' ? -1.2 : 0
    });
  } else if (slotCount === 2) {
    const isHorizontalCanvas = canvasWidth > canvasHeight;
    if (isHorizontalCanvas) {
      const cardW = (contentW - gap) / 2;
      slots.push(
        { slotIndex: 1, x: contentX, y: contentY, width: cardW, height: contentH, rotationDeg: layoutType === 'polaroid' ? -1.8 : 0 },
        { slotIndex: 2, x: contentX + cardW + gap, y: contentY, width: cardW, height: contentH, rotationDeg: layoutType === 'polaroid' ? 1.8 : 0 }
      );
    } else {
      const cardH = (contentH - gap) / 2;
      slots.push(
        { slotIndex: 1, x: contentX, y: contentY, width: contentW, height: cardH, rotationDeg: layoutType === 'polaroid' ? -1.4 : 0 },
        { slotIndex: 2, x: contentX, y: contentY + cardH + gap, width: contentW, height: cardH, rotationDeg: layoutType === 'polaroid' ? 1.4 : 0 }
      );
    }
  } else if (slotCount === 3) {
    const cardW = (contentW - gap) / 2;
    const cardH = (contentH - gap) / 2;
    slots.push(
      { slotIndex: 1, x: contentX, y: contentY, width: cardW, height: cardH, rotationDeg: layoutType === 'polaroid' ? -1.6 : 0 },
      { slotIndex: 2, x: contentX + cardW + gap, y: contentY, width: cardW, height: cardH, rotationDeg: layoutType === 'polaroid' ? 1.6 : 0 },
      { slotIndex: 3, x: contentX + (contentW - cardW) / 2, y: contentY + cardH + gap, width: cardW, height: cardH, rotationDeg: layoutType === 'polaroid' ? -0.8 : 0 }
    );
  } else {
    // 4 espacios: cuadrícula 2x2
    const cardW = (contentW - gap) / 2;
    const cardH = (contentH - gap) / 2;
    const tilts = layoutType === 'polaroid' ? [-1.5, 1.4, 1.2, -1.4] : [0, 0, 0, 0];
    for (let i = 0; i < 4; i += 1) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      slots.push({
        slotIndex: i + 1,
        x: contentX + col * (cardW + gap),
        y: contentY + row * (cardH + gap),
        width: cardW,
        height: cardH,
        rotationDeg: tilts[i]
      });
    }
  }

  return {
    margin,
    headerRect: { x: margin, y: margin, width: contentW, height: headerHeight },
    contentRect: { x: contentX, y: contentY, width: contentW, height: contentH },
    footerRect: { x: margin, y: contentY + contentH + gap * 0.4, width: contentW, height: footerHeight },
    filmStripRect: null,
    slots
  };
}

module.exports = {
  PRINT_SIZES,
  getCanvasSize,
  computeMemoryLayout
};
