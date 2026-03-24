const axios = require('axios');
const { GOOGLE_MAPS_API_KEY, DELAY_MS } = require('./config');

const BASE_URL = 'https://maps.googleapis.com/maps/api/place';

// ── Helpers ────────────────────────────────────────────────────────────────

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function get(endpoint, params) {
  await sleep(DELAY_MS);
  const response = await axios.get(`${BASE_URL}/${endpoint}/json`, {
    params: { ...params, key: GOOGLE_MAPS_API_KEY },
  });
  return response.data;
}

// ── Public API ─────────────────────────────────────────────────────────────

/**
 * Text Search — best for initial "niche in city" query.
 * Returns up to 20 results; pass pagetoken for next pages.
 */
async function textSearch(query, pagetoken = null) {
  const params = { query };
  if (pagetoken) params.pagetoken = pagetoken;
  return get('textsearch', params);
}

/**
 * Nearby Search — used for grid points to expand coverage.
 * Returns up to 20 results; pass pagetoken for next pages.
 */
async function nearbySearch(lat, lng, radius, keyword, pagetoken = null) {
  const params = {
    location: `${lat},${lng}`,
    radius,
    keyword,
  };
  if (pagetoken) params.pagetoken = pagetoken;
  return get('nearbysearch', params);
}

/**
 * Place Details — fetches phone, website, rating for a given place_id.
 * Only requests the fields we need to minimise billing.
 */
async function placeDetails(placeId) {
  return get('details', {
    place_id: placeId,
    fields: 'name,formatted_phone_number,website,rating,place_id',
    language: 'pt-BR',
  });
}

// ── Paginated helpers ──────────────────────────────────────────────────────

/**
 * Iterates up to 3 pages of a Text Search, collecting all place_ids.
 * Stops early if stopCondition(count) returns true.
 */
async function* paginateTextSearch(query) {
  let pagetoken = null;
  let pages = 0;

  do {
    // Google requires a short delay before using a next_page_token
    if (pagetoken) await sleep(2000);

    const data = await textSearch(query, pagetoken);

    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.warn(`  [TextSearch] Status: ${data.status}`);
      break;
    }

    for (const result of data.results || []) {
      yield result.place_id;
    }

    pagetoken = data.next_page_token || null;
    pages++;
  } while (pagetoken && pages < 3);
}

/**
 * Iterates up to 3 pages of a Nearby Search, collecting all place_ids.
 */
async function* paginateNearbySearch(lat, lng, radius, keyword) {
  let pagetoken = null;
  let pages = 0;

  do {
    if (pagetoken) await sleep(2000);

    const data = await nearbySearch(lat, lng, radius, keyword, pagetoken);

    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      console.warn(`  [NearbySearch] Status: ${data.status}`);
      break;
    }

    for (const result of data.results || []) {
      yield result.place_id;
    }

    pagetoken = data.next_page_token || null;
    pages++;
  } while (pagetoken && pages < 3);
}

module.exports = {
  placeDetails,
  paginateTextSearch,
  paginateNearbySearch,
};
