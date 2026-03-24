const readline = require('readline');
const cities = require('./src/cities');
const { NICHE, QUANTITY } = require('./src/config');
const { scrapeProspects } = require('./src/scraper');
const { saveProspects } = require('./src/output');

// ── Terminal helpers ───────────────────────────────────────────────────────

function prompt(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

function printCityList() {
  const colWidth = 30;
  const cols = 3;

  console.log('\nAvailable cities:\n');

  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];
    const label = `  [${String(i + 1).padStart(3)}] ${city.name} (${city.state})`;
    process.stdout.write(label.padEnd(colWidth * (cols === 3 ? 1 : 1)));
    if ((i + 1) % cols === 0 || i === cities.length - 1) {
      process.stdout.write('\n');
    }
  }

  console.log('');
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log('═══════════════════════════════════════════');
  console.log('       Google Maps Prospect Scraper        ');
  console.log('═══════════════════════════════════════════');
  console.log(`  Niche    : ${NICHE}`);
  console.log(`  Quantity : ${QUANTITY}`);
  console.log('───────────────────────────────────────────');

  printCityList();

  // Ask user to pick a city
  let city;
  while (!city) {
    const raw = await prompt(rl, 'Enter the number of the city you want to search: ');
    const index = parseInt(raw.trim(), 10) - 1;
    if (index >= 0 && index < cities.length) {
      city = cities[index];
    } else {
      console.log(`  Invalid choice. Enter a number between 1 and ${cities.length}.`);
    }
  }

  rl.close();

  console.log('\n───────────────────────────────────────────');
  console.log(`  Searching: "${NICHE}" in ${city.name}, ${city.state}`);
  console.log('───────────────────────────────────────────');

  try {
    const prospects = await scrapeProspects(NICHE, city, QUANTITY);
    const filePath = saveProspects(prospects, NICHE, city);

    console.log('\n═══════════════════════════════════════════');
    console.log(`  Done! ${prospects.length} prospect(s) saved.`);
    console.log(`  File: ${filePath}`);
    console.log('═══════════════════════════════════════════\n');
  } catch (err) {
    console.error('\n[Error]', err.message);
    if (err.response) {
      console.error('  API response:', JSON.stringify(err.response.data, null, 2));
    }
    process.exit(1);
  }
}

main();
