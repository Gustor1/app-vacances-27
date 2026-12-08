import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { splitAntimeridian, splitRing } from '../src/world-geography.ts';

// Lot ship 09, n°41: no outline may jump from one edge of the world map to the other.
const jumpsAway = ring => ring.filter((point, i) => i > 0 && Math.abs(point[0] - ring[i - 1][0]) > 180 && Math.abs(point[1]) !== 90 && Math.abs(ring[i - 1][1]) !== 90);
const rings = geometry => (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : []).flat();

test('a ring crossing the antimeridian twice becomes two closed pieces, one per side', () => {
  const ring = [[170, 60], [179.9, 61], [-180, 61.5], [-170, 62], [-180, 63], [179.9, 63.5], [170, 60]];
  const pieces = splitRing(ring);
  assert.equal(pieces.length, 2);
  for (const piece of pieces) {
    assert.deepEqual(piece[0], piece[piece.length - 1]);
    assert.equal(new Set(piece.map(point => Math.sign(point[0]))).size, 1);
  }
});

test('a ring that runs once around the globe is closed along its pole', () => {
  const ring = [[-180, -80], [0, -75], [179.9, -80], [-180, -80]];
  const [piece] = splitRing(ring);
  assert.ok(piece.some(point => point[1] === -90));
  assert.deepEqual(piece[0], piece[piece.length - 1]);
});

test('the bundled world map has no edge-to-edge jump left and keeps every country', () => {
  const data = JSON.parse(readFileSync(new URL('../public/world-geography.json', import.meta.url), 'utf8'));
  const before = data.features.flatMap(feature => rings(feature.geometry)).filter(ring => jumpsAway(ring).length).length;
  assert.ok(before >= 5, 'the source file still crosses the antimeridian');
  const split = splitAntimeridian(data);
  assert.equal(split.features.length, data.features.length);
  assert.deepEqual(split.features.map(feature => feature.id), data.features.map(feature => feature.id));
  assert.equal(split.features.flatMap(feature => rings(feature.geometry)).filter(ring => jumpsAway(ring).length).length, 0);
  // Countries that never cross keep their exact geometry.
  const france = data.features.findIndex(feature => feature.properties?.name === 'France');
  assert.equal(split.features[france].geometry, data.features[france].geometry);
});
