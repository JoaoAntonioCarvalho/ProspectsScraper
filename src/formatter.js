/**
 * Transforms a raw Place Details result into the prospect schema.
 *
 * Output schema:
 * {
 *   name:        string | null
 *   phone:       string | null
 *   website:     string | null
 *   instagram:   string | null
 *   isInstagram: boolean
 *   city:        string
 *   state:       string
 *   rating:      number | null
 * }
 */

const INSTAGRAM_PATTERN = /instagram\.com/i;

function extractInstagram(url) {
  if (!url) return null;
  return INSTAGRAM_PATTERN.test(url) ? url : null;
}

function formatProspect(placeDetails, city) {
  const raw = placeDetails.result || {};
  const website = raw.website || null;
  const instagram = extractInstagram(website);

  return {
    name:        raw.name        || null,
    phone:       raw.formatted_phone_number || null,
    website:     website,
    instagram:   instagram,
    isInstagram: instagram !== null,
    city:        city.name,
    state:       city.state,
    rating:      raw.rating      ?? null,
  };
}

module.exports = { formatProspect };
