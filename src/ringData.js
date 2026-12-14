// Standard ring size reference data & foundry alloy properties

// Standard US ring size formula: inner diameter (mm) = 11.63 + 0.8128 * US_size
// Accurate to within ~0.02 mm of official GIA / Jewelers of America mandrel standards.
export function usSizeToDiameterMm(usSize) {
  return 11.63 + 0.8128 * usSize;
}

export function diameterMmToUsSize(diameterMm) {
  return (diameterMm - 11.63) / 0.8128;
}

export function diameterMmToCircumferenceMm(diameterMm) {
  return Math.PI * diameterMm;
}

// ISO / European ring size = inner circumference in mm
export function diameterMmToEuSize(diameterMm) {
  return Math.PI * diameterMm;
}

// Official BS 6820 (UK / Australia / Ireland) alphabetical ring sizes:
// Size A = 37.50 mm inner circumference, increasing by exactly 1.25 mm per full letter (0.625 mm per half-size).
const UK_HALF_STEPS = [
  'A', 'A½', 'B', 'B½', 'C', 'C½', 'D', 'D½', 'E', 'E½',
  'F', 'F½', 'G', 'G½', 'H', 'H½', 'I', 'I½', 'J', 'J½',
  'K', 'K½', 'L', 'L½', 'M', 'M½', 'N', 'N½', 'O', 'O½',
  'P', 'P½', 'Q', 'Q½', 'R', 'R½', 'S', 'S½', 'T', 'T½',
  'U', 'U½', 'V', 'V½', 'W', 'W½', 'X', 'X½', 'Y', 'Y½',
  'Z', 'Z½', 'Z+1', 'Z+1½', 'Z+2', 'Z+2½', 'Z+3', 'Z+3½', 'Z+4', 'Z+4½', 'Z+5', 'Z+5½', 'Z+6',
];

export function diameterMmToUkSize(diameterMm) {
  const circumferenceMm = Math.PI * diameterMm;
  const idx = Math.round((circumferenceMm - 37.5) / 0.625);
  if (idx < 0) return '< A';
  if (idx >= UK_HALF_STEPS.length) return '> Z+6';
  return UK_HALF_STEPS[idx];
}

export function usSizeToUkSize(usSize) {
  return diameterMmToUkSize(usSizeToDiameterMm(usSize));
}

export function formatUsSize(usSize) {
  const rounded = Math.round(usSize * 4) / 4;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  if (frac === 0) return `${whole}`;
  if (frac === 0.25) return `${whole}¼`;
  if (frac === 0.5) return `${whole}½`;
  if (frac === 0.75) return `${whole}¾`;
  return rounded.toFixed(2);
}

