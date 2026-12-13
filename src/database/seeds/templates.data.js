const { PRESET_PALETTES } = require('../../utils/palettes');

/**
 * Catálogo de plantillas 100% gratuitas para "Bitácora de Amor".
 * No existen bloqueos, planes de pago ni restricciones premium.
 */
const FREE_TEMPLATES = [
  {
    id: 'classic-frame',
    name: 'Marco Clásico',
    description: 'Diseño atemporal con borde doble elegante, encabezado numerado y espacio para dedicatoria.',
    layoutType: 'classic_frame',
    supportedCounts: [1, 2, 3, 4],
    minPhotos: 1,
    maxPhotos: 4,
    defaultPalette: PRESET_PALETTES['rose-blush'],
    supportedSizes: ['A4', 'A5', 'LETTER', 'SQUARE_HD'],
    previewConfig: {
      borderStyle: 'double',
      cornerRadius: 0,
      hasHeaderBadge: true,
      typography: 'serif'
    },
    isFree: true,
    sortOrder: 1
  },
  {
    id: 'polaroid-classic',
    name: 'Polaroid',
    description: 'Tarjetas instantáneas con margen inferior ancho, ligera inclinación artesanal y sello de fecha.',
    layoutType: 'polaroid',
    supportedCounts: [1, 2, 3, 4],
    minPhotos: 1,
    maxPhotos: 4,
    defaultPalette: PRESET_PALETTES['vintage-sepia'],
    supportedSizes: ['A4', 'A5', 'LETTER', 'SQUARE_HD'],
    previewConfig: {
      borderStyle: 'polaroid-shadow',
      cornerRadius: 4,
      tiltedCards: true,
      typography: 'handwritten'
    },
    isFree: true,
    sortOrder: 2
  },
  {
    id: 'collage-modern',
    name: 'Collage',
    description: 'Composición equilibrada con fotografía protagonista y recuadros secundarios de detalle.',
    layoutType: 'collage',
    supportedCounts: [2, 3, 4],
    minPhotos: 2,
    maxPhotos: 4,
    defaultPalette: PRESET_PALETTES['terracotta-warm'],
    supportedSizes: ['A4', 'A5', 'LETTER', 'SQUARE_HD'],
    previewConfig: {
      borderStyle: 'clean-gap',
      cornerRadius: 12,
      featuredPrimarySlot: true,
      typography: 'sans-serif'
    },
    isFree: true,
    sortOrder: 3
  },
  {
    id: 'film-strip',
    name: 'Tira de Cine',
    description: 'Banda cinematográfica vertical con perforaciones laterales estilo 35mm y tipografía retro.',
    layoutType: 'film_strip',
    supportedCounts: [2, 3, 4],
    minPhotos: 2,
    maxPhotos: 4,
    defaultPalette: PRESET_PALETTES['midnight-gold'],
    supportedSizes: ['A4', 'A5', 'LETTER'],
    previewConfig: {
      borderStyle: 'sprocket-holes',
      cornerRadius: 2,
      filmBorderColor: '#111217',
      typography: 'monospace'
    },
    isFree: true,
    sortOrder: 4
  },
  {
    id: 'editorial-minimal',
    name: 'Editorial Minimalista',
    description: 'Estilo revista romántica con amplios márgenes blancos, tipografía limpia y acento sutil.',
    layoutType: 'editorial',
    supportedCounts: [1, 2],
    minPhotos: 1,
    maxPhotos: 2,
    defaultPalette: PRESET_PALETTES['sage-cream'],
    supportedSizes: ['A4', 'A5', 'LETTER', 'SQUARE_HD'],
    previewConfig: {
      borderStyle: 'minimal-hairline',
      cornerRadius: 0,
      wideMargins: true,
      typography: 'serif'
    },
    isFree: true,
    sortOrder: 5
  },
  {
    id: 'scrapbook-notes',
    name: 'Álbum Scrapbook',
    description: 'Estilo diario artesanal con cintas decorativas en esquinas, tarjetas y dedicatoria destacada.',
    layoutType: 'scrapbook',
    supportedCounts: [1, 2, 3, 4],
    minPhotos: 1,
    maxPhotos: 4,
    defaultPalette: PRESET_PALETTES['lavender-mist'],
    supportedSizes: ['A4', 'A5', 'LETTER', 'SQUARE_HD'],
    previewConfig: {
      borderStyle: 'washi-tape',
      cornerRadius: 6,
      decorativeTape: true,
      typography: 'serif'
    },
    isFree: true,
    sortOrder: 6
  }
];

module.exports = FREE_TEMPLATES;
