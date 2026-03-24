// ─────────────────────────────────────────────
//  CONFIGURATION — edit these before running
// ─────────────────────────────────────────────

module.exports = {
  // Your Google Maps / Places API key
  GOOGLE_MAPS_API_KEY: 'YOUR_API_KEY_HERE',

  // The niche to search (e.g. 'nutritionists', 'dentists', 'personal trainers')
  NICHE: 'nutricionistas',

  // How many unique prospects you want
  QUANTITY: 100,

  // Milliseconds to wait between API calls (be respectful to the API)
  DELAY_MS: 300,

  // Where to save the output JSON files
  OUTPUT_DIR: './output',
};
