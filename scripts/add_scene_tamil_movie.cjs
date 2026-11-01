const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');

console.log('=== Adding Scene (2026 Tamil Movie) to OakShow ===');

// 1. Movie Object
const sceneMovie = {
  id: "Scene2026TamilMovie",
  slug: "scene-2026-tamil-movie",
  type: "movie",
  category: "Indian",
  score: null,
  filename: "Scene2026TamilMovie.html",
  fileName: "Scene2026TamilMovie.html",
  aliases: ["Scene2026TamilMovie", "Scene2026", "SceneTamilMovie", "Scene", "Scene.html"],
  title: "Scene",
  metaTitle: "Scene (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  tag: "Suriya, Nazriya & Naslen in Jithu Madhavan's Diwali Crime Action-Comedy",
  tags: [
    "Suriya 47",
    "Jithu Madhavan Directorial Debut in Tamil",
    "Nazriya Nazim Comeback after 12 Years",
    "Sushin Shyam Musical",
    "Diwali 2026 Theatrical Release"
  ],
  description: "Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy.",
  plot: "Years after walking away from an explosive cold case that nearly derailed his career, DSP Inbaraj (Suriya), a fiercely unorthodox, rule-bending police officer with a reputation for unconventional law enforcement, is unexpectedly ordered back to duty by senior command to reopen and crack the unsolved mystery. With internal department politics mounting and time running out, Inbaraj cannot rely on traditional police protocol. Instead, he is assigned a dysfunctional and chaotic squad of misfits, including sharp-witted investigator Maya (Nazriya Nazim), returning to active service, and veteran eccentric colleagues.\n\nAs the reopened inquiry delves deep into Chennai's criminal underbelly and high-level corruption networks, Inbaraj discovers that what initially appeared to be an isolated crime is tied to Eeswaran (Naslen), a seemingly innocent, mild-mannered young man who operates as a lethal, unpredictable mastermind pulling strings behind the scenes. Balancing high-octane vehicular chases, explosive confrontations, and hilarious workplace chaos, Inbaraj and his troublesome unit must outsmart Eeswaran's intricate traps and deliver justice on their own raucous terms.",
  language: "Tamil",
  releaseDate: "November 6, 2026",
  year: "2026",
  status: "upcoming",
  genre: "Crime, Action, Comedy, Thriller",
  duration: "2hr 29min",
  certificate: "U/A 13+",
  director: "Jithu Madhavan",
  writer: "Jithu Madhavan",
  dialogues: "Dravid Selvam",
  producers: "Suriya, Jyothika, Jaishree Damodaran",
  productionCompanies: "2D Entertainment, Zhagaram Studios",
  distributor: "Sakthi Film Factory (Tamil Nadu), Sree Gokulam Movies (Kerala), Phars Film (Overseas)",
  distributors: "Sakthi Film Factory, Sree Gokulam Movies, M Movies, NVR Cinema, Phars Film, York Cinemas, Ahimsa Entertainment",
  cinematography: "Vineeth Augustian",
  editing: "Ajmal Sabu",
  musicDirector: "Sushin Shyam",
  budget: "₹22 Crore (Production Budget) / Estimated ₹60–75 Crore Total",
  boxOffice: {
    budget: "₹22 Crore (Production Budget) / Estimated ₹60–75 Crore Total",
    worldwideGross: "Awaiting Theatrical Release (Advance Bookings Open / Scheduled Diwali, November 06, 2026)",
    domesticGross: "Advance Theatrical Bookings Open Across Tamil Nadu, Kerala, Karnataka & All-India",
    overseasGross: "Advance Bookings Open Across GCC, North America, UK, Europe & Southeast Asia",
    openingWeekend: "Tracking Massive Festive Diwali Opening across 1,500+ Worldwide Screens",
    verdict: "Upcoming Diwali Tentpole / Advance Theatrical Bookings Live",
    rank: "Suriya 47 & High-Profile Diwali 2026 Kollywood Release",
    lastUpdated: "November 2026",
    source: "Wikipedia, IMDb, 2D Entertainment, Sacnilk & Trade Reports"
  },
  poster: "pics/Films/Scene2026TamilMovie/1.jpeg",
  banner: "pics/Films/Scene2026TamilMovie/2.jpeg",
  gallery: [
    {
      src: "pics/Films/Scene2026TamilMovie/1.jpeg",
      alt: "Scene Official Theatrical Poster"
    },
    {
      src: "pics/Films/Scene2026TamilMovie/2.jpeg",
      alt: "Scene Official Widescreen Key Art Banner"
    }
  ],
  ratings: [],
  awards: [],
  cast: [
    {
      actor: "Suriya",
      role: "DSP Inbaraj",
      description: "A fiercely unconventional and rebellious police officer assigned to solve an old cold case"
    },
    {
      actor: "Naslen",
      role: "Eeswaran",
      description: "The deceptive, unpredictable antagonist clashing with Inbaraj's unit in his Tamil cinema debut"
    },
    {
      actor: "Nazriya Nazim",
      role: "Maya",
      description: "An astute investigator and Inbaraj's trusted ally, marking her return to Tamil cinema after 12 years"
    },
    {
      actor: "John Vijay",
      role: "Police Inspector",
      description: "Veteran officer caught in the chaos of Inbaraj's reopened investigation"
    },
    {
      actor: "Anandaraj",
      role: "Senior Police Officer",
      description: "High-ranking department official handling Inbaraj's insubordination"
    },
    {
      actor: "Lal",
      role: "Key Mentor / Underground Figure",
      description: "Influential figure tied to the long-standing cold case"
    },
    {
      actor: "Rajpriyan",
      role: "Squad Member",
      description: "Member of Inbaraj's troublesome investigative team"
    }
  ],
  videos: [
    {
      title: "Scene - Official Trailer | Suriya | Jithu Madhavan | Sushin Shyam",
      url: "https://www.youtube.com/watch?v=LM4ByXufv2w",
      youtubeId: "LM4ByXufv2w"
    },
    {
      title: "Scene - Official Title Teaser | Suriya | Jithu Madhavan",
      url: "https://www.youtube.com/watch?v=_nuRAflabx8",
      youtubeId: "_nuRAflabx8"
    },
    {
      title: "Aathi Iva Yarraa - Video Song | Scene | Sushin Shyam | Suriya",
      url: "https://www.youtube.com/watch?v=bN1t-9ZH-uU",
      youtubeId: "bN1t-9ZH-uU"
    },
    {
      title: "Aeroplane - Video Song | Scene | Sushin Shyam | Suriya | Nazriya",
      url: "https://www.youtube.com/watch?v=jturxcajQgg",
      youtubeId: "jturxcajQgg"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=LM4ByXufv2w",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/album/1Tq4bECjlYSZPEjsjU07eS",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to Scene Album on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/us/album/scenuke-scene-from-scene-single/6810231340",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to Scene Soundtrack on Apple Music"
    },
    {
      provider: "JioSaavn",
      url: "https://www.jiosaavn.com/album/scenuke-scene-from-scene/vtaSvioi6nU_",
      icon: "pics/MusicWebsiteLogos/saavn.png",
      label: "Listen to Scene Soundtrack on JioSaavn"
    }
  ],
  watchOnline: [],
  bookings: [
    {
      provider: "BookMyShow",
      url: "https://in.bookmyshow.com/movies/mumbai/scene/ET00516631",
      icon: "pics/BookngWebSiteLogos/book-my-show.png",
      label: "Book Tickets on BookMyShow"
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/scene-movie-tickets-MV233181?srsltid=AYCX9vLV3JPtUCBgp2IsCDmXohhBEsNNnTzmaw-UFMEY08xziDGQcf7z",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District"
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/scene-2026-248114/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango"
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/scene-movie-detail-233181",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book Tickets on TicketNew"
    }
  ],
  articles: [
    {
      headline: "Scene vs OM Chapter 1: Suriya thanks Dhanush for avoiding box office clash, asks fans if he should retain the 'Scene' title",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/scene-vs-om-chapter-1-suriya-thanks-dhanush-for-avoiding-box-office-clash-asks-fans-if-he-should-retain-the-one-title/articleshow/135415842.cms",
      author: "The Times of India",
      date: "October 2026",
      section: "News"
    },
    {
      headline: "Nazriya Nazim makes Tamil cinema comeback after 12 years with Suriya in Scene",
      url: "https://english.mathrubhumi.com/movies-music/regional/nazriya-nazim-tamil-cinema-comeback-after-12-years-reason-suriya-scene-movie-ow2kjicn",
      author: "Mathrubhumi",
      date: "October 2026",
      section: "News"
    },
    {
      headline: "Naslen says his Scene role is not evil and acting with Suriya scared him",
      url: "https://www.cinemaexpress.com/tamil/news/2026/Oct/31/naslen-says-his-scene-role-is-not-evil-and-acting-with-suriya-scared-him",
      author: "Cinema Express",
      date: "October 31, 2026",
      section: "News"
    },
    {
      headline: "Jithu Madhavan reveals how Suriya replaced Fahadh Faasil in Scene, shares why Naslen was chosen as antagonist",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/jithu-madhavan-reveals-how-suriya-replaced-fahadh-faasil-in-scene-shares-why-naslen-was-chosen-as-the-antagonist/articleshow/135306607.cms",
      author: "The Times of India",
      date: "October 2026",
      section: "News"
    }
  ],
  similar: [
    {
      title: "Soorarai Pottru",
      link: "SooraraiPottru.html",
      poster: "pics/Films/SooraraiPottru/2.jpg"
    },
    {
      title: "Si3/Singam 3",
      link: "Singam3.html",
      poster: "pics/Films/Singam%203/1.jpg"
    },
    {
      title: "Kaithi",
      link: "Kaithi.html",
      poster: "pics/Films/Kaithi/2.jpg"
    },
    {
      title: "Jailer 2",
      link: "Jailer2.html",
      poster: "pics/Films/Jailer2/1.jpeg"
    },
    {
      title: "Vikram Vedha",
      link: "VikramVedha.html",
      poster: "pics/Films/VikramVedha/1.jpg"
    },
    {
      title: "Kadaikutty Singam",
      link: "KadaikuttySingam.html",
      poster: "pics/Films/KadaikuttySingam/1.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/Scene_(2026_film)",
  imdb: "https://www.imdb.com/title/tt38192494/",
  filePath: "E:/OakShow/Scene2026TamilMovie.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'Scene2026TamilMovie' || m.filename === 'Scene2026TamilMovie.html');
if (mIndex !== -1) {
  movies[mIndex] = sceneMovie;
  console.log('Updated existing Scene2026TamilMovie in movies.json');
} else {
  movies.unshift(sceneMovie);
  console.log('Inserted new Scene2026TamilMovie in movies.json');
}
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Saved movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "Scene2026TamilMovie",
  slug: "scene-2026-tamil-movie",
  title: "Scene",
  type: "movie",
  category: "Indian",
  year: "2026",
  genre: "Crime, Action, Comedy, Thriller",
  language: "Tamil",
  poster: "pics/Films/Scene2026TamilMovie/1.jpeg",
  score: null,
  filename: "Scene2026TamilMovie.html",
  fileName: "Scene2026TamilMovie.html",
  releaseDate: "November 6, 2026",
  status: "upcoming",
  director: "Jithu Madhavan",
  url: "Scene2026TamilMovie.html",
  ratings: []
};

const sIdx = searchIndex.findIndex(s => s.id === 'Scene2026TamilMovie' || s.url === 'Scene2026TamilMovie.html');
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
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Scene vs OM Chapter 1: Suriya thanks Dhanush for avoiding box office clash, asks fans if he should retain the 'Scene' title",
    source: "The Times of India",
    date: "October 2026",
    url: "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/scene-vs-om-chapter-1-suriya-thanks-dhanush-for-avoiding-box-office-clash-asks-fans-if-he-should-retain-the-one-title/articleshow/135415842.cms",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Nazriya Nazim makes Tamil cinema comeback after 12 years with Suriya in Scene",
    source: "Mathrubhumi",
    date: "October 2026",
    url: "https://english.mathrubhumi.com/movies-music/regional/nazriya-nazim-tamil-cinema-comeback-after-12-years-reason-suriya-scene-movie-ow2kjicn",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Naslen says his Scene role is not evil and acting with Suriya scared him",
    source: "Cinema Express",
    date: "October 31, 2026",
    url: "https://www.cinemaexpress.com/tamil/news/2026/Oct/31/naslen-says-his-scene-role-is-not-evil-and-acting-with-suriya-scared-him",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Jithu Madhavan reveals how Suriya replaced Fahadh Faasil in Scene, shares why Naslen was chosen as antagonist",
    source: "The Times of India",
    date: "October 2026",
    url: "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/jithu-madhavan-reveals-how-suriya-replaced-fahadh-faasil-in-scene-shares-why-naslen-was-chosen-as-the-antagonist/articleshow/135306607.cms",
    category: "Kollywood"
  }
];

