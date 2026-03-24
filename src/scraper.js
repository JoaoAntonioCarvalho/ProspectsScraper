const { placeDetails, paginateTextSearch, paginateNearbySearch } = require('./mapsClient');
const { generateGridPoints, pointsNeededForQuantity } = require('./gridStrategy');
const { formatProspect } = require('./formatter');

/**
 * Collects up to `quantity` unique prospects for `niche` in `city`.
 *
 * Strategy:
 *  1. Text Search  — "niche in city" with pagination (up to 60 results).
 *  2. Grid Search  — if more are needed, fan out to grid points around
 *                    the city centre using Nearby Search at each point.
 *  All results are deduplicated by place_id before fetching details.
 *
 * @param {string} niche
 * @param {object} city   — entry from cities.js
 * @param {number} quantity
 * @returns {Promise<Array>}
 */
async function scrapeProspects(niche, city, quantity) {
  const seen = new Set();
  const prospects = [];

  function isDone() {
    return prospects.length >= quantity;
  }

  async function processPlaceId(placeId) {
    if (seen.has(placeId)) return;
    seen.add(placeId);

    const details = await placeDetails(placeId);
    if (details.status !== 'OK') {
      console.warn(`  [Details] Skipping ${placeId} — status: ${details.status}`);
      return;
    }

    const prospect = formatProspect(details, city);
    prospects.push(prospect);

    const total = prospects.length;
    const pct = Math.round((total / quantity) * 100);
    process.stdout.write(`\r  Progress: ${total}/${quantity} (${pct}%)`);
  }

  // ── Phase 1: Text Search ─────────────────────────────────────────────────
  console.log(`\n[Phase 1] Text Search: "${niche} in ${city.name}"`);

  const query = `${niche} em ${city.name}`;
  for await (const placeId of paginateTextSearch(query)) {
    await processPlaceId(placeId);
    if (isDone()) break;
  }

  if (isDone()) {
    process.stdout.write('\n');
    return prospects;
  }

  // ── Phase 2: Grid Nearby Search ──────────────────────────────────────────
  const remaining = quantity - prospects.length;
  const extraPointsNeeded = pointsNeededForQuantity(remaining);

  // +1 because index 0 is the city centre (which Text Search already covered)
  const gridPoints = generateGridPoints(city, extraPointsNeeded + 1);
  const searchPoints = gridPoints.slice(1); // skip centre, already done

  console.log(`\n[Phase 2] Grid Search — ${searchPoints.length} additional point(s) needed`);

  for (let i = 0; i < searchPoints.length; i++) {
    const point = searchPoints[i];
    console.log(`\n  Grid point ${i + 1}/${searchPoints.length} (lat ${point.lat.toFixed(4)}, lng ${point.lng.toFixed(4)})`);

    for await (const placeId of paginateNearbySearch(point.lat, point.lng, point.radius, niche)) {
      await processPlaceId(placeId);
      if (isDone()) break;
    }

    if (isDone()) break;
  }

  process.stdout.write('\n');

  if (prospects.length < quantity) {
    console.log(`\n  Note: Only ${prospects.length} unique prospects found (target was ${quantity}).`);
    console.log('  This city may not have enough listings for this niche.');
  }

  return prospects;
}

module.exports = { scrapeProspects };
