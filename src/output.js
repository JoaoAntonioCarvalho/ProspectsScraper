const fs = require('fs');
const path = require('path');
const { OUTPUT_DIR } = require('./config');

/**
 * Saves the prospects array to a JSON file.
 * Filename format: {niche}_{city}_{YYYY-MM-DD}.json
 *
 * @param {Array}  prospects
 * @param {string} niche
 * @param {object} city
 * @returns {string} absolute path of the saved file
 */
function saveProspects(prospects, niche, city) {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const date = new Date().toISOString().slice(0, 10);
  const slug = (str) =>
    str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')  // strip accents
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

  const filename = `${slug(niche)}_${slug(city.name)}_${date}.json`;
  const filePath = path.resolve(OUTPUT_DIR, filename);

  const payload = {
    meta: {
      niche,
      city: city.name,
      state: city.state,
      date,
      total: prospects.length,
    },
    prospects,
  };

  fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf-8');
  return filePath;
}

module.exports = { saveProspects };