export const ALLOYS = [
  {
    id: 'none',
    name: 'No Compensation (Exact)',
    shortName: 'Exact',
    shrinkagePct: 0.0,
    densityGcm3: 10.36,
    color: 0xd8dce0,
    metalness: 0.9,
    roughness: 0.2,
    notes: 'Exports exact target diameter (use if testing fit or compensating in slicer).',
  },
  {
    id: 'silver925',
    name: 'Sterling Silver (925)',
    shortName: 'Silver 925',
    shrinkagePct: 1.8,
    densityGcm3: 10.36,
    color: 0xe6e8ec,
    metalness: 0.95,
    roughness: 0.16,
    notes: 'Classic jewelry sand-casting alloy. ~1.5–2.0% solidification shrinkage.',
  },
  {
    id: 'silver999',
    name: 'Fine Silver (.999)',
    shortName: 'Silver 999',
    shrinkagePct: 1.9,
    densityGcm3: 10.49,
    color: 0xf2f4f8,
    metalness: 0.97,
    roughness: 0.13,
    notes: 'Pure silver (99.9% Ag, 10.49 g/cm³). Freezes rapidly at 961.8°C (~1.5–2.0% shrinkage); use good vents & flux. Very soft — easy to size on a mandrel.',
  },
  {
    id: 'gold14k',
    name: '14k Yellow Gold',
    shortName: '14k Gold',
    shrinkagePct: 1.6,
    densityGcm3: 13.07,
    color: 0xe5c16c,
    metalness: 0.95,
    roughness: 0.17,
    notes: 'Flows cleanly in Delft clay. ~1.5–1.8% shrinkage.',
  },
  {
    id: 'gold18k',
    name: '18k Yellow Gold',
    shortName: '18k Gold',
    shrinkagePct: 1.5,
    densityGcm3: 15.58,
    color: 0xf0c450,
    metalness: 0.96,
    roughness: 0.15,
    notes: 'High density helps fill fine details cleanly.',
  },
  {
    id: 'bronze',
    name: 'Silicon / Jewelers Bronze',
    shortName: 'Bronze',
    shrinkagePct: 2.0,
    densityGcm3: 8.80,
    color: 0xc98a52,
    metalness: 0.92,
    roughness: 0.22,
    notes: 'Great affordable practice alloy with crisp detail in Delft clay.',
  },
  {
    id: 'brass',
    name: 'Yellow Brass',
    shortName: 'Brass',
    shrinkagePct: 2.0,
    densityGcm3: 8.50,
    color: 0xd9b85c,
    metalness: 0.92,
    roughness: 0.22,
    notes: 'Affordable warm-gold look; use good ventilation when melting zinc alloys.',
  },
  {
    id: 'pewter',
    name: 'Pewter (Lead-Free)',
    shortName: 'Pewter',
    shrinkagePct: 0.5,
    densityGcm3: 7.28,
    color: 0xadb4bc,
    metalness: 0.85,
    roughness: 0.28,
    notes: 'Low melting point (~230°C) — ideal for first test pours in a new kit.',
  },
  {
    id: 'aluminum',
    name: 'Aluminum',
    shortName: 'Aluminum',
    shrinkagePct: 1.5,
    densityGcm3: 2.70,
    color: 0xd0d6dc,
    metalness: 0.88,
    roughness: 0.24,
    notes: 'Lightweight practice metal; low hydrostatic pressure needs generous sprues.',
  },
];

export const WEIGHT_ALLOYS = ALLOYS.filter((a) => a.id !== 'none');

export const RING_PROFILES = [
  {
    id: 'comfort',
    name: 'Comfort Fit (Court)',
    description: 'Rounded inside & outside — releases effortlessly from casting sand.',
  },
  {
    id: 'halfround',
    name: 'Half-Round (D-Shape)',
    description: 'Domed outer band with adjustable inner Comfort Fit — classic wedding band.',
  },
  {
    id: 'flat',
    name: 'Flat / Pipe Cut',
    description: 'Clean architectural flat band with edge bevels & sand draft.',
  },
  {
    id: 'beveled',
    name: 'Beveled Edge',
    description: 'Flat center ridge with crisp 45° chamfered shoulders.',
  },
  {
    id: 'knife',
    name: 'Knife Edge',
    description: 'Peaked central ridge — natural draft angle for sand release.',
  },
  {
    id: 'tapered',
    name: 'Tapered Band',
    description: 'Refined band wider on top that tapers gracefully down to the palm shank.',
  },
  {
    id: 'cathedral',
    name: 'Cathedral',
    description: 'Graceful rising arch shoulders sweeping up to an elevated top crown.',
  },
  {
    id: 'signet',
    name: 'Signet Ring',
    description: 'Tapered shank flaring to a flat bezel face — 7 classic & geometric shapes.',
  },
];

export const SIGNET_SHAPES = [
  { id: 'oval', name: 'Oval', description: 'Classic elliptical signet table.' },
  { id: 'cushion', name: 'Cushion', description: 'Softly rounded pillow-square face.' },
  { id: 'octagon', name: 'Octagon', description: 'Crisp 8-sided chamfered geometric table.' },
  { id: 'square', name: 'Square', description: 'Architectural square bezel with eased corners.' },
  { id: 'rectangle', name: 'Rectangle', description: 'Sleek elongated rectangular signet face.' },
  { id: 'flattop', name: 'Flat Top Plane', description: 'Clean edge-to-edge flat plane cut across the top.' },
  { id: 'round', name: 'Round', description: 'Classic circular bezel table.' },
];
