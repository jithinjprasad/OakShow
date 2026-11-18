const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log('=== Updating Godzilla Minus Zero (2026) as Released in OakShow ===');

// Discover all images in any GodzillaMinusZero folder
const candidateDirs = [
  path.join(rootDir, 'pics', 'Films', 'GodzillaMinusZero'),
  path.join(rootDir, 'pics', 'GodzillaMinusZero'),
  path.join(rootDir, 'public', 'pics', 'Films', 'GodzillaMinusZero'),
  path.join(rootDir, 'public', 'pics', 'GodzillaMinusZero')
];

const targetDirs = [
  path.join(rootDir, 'pics', 'Films', 'GodzillaMinusZero'),
  path.join(rootDir, 'dist', 'pics', 'Films', 'GodzillaMinusZero'),
  path.join(rootDir, 'pics', 'GodzillaMinusZero'),
  path.join(rootDir, 'dist', 'pics', 'GodzillaMinusZero'),
  path.join(rootDir, 'public', 'pics', 'Films', 'GodzillaMinusZero')
];

targetDirs.forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// Find the directory with the most or newest images
let sourceImgDir = candidateDirs.find(d => fs.existsSync(d) && fs.readdirSync(d).length > 0) || candidateDirs[0];
for (const d of candidateDirs) {
  if (fs.existsSync(d)) {
    const files = fs.readdirSync(d).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
    for (const f of files) {
      const srcFile = path.join(d, f);
      targetDirs.forEach(td => {
        const destFile = path.join(td, f);
        if (srcFile !== destFile) {
          fs.copyFileSync(srcFile, destFile);
        }
      });
    }
  }
}

const availableImages = fs.existsSync(targetDirs[0])
  ? fs.readdirSync(targetDirs[0]).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f)).sort()
  : ['1.jpg', '2.jpg'];

console.log('Synchronized GodzillaMinusZero images:', availableImages);

const posterImg = availableImages.find(f => /^1\./i.test(f)) || availableImages[0] || '1.jpg';
const bannerImg = availableImages.find(f => /^2\./i.test(f)) || availableImages[1] || posterImg;

const galleryItems = availableImages.map((f, idx) => ({
  src: `pics/Films/GodzillaMinusZero/${f}`,
  alt: idx === 0
    ? "Godzilla Minus Zero Official Theatrical Poster"
    : idx === 1
      ? "Godzilla Minus Zero Official Key Art Banner"
      : `Godzilla Minus Zero Official Still ${idx + 1}`
}));

// Load movies.json to find all Godzilla and monster movies for Similar Movies
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));

const monsterKeywords = /godzilla|kong|pacific rim|meg\b|jurassic|rampage|monster|cloverfield|predator|alien:\s*covenant|venom/i;
const priorityMonsterIds = [
  'GodzillaMinusOne',
  'GodzillavsKong',
  'GodzillaKingoftheMonsters',
  'KongSkullIsland',
  'PacificRimUprising',
  'Meg',
  'Rampage',
  'JurassicWorldFallenKingdom',
  'ThePredator',
  'AlienCovenant',
  'Venom'
];

const similarMonsters = [];
const seenSim = new Set(['GodzillaMinusZero']);

// First add priority monster movies in order
priorityMonsterIds.forEach(id => {
  const found = movies.find(m => m.id === id);
  if (found && !seenSim.has(found.id)) {
    seenSim.add(found.id);
    similarMonsters.push({
      title: found.title,
      link: found.filename || `${found.id}.html`,
      poster: found.poster || `pics/Films/${found.id}/1.jpg`
    });
  }
});

// Also check for any other Godzilla/Monster titles in movies.json
movies.forEach(m => {
  if (!m || seenSim.has(m.id)) return;
  if (/(godzilla|kong|kaiju|pacific rim|rampage|the meg\b)/i.test(m.title || '')) {
    seenSim.add(m.id);
    similarMonsters.push({
      title: m.title,
      link: m.filename || `${m.id}.html`,
      poster: m.poster || `pics/Films/${m.id}/1.jpg`
    });
  }
});

console.log(`Resolved ${similarMonsters.length} Godzilla & Monster movies for Similar section.`);

