import type { Journey } from './types';

/** Lot ship 08: a notebook without its own image gets a cover of its own instead of the shared
 * default hill. Derived from the notebook id at render time, so nothing is stored and the cover
 * stays the same after a title edit, a sync or an export. User images and the China example keep
 * their own cover. */
export const DEFAULT_COVER = '/travel-landscape.svg';

// Paper, contour and ink, kept in the app's earthy range.
const palettes = [
  ['#e8e1d1', '#cbbd9f', '#2f5d4e'],
  ['#ebe0d3', '#d0b49a', '#7a4630'],
  ['#dfe4e1', '#aebdb9', '#2d4c5c'],
  ['#ece2cb', '#d2b67c', '#66511a'],
  ['#e7dee2', '#bea8b3', '#583a4f'],
  ['#e0e5d7', '#aebb9f', '#3d5a2a'],
];

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function random(seed: number) {
  return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const r1 = (value: number) => Math.round(value * 10) / 10;

export function generatedCover(seed: string) {
  const h = hash(seed), next = random(h);
  const [paper, contour, ink] = palettes[h % palettes.length];
  const W = 400, H = 210;
  // Three contour lines, like a hiking map.
  const contours = [0, 1, 2].map(level => {
    const base = 120 + level * 30 + next() * 12, amp = 10 + next() * 16, phase = next() * Math.PI * 2, freq = 1.2 + next() * 1.4;
    const points = Array.from({ length: 21 }, (_, i) => { const x = (i / 20) * W; return `${r1(x)},${r1(base + Math.sin(phase + (i / 20) * Math.PI * freq) * amp)}`; });
    return `<polyline points="${points.join(' ')}" fill="none" stroke="${contour}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
  // A route through 3 to 5 stops, left to right.
  const count = 3 + (h % 3);
  const stops = Array.from({ length: count }, (_, i) => [r1(48 + (i * (W - 96)) / (count - 1) + (next() - .5) * 24), r1(52 + next() * 92)]);
  const path = stops.map(([x, y], i) => (i ? `L${x} ${y}` : `M${x} ${y}`)).join(' ');
  const dots = stops.map(([x, y], i) => i === count - 1
    ? `<circle cx="${x}" cy="${y}" r="7" fill="${paper}" stroke="${ink}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${ink}"/>`
    : `<circle cx="${x}" cy="${y}" r="4.2" fill="${ink}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><rect width="${W}" height="${H}" fill="${paper}"/>${contours}<path d="${path}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>${dots}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** The image to show for a notebook: its own cover, or one generated from its id. */
export function coverFor(journey: Pick<Journey, 'id' | 'cover'>) {
  return !journey.cover || journey.cover === DEFAULT_COVER ? generatedCover(journey.id) : journey.cover;
}
