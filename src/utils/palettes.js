/**
 * Paletas románticas predefinidas para recuerdos de Bitácora de Amor.
 * El cliente puede seleccionar una paleta por ID y/o sobrescribir colores hex individuales.
 */

const PRESET_PALETTES = {
  'rose-blush': {
    id: 'rose-blush',
    name: 'Rosa Rubor',
    background: '#FFF8F6',
    frame: '#FFFFFF',
    primary: '#B85468',
    secondary: '#E8B4BC',
    text: '#2F2225',
    accent: '#D48C98'
  },
  'sage-cream': {
    id: 'sage-cream',
    name: 'Salvia y Crema',
    background: '#F6F7F2',
    frame: '#FFFFFF',
    primary: '#4E6B58',
    secondary: '#C7D3C5',
    text: '#232B24',
    accent: '#8FA893'
  },
  'midnight-gold': {
    id: 'midnight-gold',
    name: 'Medianoche Dorado',
    background: '#181B24',
    frame: '#232836',
    primary: '#D9B26F',
    secondary: '#3A4256',
    text: '#F5EFE6',
    accent: '#E8C98B'
  },
  'terracotta-warm': {
    id: 'terracotta-warm',
    name: 'Terracota Cálida',
    background: '#FDF6F0',
    frame: '#FFFFFF',
    primary: '#B55B3D',
    secondary: '#E6C2B3',
    text: '#36231C',
    accent: '#D4856A'
  },
  'vintage-sepia': {
    id: 'vintage-sepia',
    name: 'Sepia Nostálgico',
    background: '#F4EDE2',
    frame: '#FFFDF8',
    primary: '#6D4C3D',
    secondary: '#D8C7B4',
    text: '#2E211B',
    accent: '#9C7A65'
  },
  'lavender-mist': {
    id: 'lavender-mist',
    name: 'Bruma Lavanda',
    background: '#F8F6FC',
    frame: '#FFFFFF',
    primary: '#6A568C',
    secondary: '#D6CCE8',
    text: '#282233',
    accent: '#9A84BD'
  }
};

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{6})$/;

function isValidHexColor(value) {
  return typeof value === 'string' && HEX_COLOR_REGEX.test(value.trim());
}

/**
 * Resuelve la paleta final combinando una paleta predefinida y overrides opcionales.
 */
function resolvePalette(paletteId = 'rose-blush', customColors = {}) {
  const base = PRESET_PALETTES[paletteId] || PRESET_PALETTES['rose-blush'];
  const keys = ['background', 'frame', 'primary', 'secondary', 'text', 'accent'];
  const resolved = {
    background: base.background,
    frame: base.frame,
    primary: base.primary,
    secondary: base.secondary,
    text: base.text,
    accent: base.accent
  };

  if (customColors && typeof customColors === 'object') {
    for (const key of keys) {
      if (customColors[key] !== undefined && customColors[key] !== null) {
        if (!isValidHexColor(customColors[key])) {
          const err = new Error(`El color '${key}' debe ser un código hexadecimal válido (#RRGGBB).`);
          err.statusCode = 400;
          err.code = 'INVALID_COLOR';
          throw err;
        }
        resolved[key] = customColors[key].trim().toUpperCase();
      }
    }
  }

  return {
    paletteId: PRESET_PALETTES[paletteId] ? paletteId : 'rose-blush',
    colors: resolved
  };
}

module.exports = {
  PRESET_PALETTES,
  isValidHexColor,
  resolvePalette
};
