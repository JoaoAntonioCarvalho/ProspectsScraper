# Prospects Scraper

A command-line tool that builds lead lists of local businesses by niche and city, using the official Google Maps Places API.

## Tech

Node.js · Axios · Google Maps Places API

## What it does

1. You choose a city from the built-in list.
2. The tool searches the configured niche (for example, "dentists") in that city, splitting the area into a grid to get past the 20-results-per-query limit.
3. It removes duplicates, fetches each place's details, and formats the result: name, address, phone, website, and Instagram (when listed on the website field).
4. Results are saved as JSON in `output/{niche}_{city}_{date}.json`.

## Run locally

```bash
git clone https://github.com/JoaoAntonioCarvalho/ProspectsScraper
cd ProspectsScraper
npm install
```

Edit `src/config.js`:

- `GOOGLE_MAPS_API_KEY`: your API key (do not commit it)
- `NICHE`: the type of business to search
- `QUANTITY`: how many unique results you want
- `DELAY_MS`: pause between API calls

Then run:

```bash
npm start
```

## Project structure

- `src/mapsClient.js`: Places API calls (Text Search, Place Details)
- `src/gridStrategy.js`: splits a city into search cells
- `src/scraper.js`: search loop and de-duplication
- `src/formatter.js`: normalizes each result
- `src/output.js`: saves results to JSON