// 1. Movie Object
const godzillaMinusZeroMovie = {
  id: "GodzillaMinusZero",
  slug: "godzilla-minus-zero",
  type: "movie",
  category: "International",
  score: 8.0,
  filename: "GodzillaMinusZero.html",
  fileName: "GodzillaMinusZero.html",
  aliases: ["GodzillaMinusZero", "GodzillaMinus0", "Godzilla-Minus-Zero", "GojiraMinusZero"],
  title: "Godzilla Minus Zero",
  metaTitle: "Godzilla Minus Zero (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "Set in 1949 post-war Japan, Kōichi Shikishima and the Large-Scale Disaster Response Bureau face an existential aerial nightmare when the golden three-headed extraterrestrial dragon King Ghidorah emerges from a meteorite, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic sequel.",
  plot: "In 1949, two years after Godzilla was defeated in Sagami Bay, post-war Japan is slowly rebuilding from the devastation of World War II and the monster's initial rampage. Former kamikaze pilot Kōichi Shikishima (Ryunosuke Kamiki) has married Noriko (Minami Hamabe), who survived Godzilla's Ginza atomic attack with mysterious cellular resilience, and together they raise their adopted daughter Akiko with support from neighbor Sumiko Ōta (Sakura Ando). Kenji Noda (Hidetaka Yoshioka), now director of the Japanese government's Large-Scale Disaster Response Bureau, works alongside minesweeper captain Seiji Akitsu (Kuranosuke Sasaki), young deckhand Shirō Mizushima (Yuki Yamada), and former destroyer commander Tatsuo Hotta (Miou Tanaka) to fortify coastal defenses.\n\nA terrifying new crisis strikes when a meteorite crash unleashes a dragon-like extraterrestrial organism that rapidly evolves into a colossal three-headed golden titan—King Ghidorah. Traumatized Hiroshima survivor and biologist Kanji Murakami (Min Tanaka) and meteorologist Makoto Aoyama (Masami Nagasawa), alongside Dr. Ogata (Jun Kunimura), join Noda's bureau as Ghidorah's hurricane-force winds and gravitational lightning beams decimate conventional military defenses. Drawn by the apex threat, a regenerated and even more ferocious Godzilla rises from the ocean depths. Realizing humanity cannot survive Ghidorah alone, Noda and Shikishima spearhead a desperate strategy to lure the two titans into a cataclysmic turf war while protecting Japan from total annihilation.",
  language: "Japanese, English",
  releaseDate: "November 3, 2026",
  year: "2026",
  status: "released",
  genre: "Action, Sci-Fi, Monster, Kaiju, Period Drama, Horror",
  duration: "2hr 15min",
  certificate: "R / 15+",
  director: "Takashi Yamazaki",
  writer: "Takashi Yamazaki",
  basedOn: "Godzilla created by Toho Co., Ltd.",
  producers: "Kazuaki Kishida, Gō Abe, Keiichirō Moriya",
  productionCompanies: "Toho Studios, Robot Communications",
  distributor: "Toho (Japan), GKIDS (North America)",
  distributors: "Toho, GKIDS",
  cinematography: "Kōzō Shibasaki",
  editing: "Ryūji Miyajima",
  musicDirector: "Naoki Satō",
  visualEffects: "Takashi Yamazaki, Kiyoko Shibuya, Takayuki Ueki, Eishin Okubo (Shirogumi)",
  budget: "$25–30 Million",
  boxOffice: {
    budget: "$25–30 Million",
    worldwideGross: "$104.8+ Million",
    domesticGross: "$49.8 Million (North America)",
    indiaGross: "$49.8 Million (North America Domestic)",
    overseasGross: "$55.0+ Million (International & Japan)",
    openingWeekend: "$31.6 Million (North America) / $21.3 Million Global IMAX",
    verdict: "Commercial Success",
    lastUpdated: "November 2026",
    source: "Wikipedia / Box Office Mojo / Associated Press / Forbes / Koimoi"
  },
  poster: `pics/Films/GodzillaMinusZero/${posterImg}`,
  banner: `pics/Films/GodzillaMinusZero/${bannerImg}`,
  gallery: galleryItems,
  ratings: [
    {
      source: "OakShow",
      score: "8/10",
      url: "https://oakshow.in/GodzillaMinusZero.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png"
    },
    {
      source: "Rotten Tomatoes",
      score: "90%",
      url: "https://www.rottentomatoes.com/m/godzilla_minus_zero",
      icon: "pics/RatingSiteLogos/rotten-tomatoes-certified-fresh.png"
    },
    {
      source: "IMDb",
      score: "7.9/10",
      url: "https://www.imdb.com/title/tt34384661/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "The Telegraph",
      score: "4/5",
      url: "https://www.telegraph.co.uk/films/0/godzilla-minus-zero-review/",
      icon: "pics/RatingSiteLogos/telegraph.ico"
    },
    {
      source: "The Guardian",
      score: "4/5",
      url: "https://www.theguardian.com/film/2026/sep/26/godzilla-minus-zero-review-new-york-film-festival",
      icon: "pics/RatingSiteLogos/the-guardian.png"
    },
    {
      source: "Den of Geek",
      score: "4/5",
      url: "https://www.denofgeek.com/movies/godzilla-minus-zero-review-kaiju/",
      icon: "pics/RatingSiteLogos/denofgeek.ico"
    },
    {
      source: "Roger Ebert",
      score: "3/4",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-zero-toho-film-review-2026",
      icon: "pics/RatingSiteLogos/rogerebert.ico"
    },
    {
      source: "Metacritic",
      score: "74/100",
      url: "https://www.metacritic.com/movie/godzilla-minus-zero/",
      icon: "pics/RatingSiteLogos/metacritic.png"
    },
    {
      source: "IGN",
      score: "7/10",
      url: "https://www.ign.com/articles/godzilla-minus-zero-review",
      icon: "pics/RatingSiteLogos/ign.png"
    },
    {
      source: "Common Sense Media",
      score: "3/5",
      url: "https://www.commonsensemedia.org/movie-reviews/godzilla-minus-zero",
      icon: "pics/RatingSiteLogos/common-sense-media.png"
    }
  ],
  awards: [],
  cast: [
    {
      actor: "Ryunosuke Kamiki",
      role: "Kōichi Shikishima",
      description: "Former kamikaze pilot who survived the 1947 Godzilla encounter and takes to the skies again"
    },
    {
      actor: "Minami Hamabe",
      role: "Noriko Shikishima",
      description: "Kōichi's wife whose mysterious cellular regeneration ties her to the kaiju phenomenon"
    },
    {
      actor: "Hidetaka Yoshioka",
      role: "Kenji Noda",
      description: "Director of the Japanese government's Large-Scale Disaster Response Bureau"
    },
    {
      actor: "Min Tanaka",
      role: "Kanji Murakami",
      description: "Hiroshima survivor and biologist who analyzes the extraterrestrial biology of Ghidorah"
    },
    {
      actor: "Masami Nagasawa",
      role: "Makoto Aoyama",
      description: "Top meteorologist tracking Ghidorah's atmospheric and electromagnetic anomalies"
    },
    {
      actor: "Jun Kunimura",
      role: "Dr. Ogata",
      description: "Senior scientist advising the government and disaster response team"
    },
    {
      actor: "Yuki Yamada",
      role: "Shirō Mizushima",
      description: "Returning deckhand veteran assisting the disaster bureau's frontline naval team"
    },
    {
      actor: "Kuranosuke Sasaki",
      role: "Seiji Akitsu",
      description: "Seasoned minesweeper captain leading coastal defense and evacuation operations"
    },
    {
      actor: "Sakura Ando",
      role: "Sumiko Ōta",
      description: "Runs a post-war community orphanage and looks after Akiko during the crisis"
    },
    {
      actor: "Miou Tanaka",
      role: "Captain Tatsuo Hotta",
      description: "Former destroyer captain coordinating volunteer naval defense tactics"
    }
  ],
  trailers: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=kw0YhiqOPFg",
      embedUrl: "https://www.youtube-nocookie.com/embed/kw0YhiqOPFg",
      youtubeId: "kw0YhiqOPFg",
      type: "Trailer"
    },
    {
      title: "Teaser / Trailer 2",
      url: "https://www.youtube.com/watch?v=pWJjYoqVSjQ",
      embedUrl: "https://www.youtube-nocookie.com/embed/pWJjYoqVSjQ",
      youtubeId: "pWJjYoqVSjQ",
      type: "Teaser"
    }
  ],
  videos: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=kw0YhiqOPFg",
      youtubeId: "kw0YhiqOPFg"
    },
    {
      title: "Teaser / Trailer 2",
      url: "https://www.youtube.com/watch?v=pWJjYoqVSjQ",
      youtubeId: "pWJjYoqVSjQ"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=kw0YhiqOPFg",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/playlist/3yf5afAe4cnPgxPQ69yTSH",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to Godzilla Minus Zero Music on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/us/album/godzilla-minus-zero-trailer-music-single/6810224000",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to Godzilla Minus Zero Music on Apple Music"
    }
  ],
  watchOnline: [],
  bookings: [
    {
      provider: "BookMyShow",
      url: "https://in.bookmyshow.com/movies/godzilla-minus-zero/ET00524518",
      icon: "pics/BookngWebSiteLogos/book-my-show.png",
      label: "Book Tickets on BookMyShow",
      rank: 1
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/godzilla-minus-zero-movie-tickets-MV219297?srsltid=AYCX9vLcoOwLvx2aF49HqhNA_K0thvr6yC-IwubQ8fQFLMkHSeFizQt8",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District",
      rank: 2
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/godzilla-minus-zero-movie-detail-219297",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book Tickets on TicketNew",
      rank: 3
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/godzilla-minus-zero-2026-243973/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango",
      rank: 4
    },
    {
      provider: "Cineworld",
      url: "https://www.cineworld.co.uk/films/1000014492-godzilla-minus-zero/",
      icon: "pics/BookngWebSiteLogos/cineworld.png",
      label: "Book Tickets on Cineworld",
      rank: 5
    }
  ],
  articles: [
    {
      headline: "Godzilla Minus Zero movie review & film summary (2026) — A breathtaking kaiju clash of titanic proportions",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-zero-toho-film-review-2026",
      author: "Roger Ebert",
      date: "November 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus Zero review – Takashi Yamazaki's grand, visceral kaiju sequel electrifies New York Film Festival",
      url: "https://www.theguardian.com/film/2026/sep/26/godzilla-minus-zero-review-new-york-film-festival",
      author: "The Guardian",
      date: "September 26, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "'Godzilla Minus Zero' Roars To Life In Early Reviews For 2026 Sequel",
      url: "https://www.forbes.com/sites/markhughes/2026/10/31/godzilla-minus-zero-roars-to-life-in-early-reviews-for-2026-sequel/",
      author: "Forbes",
      date: "October 31, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus Zero Review: A Towering Kaiju Clash Worthy of Its Oscar-Winning Predecessor",
      url: "https://www.denofgeek.com/movies/godzilla-minus-zero-review-kaiju/",
      author: "Den of Geek",
      date: "November 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus Zero, review: Takashi Yamazaki's monster sequel delivers thunderous spectacle",
      url: "https://www.telegraph.co.uk/films/0/godzilla-minus-zero-review/",
      author: "The Telegraph",
      date: "November 2026",
      section: "Critic Reviews"
    },
    {
      headline: "What Is The Best Cinema Format For 'Godzilla Minus Zero'?",
      url: "https://www.forbes.com/sites/bennyhareven/2026/10/30/what-is-the-best-cinema-format-for-godzilla-minus-zero/",
      author: "Forbes",
      date: "October 30, 2026",
      section: "News"
    },
    {
      headline: "Godzilla Minus Zero Crashes Tokyo Film Festival with Ryunosuke Kamiki & Minami Hamabe",
      url: "https://www.hollywoodreporter.com/movies/movie-news/godzilla-minus-zero-crashes-tokyo-film-festival-ryunosuke-kamiki-minami-hamabe-1236744328/",
      author: "The Hollywood Reporter",
      date: "October 2026",
      section: "News"
    }
  ],
  similar: similarMonsters,
  wikipedia: "https://en.wikipedia.org/wiki/Godzilla_Minus_Zero",
  imdb: "https://www.imdb.com/title/tt34384661/",
  filePath: "E:/OakShow/GodzillaMinusZero.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