newsToAdd.forEach((n, idx) => {
  const fIdx = news.findIndex(item => item.url === n.url);
  const newsObj = {
    id: `scene2026-news-${idx + 1}`,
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

// 5. Ensure images in directories
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'Scene2026TamilMovie');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'Scene2026TamilMovie');
const picsSceneDir = path.join(rootDir, 'pics', 'Scene2026TamilMovie');
const distPicsSceneDir = path.join(rootDir, 'dist', 'pics', 'Scene2026TamilMovie');

[srcPicsDir, distPicsFilmsDir, picsSceneDir, distPicsSceneDir].forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    const sFile = path.join(srcPicsDir, f);
    fs.copyFileSync(sFile, path.join(distPicsFilmsDir, f));
    fs.copyFileSync(sFile, path.join(picsSceneDir, f));
    fs.copyFileSync(sFile, path.join(distPicsSceneDir, f));

    // Also copy .jpeg as .jpg for cross compatibility
    if (f.endsWith('.jpeg')) {
      const jpgName = f.replace('.jpeg', '.jpg');
      fs.copyFileSync(sFile, path.join(srcPicsDir, jpgName));
      fs.copyFileSync(sFile, path.join(distPicsFilmsDir, jpgName));
      fs.copyFileSync(sFile, path.join(picsSceneDir, jpgName));
      fs.copyFileSync(sFile, path.join(distPicsSceneDir, jpgName));
    }
  }
  console.log(`Synchronized all images for Scene2026TamilMovie.`);
}

