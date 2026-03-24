/**
 * Grid Strategy
 * -------------
 * Given a city centre and a target number of extra search points,
 * generates a list of lat/lng coordinates that fan outward from the
 * centre in a spiral pattern so searches cover the whole metro area.
 *
 * Layout (up to 17 points):
 *
 *   [15][11][ 9][12][16]
 *   [13][ 5][ 1][ 6][14]
 *   [ 7][ 3][0*][ 4][ 8]   ← 0* = city centre
 *   [10][ 2][ x][ x][10]   (unused slots kept for symmetry)
 *   ...
 *
 * In practice we use the ordered offsets array below to add points
 * one by one until we have enough.
 */

// Offsets expressed as fractions of the city radius.
// Order: centre → inner ring → outer ring.
const OFFSET_FRACTIONS = [
  // Inner ring (50 % of radius)
  [0,    0   ],  // 0 — centre (always first)
  [0.5,  0   ],  // 1 — north
  [0,    0.5 ],  // 2 — east
  [-0.5, 0   ],  // 3 — south
  [0,   -0.5 ],  // 4 — west
  [0.5,  0.5 ],  // 5 — NE
  [-0.5, 0.5 ],  // 6 — SE
  [-0.5,-0.5 ],  // 7 — SW
  [0.5, -0.5 ],  // 8 — NW

  // Outer ring (85 % of radius)
  [0.85, 0   ],  // 9
  [0,    0.85],  // 10
  [-0.85,0   ],  // 11
  [0,   -0.85],  // 12
  [0.85, 0.85],  // 13
  [-0.85,0.85],  // 14
  [-0.85,-0.85], // 15
  [0.85,-0.85],  // 16
];

/**
 * @param {object} city  — { lat, lng, radius } from cities.js
 * @param {number} count — how many grid points to generate (≥ 1)
 * @returns {Array<{ lat, lng, radius }>}
 */
function generateGridPoints(city, count) {
  const { lat, lng, radius } = city;

  // 1 degree of latitude ≈ 111 000 m (constant)
  const latPerMeter = 1 / 111_000;
  // 1 degree of longitude varies with latitude
  const lngPerMeter = 1 / (111_000 * Math.cos((lat * Math.PI) / 180));

  // Sub-radius for each grid cell keeps overlap between adjacent cells
  const subRadius = radius * 0.6;

  const capped = Math.min(count, OFFSET_FRACTIONS.length);
  const points = [];

  for (let i = 0; i < capped; i++) {
    const [latFrac, lngFrac] = OFFSET_FRACTIONS[i];
    const offsetMeters = radius;
    points.push({
      lat: lat + latFrac * offsetMeters * latPerMeter,
      lng: lng + lngFrac * offsetMeters * lngPerMeter,
      radius: i === 0 ? radius : subRadius,
    });
  }

  return points;
}

/**
 * How many grid points are needed to potentially reach `quantity` results?
 * Each point yields at most 60 results (3 pages × 20).
 */
function pointsNeededForQuantity(quantity) {
  return Math.ceil(quantity / 60);
}

module.exports = { generateGridPoints, pointsNeededForQuantity };