const mIndex = movies.findIndex(m => m.id === 'GodzillaMinusZero' || m.filename === 'GodzillaMinusZero.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(godzillaMinusZeroMovie);

// Cross-reference GodzillaMinusZero in other Godzilla & Monster movies
movies.forEach(m => {
  if (priorityMonsterIds.includes(m.id)) {
    if (!Array.isArray(m.similar)) m.similar = [];
    const hasMinusZero = m.similar.some(s => s.link === 'GodzillaMinusZero.html');
    if (!hasMinusZero) {
      m.similar.unshift({
        title: "Godzilla Minus Zero",
        link: "GodzillaMinusZero.html",
        poster: `pics/Films/GodzillaMinusZero/${posterImg}`
      });
    }
  }
});

fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed released GodzillaMinusZero at index 0 of movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "GodzillaMinusZero",
  slug: "godzilla-minus-zero",
  title: "Godzilla Minus Zero",
  type: "movie",
  category: "International",
  year: "2026",
  genre: "Action, Sci-Fi, Monster, Kaiju, Period Drama, Horror",
  language: "Japanese, English",
  poster: `pics/Films/GodzillaMinusZero/${posterImg}`,
  score: 8.0,
  filename: "GodzillaMinusZero.html",
  fileName: "GodzillaMinusZero.html",
  releaseDate: "November 3, 2026",
  status: "released",
  director: "Takashi Yamazaki",
  url: "GodzillaMinusZero.html",
  ratings: godzillaMinusZeroMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'GodzillaMinusZero' || s.url === 'GodzillaMinusZero.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = godzillaMinusZeroMovie.articles.map((art, idx) => ({
  id: `godzilla-minus-zero-news-${idx + 1}`,
  movieId: "GodzillaMinusZero",
  movieTitle: "Godzilla Minus Zero",
  title: art.headline,
  source: art.author,
  date: art.date,
  url: art.url,
  category: art.section === 'Critic Reviews' ? 'Critic Reviews' : 'International Cinema'
}));

newsToAdd.forEach(n => {
  const fIdx = news.findIndex(item => item.url === n.url);
  if (fIdx !== -1) {
    news[fIdx] = n;
  } else {
    news.unshift(n);
  }
});
fs.writeFileSync(newsPath, JSON.stringify(news, null, 2), 'utf8');
console.log(`Saved news.json (${news.length} total entries).`);

console.log('=== Finished Updating Godzilla Minus Zero (2026) ===');
