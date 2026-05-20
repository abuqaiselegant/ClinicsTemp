export const PALETTES = {
  primary: {
    sky:    { d: '#4A90C2', l: '#B8D4E8', dk: '#2C6A94' },
    teal:   { d: '#3F9DA0', l: '#B5DEDF', dk: '#266F71' },
    indigo: { d: '#5C6FCF', l: '#C7CEEB', dk: '#3D4B9C' },
    forest: { d: '#5A8F6E', l: '#C4DCCC', dk: '#3A6B4D' },
  },
  accent: {
    orange:     { d: '#F5915A', dk: '#D97540' },
    coral:      { d: '#E76F6F', dk: '#C24F4F' },
    amber:      { d: '#E2A23B', dk: '#C28524' },
    rose:       { d: '#E07A9D', dk: '#C25A7E' },
    clinicblue: { d: '#1E73C9', dk: '#155A9F' },
  },
  bg: {
    beige: '#FAF6EF',
    cream: '#F8F4EA',
    paper: '#FBFBF8',
    mint:  '#F1F6F2',
    white: '#FFFFFF',
  },
};

export const STYLE_PRESETS = {
  family: { primaryPalette: 'sky',    accentPalette: 'orange',    background: 'beige' },
  clinic: { primaryPalette: 'sky',    accentPalette: 'clinicblue', background: 'white' },
};

export const TWEAK_DEFAULTS = {
  stylePreset:      'family',
  accentPalette:    'orange',
  primaryPalette:   'sky',
  background:       'beige',
  headerStyle:      'blur',
  ctaShape:         'rounded',
  showEmergencyStrip: true,
  showWhatsAppFloat:  true,
  heroLayout:       'split',
};