// 6. Generate Scene2026TamilMovie.html template
let jsBundle = '/assets/index-Bjyem4lZ.js';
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
  
  <title>Scene (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow</title>
  <meta name="description" content="Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy." />
  <meta name="keywords" content="OakShow, movie reviews, ratings, cinema, Hollywood, Bollywood, Tollywood, Mollywood, Kollywood, upcoming movies, release calendar, critic reviews, showtimes, BookMyShow" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="https://oakshow.in/Scene2026TamilMovie.html" />
  
  <!-- OpenGraph Metadata -->
  <meta property="og:site_name" content="OakShow" />
  <meta property="og:title" content="Scene (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta property="og:description" content="Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy." />
  <meta property="og:type" content="video.movie" />
  <meta property="og:url" content="https://oakshow.in/Scene2026TamilMovie.html" />
  <meta property="og:image" content="https://oakshow.in/pics/Films/Scene2026TamilMovie/2.jpeg" />

  <!-- Twitter Card Metadata -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@OakShow" />
  <meta name="twitter:creator" content="@OakShow" />
  <meta name="twitter:title" content="Scene (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta name="twitter:description" content="Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy." />
  <meta name="twitter:image" content="https://oakshow.in/pics/Films/Scene2026TamilMovie/2.jpeg" />

  <!-- Schema.org JSON-LD Organization Data -->
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Movie",
  "name": "Scene",
  "description": "Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy.",
  "image": "https://oakshow.in/pics/Films/Scene2026TamilMovie/2.jpeg",
  "url": "https://oakshow.in/Scene2026TamilMovie.html",
  "datePublished": "November 6, 2026",
  "director": {
    "@type": "Person",
    "name": "Jithu Madhavan"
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

      <h1>Scene (2026)</h1>
      <p><strong>Director:</strong> Jithu Madhavan | <strong>Release Date:</strong> November 6, 2026 | <strong>Genre:</strong> Crime, Action, Comedy, Thriller | <strong>Language:</strong> Tamil</p>
      <p>Inbaraj, an unconventional and rebellious DSP, is forced to reopen a high-stakes cold case left unsolved years ago, leading a chaotic and eccentric investigative team into a collision course with a deceptive criminal mastermind in Jithu Madhavan's crime action-comedy.</p>
      
      <p><strong>Book Tickets:</strong> <a href="https://in.bookmyshow.com/movies/mumbai/scene/ET00516631" target="_blank" rel="noopener noreferrer">Book Tickets on BookMyShow</a> | <a href="https://www.district.in/movies/scene-movie-tickets-MV233181?srsltid=AYCX9vLV3JPtUCBgp2IsCDmXohhBEsNNnTzmaw-UFMEY08xziDGQcf7z" target="_blank" rel="noopener noreferrer">Book Tickets on District</a> | <a href="https://www.fandango.com/scene-2026-248114/movie-overview" target="_blank" rel="noopener noreferrer">Book Tickets on Fandango</a> | <a href="https://ticketnew.com/movies/scene-movie-detail-233181" target="_blank" rel="noopener noreferrer">Book Tickets on TicketNew</a></p>
      <p><a href="https://oakshow.in/">Explore OakShow Entertainment</a></p>
    
</div>
</noscript>
</body>
</html>`;

fs.writeFileSync(path.join(rootDir, 'Scene2026TamilMovie.html'), htmlTemplate, 'utf8');
fs.writeFileSync(path.join(rootDir, 'dist', 'Scene2026TamilMovie.html'), htmlTemplate, 'utf8');
console.log('Successfully saved Scene2026TamilMovie.html in both root and dist/ directories.');

console.log('=== Finished Successfully Adding Scene (2026 Tamil Movie) ===');
