import type { FeatureCollection, Geometry, Position } from 'geojson';

/** Lot ship 09, n°41: a country outline that crosses the ±180° meridian jumps from one edge of the
 * map to the other inside a single ring, and Leaflet draws that jump as a line across the whole map
 * (Russia, Fiji, Antarctica). Each such ring is cut at the jump into pieces that stay on one side;
 * a piece that runs once around the globe (Antarctica) is closed along its pole. */
export function splitRing(ring: Position[]): Position[][] {
  const pieces: Position[][] = [[ring[0]]];
  for (let i = 1; i < ring.length; i++) {
    if (Math.abs(ring[i][0] - ring[i - 1][0]) > 180) pieces.push([ring[i]]);
    else pieces[pieces.length - 1].push(ring[i]);
  }
  if (pieces.length === 1) return [ring];
  // The ring is closed (last point = first point): its last piece continues into the first one.
  const last = pieces.pop()!;
  pieces[0] = [...last, ...pieces[0].slice(1)];
  return pieces.map(piece => {
    const start = piece[0], end = piece[piece.length - 1];
    const closed = start[0] === end[0] && start[1] === end[1] ? piece.slice(0, -1) : piece;
    if (Math.sign(start[0]) !== Math.sign(end[0]) && Math.abs(start[0] - end[0]) > 180) {
      const pole = closed.reduce((sum, point) => sum + point[1], 0) / closed.length < 0 ? -90 : 90;
      closed.push([end[0], pole], [start[0], pole]);
    }
    return [...closed, closed[0]];
  });
}

const jumps = (ring: Position[]) => ring.some((point, i) => i > 0 && Math.abs(point[0] - ring[i - 1][0]) > 180);

export function splitGeometry(geometry: Geometry): Geometry {
  if (geometry.type !== 'Polygon' && geometry.type !== 'MultiPolygon') return geometry;
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  if (!polygons.some(polygon => polygon.some(jumps))) return geometry;
  const result: Position[][][] = [];
  for (const polygon of polygons) {
    if (!polygon.some(jumps)) { result.push(polygon); continue; }
    // Every piece becomes its own outline; holes that do not cross stay with the first piece.
    const [outer, ...holes] = polygon;
    const outerPieces = splitRing(outer);
    result.push([outerPieces[0], ...holes.filter(hole => !jumps(hole))], ...outerPieces.slice(1).map(piece => [piece]));
    for (const hole of holes.filter(jumps)) for (const piece of splitRing(hole)) result.push([piece]);
  }
  return { type: 'MultiPolygon', coordinates: result };
}

export function splitAntimeridian(collection: FeatureCollection): FeatureCollection {
  return { ...collection, features: collection.features.map(feature => feature.geometry ? { ...feature, geometry: splitGeometry(feature.geometry) } : feature) };
}

/** Lot ship 09, n°47: the 3.9 MB outline file is fetched and prepared once per page, then shared
 * by the trip map and Mon monde, instead of being requested and cancelled at each view change.
 * A failure is not kept, so the next map can try again. */
let geography: Promise<FeatureCollection> | null = null;
export function loadWorldGeography(base = import.meta.env.BASE_URL): Promise<FeatureCollection> {
  geography ??= fetch(`${base}world-geography.json`)
    .then(response => { if (!response.ok) throw new Error('Country map unavailable'); return response.json() as Promise<FeatureCollection>; })
    .then(splitAntimeridian)
    .catch(failure => { geography = null; throw failure; });
  return geography;
}
