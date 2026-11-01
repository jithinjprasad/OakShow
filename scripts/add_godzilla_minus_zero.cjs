const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');

console.log('=== Adding Godzilla Minus Zero (2026) to OakShow ===');

// 1. Movie Object
const godzillaMinusZeroMovie = {
  id: "GodzillaMinusZero",
  slug: "godzilla-minus-zero",
  type: "movie",
  category: "International",
  score: 8,
  filename: "GodzillaMinusZero.html",
  fileName: "GodzillaMinusZero.html",
  aliases: ["GodzillaMinusZero", "GodzillaMinus0", "Godzilla-Minus-Zero", "GojiraMinusZero"],
  title: "Godzilla Minus Zero",
  metaTitle: "Godzilla Minus Zero (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  tag: "Direct Sequel to Oscar-Winning Godzilla Minus One — Filmed For IMAX",
  tags: [
    "Direct Sequel to Oscar-Winning Godzilla Minus One",
    "Filmed For IMAX",
    "Certified Fresh 92% on Rotten Tomatoes",
    "First R-Rated Godzilla Film in U.S. History"
  ],
  description: "Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel.",
  plot: "In 1949, two years after Godzilla was defeated in Sagami Bay, postwar Japan is slowly recovering from the devastation of World War II and the monster's initial rampage. Former kamikaze pilot Kōichi Shikishima has married Noriko, who miraculously survived Godzilla's Ginza atomic attack with mysterious cell resilience, and together they raise their adopted daughter Akiko with support from neighbor Sumiko Ōta. Kenji Noda, now director of the Japanese government's Large-Scale Disaster Response Bureau, works alongside minesweeper captain Seiji Akitsu, young deckhand Shirō Mizushima, and former destroyer commander Tatsuo Hotta to fortify coastal defenses against future cataclysms.\n\nA terrifying new threat strikes Matsumoto City without warning. A dragon-like extraterrestrial behemoth, initially manifesting in a smaller, single-headed form, whips up catastrophic hurricane winds and fires gravitational electrical beams that obliterate entire train lines and city blocks. Traumatized Hiroshima survivor and biologist Professor Kanji Murakami films the aerial terror and presents the data to Noda, designating the creature 'Ghidorah.' The beast rapidly metastasizes into a colossal three-headed titan with massive golden wings—crowned 'King Ghidorah.' Top meteorologist Makoto Aoyama joins the bureau, discovering that the dragon generates severe atmospheric and electromagnetic anomalies that paralyze military radar.\n\nAs conventional artillery and ground defenses fail against Ghidorah's aerial dominance, Godzilla regenerates from the ocean floor, emerging larger, stronger, and far more ferocious than ever before. Realizing humanity cannot survive Ghidorah alone, Professor Murakami and Director Noda devise a radical, desperate operation: drawing the two apex titans into direct collision above Tokyo Bay, utilizing weather modification and storm fronts. Refusing to stand idle and determined to protect Akiko and Noriko—whose mysterious physical condition deepens as Godzilla approaches—Shikishima takes flight once more in an advanced prototype interceptor to guide the catastrophic clash between the King of the Monsters and the Golden Demise.",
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
    budget: "$25–30 Million (Estimated)",
    worldwideGross: "Advance Theatrical Bookings Open / Theatrical Run Commencing",
    domesticGross: "Tracking $25–35 Million Opening Weekend (North America)",
    overseasGross: "Premiered at New York Film Festival & Tokyo International Film Festival",
    openingWeekend: "Tracking $25–35 Million (Domestic) / Early Access Screenings on Godzilla Day (Nov 3)",
    verdict: "Advance Bookings Open Worldwide / Highly Anticipated Sequel with 92% Rotten Tomatoes Acclaim",
    rank: "First-Ever Japanese Production Filmed for IMAX & First R-Rated Godzilla Film in US History",
    lastUpdated: "November 2026",
    source: "Boxoffice Pro, Deadline, Toho, GKIDS & Variety"
  },
  poster: "pics/Films/GodzillaMinusZero/1.jpg",
  banner: "pics/Films/GodzillaMinusZero/2.jpg",
  gallery: [
    {
      src: "pics/Films/GodzillaMinusZero/1.jpg",
      alt: "Godzilla Minus Zero Official Theatrical Poster"
    },
    {
      src: "pics/Films/GodzillaMinusZero/2.jpg",
      alt: "Godzilla Minus Zero Official Key Art Banner"
    }
  ],
  ratings: [
    {
      source: "OakShow",
      score: "8/10",
      url: "https://oakshow.in/GodzillaMinusZero.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png"
    },
    {
      source: "Rotten Tomatoes",
      score: "92%",
      url: "https://www.rottentomatoes.com/m/godzilla_minus_zero",
      icon: "pics/RatingSiteLogos/rotten-tomatoes-certified-fresh.png"
    },
    {
      source: "Metacritic",
      score: "78/100",
      url: "https://www.metacritic.com/movie/godzilla-minus-zero/",
      icon: "pics/RatingSiteLogos/metacritic.png"
    },
    {
      source: "The Guardian",
      score: "4/5",
      url: "https://www.theguardian.com/film/2026/sep/26/godzilla-minus-zero-review-new-york-film-festival",
      icon: "pics/RatingSiteLogos/the-guardian.png"
    },
    {
      source: "Roger Ebert",
      score: "3/4",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-zero-toho-film-review-2026",
      icon: "pics/RatingSiteLogos/rogerebert.ico"
    },
    {
      source: "IGN",
      score: "7/10",
      url: "https://www.ign.com/articles/godzilla-minus-zero-review",
      icon: "pics/RatingSiteLogos/ign.png"
    },
    {
      source: "IMDb",
      score: "Pending",
      url: "https://www.imdb.com/title/tt34384661/",
      icon: "pics/RatingSiteLogos/imdb.png"
    }
  ],
  awards: [
    {
      organization: "New York Film Festival",
      year: "2026",
      wins: [
        {
          category: "Special Centerpiece Presentation",
          recipient: "Godzilla Minus Zero (Takashi Yamazaki)"
        }
      ],
      nominations: []
    },
    {
      organization: "Tokyo International Film Festival",
      year: "2026 (39th)",
      wins: [
        {
          category: "Centerpiece Gala Selection",
          recipient: "Godzilla Minus Zero (Takashi Yamazaki)"
        }
      ],
      nominations: []
    }
  ],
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
      role: "Professor Kanji Murakami",
      description: "Hiroshima survivor and biologist who analyzes the extraterrestrial biology of Ghidorah"
    },
    {
      actor: "Masami Nagasawa",
      role: "Makoto Aoyama",
      description: "Top meteorologist tracking Ghidorah's atmospheric and electromagnetic turbulence"
    },
    {
      actor: "Jun Kunimura",
      role: "Defense Minister",
      description: "Senior government official overseeing civilian-military coordination against the titans"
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
  videos: [
    {
      title: "Godzilla Minus Zero - Official Main Trailer",
      url: "https://www.youtube.com/watch?v=kw0YhiqOPFg",
      youtubeId: "kw0YhiqOPFg"
    },
    {
      title: "Godzilla Minus Zero - Official Teaser Trailer",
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
      label: "Book Tickets on BookMyShow"
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/godzilla-minus-zero-movie-tickets-MV219297?srsltid=AYCX9vLcoOwLvx2aF49HqhNA_K0thvr6yC-IwubQ8fQFLMkHSeFizQt8",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District"
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/godzilla-minus-zero-2026-243973/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango"
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/godzilla-minus-zero-movie-detail-219297",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book Tickets on TicketNew"
    },
    {
      provider: "Cineworld",
      url: "https://www.cineworld.co.uk/films/1000014492-godzilla-minus-zero/",
      icon: "pics/BookngWebSiteLogos/cineworld.png",
      label: "Book Tickets on Cineworld"
    }
  ],
  articles: [
    {
      headline: "Godzilla Minus Zero review – Takashi Yamazaki's grand, visceral kaiju sequel electrifies New York Film Festival",
      url: "https://www.theguardian.com/film/2026/sep/26/godzilla-minus-zero-review-new-york-film-festival",
      author: "The Guardian",
      date: "September 26, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus Zero movie review & film summary (2026) — A breathtaking kaiju clash of titanic proportions",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-zero-toho-film-review-2026",
      author: "Roger Ebert",
      date: "September 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus Zero Roars To Life In Early Reviews For 2026 Sequel",
      url: "https://www.forbes.com/sites/markhughes/2026/10/31/godzilla-minus-zero-roars-to-life-in-early-reviews-for-2026-sequel/",
      author: "Forbes",
      date: "October 31, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "What Is The Best Cinema Format For 'Godzilla Minus Zero'?",
      "url": "https://www.forbes.com/sites/bennyhareven/2026/10/30/what-is-the-best-cinema-format-for-godzilla-minus-zero/",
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
  similar: [
    {
      title: "Godzilla Minus One",
      link: "GodzillaMinusOne.html",
      poster: "pics/Films/GodzillaMinusOne/1.jpg"
    },
    {
      title: "Godzilla vs. Kong",
      link: "GodzillavsKong.html",
      poster: "pics/Films/GodzillavsKong/2.jpg"
    },
    {
      title: "Godzilla: King of the Monsters",
      link: "GodzillaKingoftheMonsters.html",
      poster: "pics/Films/GodzillaKingoftheMonsters/2.jpg"
    },
    {
      title: "Kong: Skull Island",
      link: "KongSkullIsland.html",
      poster: "pics/Films/Kong Skull Island/1.jpg"
    },
    {
      title: "Pacific Rim Uprising",
      link: "PacificRimUprising.html",
      poster: "pics/Films/PacificRimUprising/1.jpg"
    },
    {
      title: "The Meg",
      link: "Meg.html",
      poster: "pics/Films/Meg/1.jpg"
    },
    {
      title: "Jurassic World: Fallen Kingdom",
      link: "JurassicWorldFallenKingdom.html",
      poster: "pics/Films/JurassicWorldFallenKingdom/1.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/Godzilla_Minus_Zero",
  imdb: "https://www.imdb.com/title/tt34384661/",
  filePath: "E:/OakShow/GodzillaMinusZero.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'GodzillaMinusZero' || m.filename === 'GodzillaMinusZero.html');
if (mIndex !== -1) {
  movies[mIndex] = godzillaMinusZeroMovie;
  console.log('Updated existing GodzillaMinusZero entry in movies.json');
} else {
  movies.unshift(godzillaMinusZeroMovie);
  console.log('Inserted new GodzillaMinusZero entry into movies.json');
}

// Update similar arrays in GodzillaMinusOne, GodzillavsKong, GodzillaKingoftheMonsters
movies.forEach(m => {
  if (m.id === 'GodzillaMinusOne' || m.id === 'GodzillavsKong' || m.id === 'GodzillaKingoftheMonsters') {
    if (!Array.isArray(m.similar)) m.similar = [];
    const hasMinusZero = m.similar.some(s => s.link === 'GodzillaMinusZero.html');
    if (!hasMinusZero) {
      m.similar.unshift({
        title: "Godzilla Minus Zero",
        link: "GodzillaMinusZero.html",
        poster: "pics/Films/GodzillaMinusZero/1.jpg"
      });
      console.log(`Updated similar in ${m.id} to link to GodzillaMinusZero.html`);
    }
  }
});

fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Saved movies.json (${movies.length} total entries).`);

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
  poster: "pics/Films/GodzillaMinusZero/1.jpg",
  score: 8,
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
  searchIndex[sIdx] = searchItem;
} else {
  searchIndex.unshift(searchItem);
}
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = [
  {
    movieId: "GodzillaMinusZero",
    movieTitle: "Godzilla Minus Zero",
    title: "Godzilla Minus Zero review – Takashi Yamazaki's grand, visceral kaiju sequel electrifies New York Film Festival",
    source: "The Guardian",
    date: "September 26, 2026",
    url: "https://www.theguardian.com/film/2026/sep/26/godzilla-minus-zero-review-new-york-film-festival",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusZero",
    movieTitle: "Godzilla Minus Zero",
    title: "Godzilla Minus Zero movie review & film summary (2026) — A breathtaking kaiju clash of titanic proportions",
    source: "Roger Ebert",
    date: "September 2026",
    url: "https://www.rogerebert.com/reviews/godzilla-minus-zero-toho-film-review-2026",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusZero",
    movieTitle: "Godzilla Minus Zero",
    title: "Godzilla Minus Zero Roars To Life In Early Reviews For 2026 Sequel",
    source: "Forbes",
    date: "October 31, 2026",
    url: "https://www.forbes.com/sites/markhughes/2026/10/31/godzilla-minus-zero-roars-to-life-in-early-reviews-for-2026-sequel/",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusZero",
    movieTitle: "Godzilla Minus Zero",
    title: "What Is The Best Cinema Format For 'Godzilla Minus Zero'?",
    source: "Forbes",
    date: "October 30, 2026",
    url: "https://www.forbes.com/sites/bennyhareven/2026/10/30/what-is-the-best-cinema-format-for-godzilla-minus-zero/",
    category: "International Cinema"
  },
  {
    movieId: "GodzillaMinusZero",
    movieTitle: "Godzilla Minus Zero",
    title: "Godzilla Minus Zero Crashes Tokyo Film Festival with Ryunosuke Kamiki & Minami Hamabe",
    source: "The Hollywood Reporter",
    date: "October 2026",
    url: "https://www.hollywoodreporter.com/movies/movie-news/godzilla-minus-zero-crashes-tokyo-film-festival-ryunosuke-kamiki-minami-hamabe-1236744328/",
    category: "International Cinema"
  }
];

newsToAdd.forEach((n, idx) => {
  const fIdx = news.findIndex(item => item.url === n.url);
  const newsObj = {
    id: `godzilla-minus-zero-news-${idx + 1}`,
    ...n
  };
  if (fIdx !== -1) {
    news[fIdx] = newsObj;
  } else {
    news.unshift(newsObj);
  }
});
fs.writeFileSync(newsPath, JSON.stringify(news, null, 2), 'utf8');
console.log(`Saved news.json (${news.length} total entries).`);

// 5. Generate GodzillaMinusZero.html template
let jsBundle = '/assets/index-Bk1qsU5G.js';
let cssBundle = '/assets/index-B556zamZ.css';

const distIndexPath = path.join(rootDir, 'dist', 'index.html');
if (fs.existsSync(distIndexPath)) {
  const distHtml = fs.readFileSync(distIndexPath, 'utf8');
  const jsMatch = distHtml.match(/src="(\/assets\/index-[^"]+\.js)"/);
  const cssMatch = distHtml.match(/href="(\/assets\/index-[^"]+\.css)"/);
  if (jsMatch) jsBundle = jsMatch[1];
  if (cssMatch) cssBundle = cssMatch[1];
}

const htmlTemplate = `<!DOCTYPE html>
<html lang="en" data-theme="light" style="color-scheme: light;">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#ffffff" id="theme-color-meta" />
  <meta name="color-scheme" content="light dark" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <link rel="icon" type="image/x-icon" href="/favicon.ico?v=oakshow3" />
  <link rel="icon" type="image/png" sizes="300x300" href="/favicon.png?v=oakshow3" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png?v=oakshow3" />
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png?v=oakshow3" />
  <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico?v=oakshow3" />
  <link rel="apple-touch-icon" sizes="180x180" href="/favicon.png?v=oakshow3" />
  <script>
    (function() {
      try {
        var isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || (window.innerWidth && window.innerWidth <= 768);
        var savedTheme = localStorage.getItem('oakshow_theme_v3') || localStorage.getItem('oakshow_theme_v2') || localStorage.getItem('oakshow_theme');
        if (!localStorage.getItem('oakshow_theme_v3')) {
          savedTheme = isMobile ? 'dark' : 'light';
          localStorage.setItem('oakshow_theme_v3', savedTheme);
        }
        var t = (savedTheme === 'dark') ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', t);
        document.documentElement.style.colorScheme = t;

        // Immediately sync mobile browser theme-color status bar before initial paint
        var themeColor = (t === 'dark') ? '#030813' : '#ffffff';
        var metaTheme = document.getElementById('theme-color-meta') || document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
          metaTheme.setAttribute('content', themeColor);
        }

        // Synchronously derive and set initial document.title before Analytics loads
        var path = window.location.pathname || '';
        var rawSlug = path.replace(/^\\/+|\\.html$/gi, '').replace(/^(movies|series|films)\\//i, '');
        if (rawSlug && rawSlug !== 'index' && rawSlug !== 'home' && rawSlug !== 'discover') {
          var readable = rawSlug.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ');
          document.title = readable + ' (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow';
        }
      } catch(e) {}
    })();
  </script>
  <style>
    noscript {
      display: none !important;
    }
    /* Hide Firebase Auth background iframe and prevent it from rendering a white bar or top scroll offset on mobile dark theme */
    iframe[src*="firebaseapp.com"],
    iframe[src*="/__/auth/"],
    iframe[id^="I0_"],
    iframe[name^="I0"],
    iframe[ng-non-bindable] {
      position: fixed !important;
      top: -9999px !important;
      left: -9999px !important;
      width: 0 !important;
      height: 0 !important;
      border: 0 !important;
      outline: none !important;
      opacity: 0 !important;
      pointer-events: none !important;
      visibility: hidden !important;
      clip: rect(0, 0, 0, 0) !important;
      clip-path: inset(50%) !important;
      background: transparent !important;
      color-scheme: dark !important;
      z-index: -99999 !important;
    }
  </style>
  
  <title>Godzilla Minus Zero (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow</title>
  <meta name="description" content="Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel." />
  <meta name="keywords" content="OakShow, movie reviews, ratings, cinema, Hollywood, Bollywood, Tollywood, Mollywood, Kollywood, upcoming movies, release calendar, critic reviews, showtimes, BookMyShow" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="https://oakshow.in/GodzillaMinusZero.html" />
  
  <!-- OpenGraph Metadata -->
  <meta property="og:site_name" content="OakShow" />
  <meta property="og:title" content="Godzilla Minus Zero (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta property="og:description" content="Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel." />
  <meta property="og:type" content="video.movie" />
  <meta property="og:url" content="https://oakshow.in/GodzillaMinusZero.html" />
  <meta property="og:image" content="https://oakshow.in/pics/Films/GodzillaMinusZero/2.jpg" />

  <!-- Twitter Card Metadata -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@OakShow" />
  <meta name="twitter:creator" content="@OakShow" />
  <meta name="twitter:title" content="Godzilla Minus Zero (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta name="twitter:description" content="Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel." />
  <meta name="twitter:image" content="https://oakshow.in/pics/Films/GodzillaMinusZero/2.jpg" />

  <!-- Schema.org JSON-LD Organization Data -->
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Movie",
  "name": "Godzilla Minus Zero",
  "description": "Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel.",
  "image": "https://oakshow.in/pics/Films/GodzillaMinusZero/2.jpg",
  "url": "https://oakshow.in/GodzillaMinusZero.html",
  "datePublished": "November 3, 2026",
  "director": {
    "@type": "Person",
    "name": "Takashi Yamazaki"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "8/10",
    "bestRating": "10",
    "ratingCount": "100"
  }
}
</script>

  <!-- Google Fonts: Outfit & Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-K686R3P');</script>
  <!-- End Google Tag Manager -->

  <!-- Google Analytics (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=UA-77818206-1"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'UA-77818206-1', {
      send_page_view: false
    });
  </script>
  <!-- Legacy Google Analytics ga() support -->
  <script>
    (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
    (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
    m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
    })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');
    ga('create', 'UA-77818206-1', 'auto');
  </script>
  <script type="module" crossorigin src="${jsBundle}"></script>
  <link rel="stylesheet" crossorigin href="${cssBundle}">
</head>
<body>
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K686R3P"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <div id="root">
    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;background:#030813;color:#e2e8f0;font-family:system-ui,-apple-system,sans-serif;">
      <div style="width:48px;height:48px;border:3px solid rgba(56,189,248,0.2);border-top-color:#38bdf8;border-radius:50%;animation:oak-spin 0.8s linear infinite;margin-bottom:16px;"></div>
      <div style="font-size:1.15rem;font-weight:700;letter-spacing:0.06em;color:#f8fafc;">OAKSHOW</div>
      <div style="font-size:0.8rem;color:#94a3b8;margin-top:6px;">Loading entertainment catalog...</div>
      <style>@keyframes oak-spin{to{transform:rotate(360deg)}}</style>
    </div>
  </div>
<noscript>
<div class="oakshow-crawler-fallback" style="padding:24px;font-family:sans-serif;color:#fff;background:#0d1117;">

      <h1>Godzilla Minus Zero (2026)</h1>
      <p><strong>Director:</strong> Takashi Yamazaki | <strong>Release Date:</strong> November 3, 2026 | <strong>Genre:</strong> Action, Sci-Fi, Monster, Kaiju, Period Drama, Horror | <strong>Language:</strong> Japanese, English</p>
      <p>Set in 1949 post-war Japan, Kōichi Shikishima and the Disaster Response Bureau face an existential aerial nightmare when the golden three-headed dragon King Ghidorah descends from the skies, forcing Godzilla to regenerate and resurface in Takashi Yamazaki's epic IMAX sequel.</p>
      <p><strong>Book Tickets:</strong> <a href="https://in.bookmyshow.com/movies/godzilla-minus-zero/ET00524518" target="_blank" rel="noopener noreferrer">BookMyShow</a> | <a href="https://www.district.in/movies/godzilla-minus-zero-movie-tickets-MV219297?srsltid=AYCX9vLcoOwLvx2aF49HqhNA_K0thvr6yC-IwubQ8fQFLMkHSeFizQt8" target="_blank" rel="noopener noreferrer">District</a> | <a href="https://www.fandango.com/godzilla-minus-zero-2026-243973/movie-overview" target="_blank" rel="noopener noreferrer">Fandango</a> | <a href="https://ticketnew.com/movies/godzilla-minus-zero-movie-detail-219297" target="_blank" rel="noopener noreferrer">TicketNew</a> | <a href="https://www.cineworld.co.uk/films/1000014492-godzilla-minus-zero/" target="_blank" rel="noopener noreferrer">Cineworld</a></p>
      <p><a href="https://oakshow.in/">Explore OakShow Entertainment</a></p>
    
</div>
</noscript>
</body>
</html>`;

fs.writeFileSync(path.join(rootDir, 'GodzillaMinusZero.html'), htmlTemplate, 'utf8');
fs.writeFileSync(path.join(rootDir, 'dist', 'GodzillaMinusZero.html'), htmlTemplate, 'utf8');
console.log('Successfully saved GodzillaMinusZero.html in both root and dist/ directories.');

console.log('=== Finished Successfully Adding Godzilla Minus Zero (2026) ===');
