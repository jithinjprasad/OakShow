const fs = require('fs');
const path = require('path');

const moviesPath = path.join(__dirname, '..', 'data', 'movies.json');
const movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));

const updates = {
  Scene2026TamilMovie: {
    budget: '₹30 crore',
    worldwideGross: '₹302+ crore',
    indiaGross: '₹179.62 crore (₹154.62 crore India Net)',
    overseasGross: '₹122+ crore',
    verdict: 'Commercial Success / Blockbuster',
    lastUpdated: 'December 2026',
    source: 'Wikipedia / Sacnilk / ABP Live'
  },
  RamayanaPart1: {
    budget: '₹2,000 crore (~$210–240 million)',
    worldwideGross: '₹1,854.85 crore (~$220 million)',
    indiaGross: '₹1,239.85 crore (₹1,038.15–1,043+ crore India Net)',
    overseasGross: '₹615 crore',
    openingWeekend: '₹230+ crore',
    verdict: 'Commercial Success / Blockbuster',
    lastUpdated: 'December 2026',
    source: 'Wikipedia / Sacnilk / The Indian Express / Hindustan Times'
  },
  Jailer2: {
    budget: '₹250–350 crore',
    worldwideGross: '₹835–836 crore (~$99 million)',
    openingDay: '₹120+ crore (Worldwide Opening Day)',
    openingWeekend: '₹424.25 crore ($51 million in 4-Day Opening Weekend)',
    indiaGross: '₹556 crore (₹475 crore India Net)',
    overseasGross: '₹280 crore',
    verdict: 'Commercial Success / All-Time Blockbuster',
    rank: 'Highest-Grossing Tamil Film of All Time & #1 Highest-Grossing Tamil Film of 2026',
    lastUpdated: 'December 2026',
    source: 'Wikipedia / Sacnilk / Trade Reports'
  },
  GodzillaMinusZero: {
    budget: '$25–30 Million',
    worldwideGross: '$125.4 Million',
    domesticGross: '$57.6+ Million (North America)',
    overseasGross: '$67.8 Million (Japan & International)',
    openingWeekend: '$31.6 Million (North America) / $21.3 Million Global IMAX',
    verdict: 'Commercial Success',
    rank: 'Highest-Grossing Japanese Godzilla Film of All Time',
    lastUpdated: 'December 2026',
    source: 'Wikipedia / Box Office Mojo / Crunchyroll'
  }
};

Object.entries(updates).forEach(([id, bo]) => {
  const m = movies.find(x => x.id === id);
  if (m) {
    m.boxOffice = bo;
    console.log(`Updated boxOffice for ${id} -> ${bo.worldwideGross}`);
  } else {
    console.error('NOT FOUND:', id);
  }
});

fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log('Saved data/movies.json successfully.');
