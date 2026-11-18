const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log('=== Updating Scene (2026 Tamil Movie) as Released in OakShow ===');

// 1. Movie Object
const sceneMovie = {
  id: "Scene2026TamilMovie",
  slug: "scene-2026-tamil-movie",
  type: "movie",
  category: "Indian",
  score: 8.0,
  filename: "Scene2026TamilMovie.html",
  fileName: "Scene2026TamilMovie.html",
  aliases: ["Scene2026TamilMovie", "Scene2026", "SceneTamilMovie", "Scene", "Scene.html"],
  title: "Scene",
  metaTitle: "Scene (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "DSP Inbaraj, an eccentric and celebrated police officer secretly grappling with progressive vision loss, is forced to reopen a notorious serial killer case alongside his house helper Maya and his quirky parents to track down a cold, methodical contract killer.",
  plot: "DSP Inbaraj \"Inba\" (Suriya), a celebrated and eccentric police officer in Chennai, attempts to resign due to burnout and a closely guarded secret: his vision has progressively deteriorated over five years, leaving him with only 10% eyesight. His superiors refuse his resignation due to his unmatched investigative skills, which he cleverly masks. When a new murder mimics the signature style of the imprisoned \"Perfume Killer\" Victor, Victor reveals during a prison visit that he knows Inba is visually impaired. Shaken and determined to catch the culprit before his secret is exposed, Inba takes up the unofficial investigation.\n\nBehind the copycat murders is Eeswaran (Naslen), a cold, methodical contract killer who treats murder with chilling procedural indifference and disguises high-profile hits using the Perfume Killer's old modus operandi. To track down Eeswaran, Inba forms an unconventional, dysfunctional team with Maya (Nazriya Nazim), his house helper who acts as his vital \"eyes,\" and his own eccentric parents—a forensic expert and a criminal profiler—resulting in a wildly funny, dark cat-and-mouse investigative thriller.",
  language: "Tamil",
  releaseDate: "November 6, 2026",
  year: "2026",
  status: "released",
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
  budget: "₹30 crore",
  boxOffice: {
    budget: "₹30 crore",
    worldwideGross: "₹247.85–252.76 crore",
    indiaGross: "₹160–167 crore",
    overseasGross: "₹85–86 crore",
    verdict: "Commercial Success",
    lastUpdated: "November 2026",
    source: "Wikipedia / Sacnilk / Koimoi / The Economic Times"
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
  ratings: [
    {
      source: "OakShow",
      score: "8/10",
      url: "https://oakshow.in/Scene2026TamilMovie.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png"
    },
    {
      source: "IMDb",
      score: "8.2/10",
      url: "https://www.imdb.com/title/tt38192494/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "Times of India",
      score: "4/5",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movie-reviews/scene/movie-review/135594643.cms",
      icon: "pics/RatingSiteLogos/times-of-india.ico"
    },
    {
      source: "Hindustan Times",
      score: "3.5/5",
      url: "https://www.hindustantimes.com/entertainment/tamil-cinema/scene-movie-review-jithu-madhavan-follow-up-aavesham-unserious-hero-esque-film-suriya-nazriya-nazim-naslen-101793953191346.html",
      icon: "pics/RatingSiteLogos/hindustan-times.png"
    },
    {
      source: "The Indian Express",
      score: "3.5/5",
      url: "https://indianexpress.com/article/entertainment/movie-review/scene-movie-review-suriya-wild-funny-dark-roller-coaster-10953104/",
      icon: "pics/RatingSiteLogos/indian-express.png"
    },
    {
      source: "India Today",
      score: "3.5/5",
      url: "https://www.indiatoday.in/movies/reviews/story/scene-movie-review-suriya-jithu-madhavan-nazriya-naslen-serial-killer-thriller-3033500-2026-11-06",
      icon: "pics/RatingSiteLogos/india-today.ico"
    },
    {
      source: "NDTV",
      score: "3.5/5",
      url: "https://www.ndtv.com/entertainment/scene-review-suriyas-eccentric-cop-avatar-is-a-total-delight-3-5-stars-12291889",
      icon: "pics/RatingSiteLogos/ndtv.ico"
    },
    {
      source: "Rediff",
      score: "3/5",
      url: "https://www.rediff.com/movies/review/suriyas-scene-review-jithu-madhavan-delivers-engaging-investigative-thriller/20261106.htm",
      icon: "pics/RatingSiteLogos/rediff.png"
    }
  ],
  awards: [],
  cast: [
    {
      actor: "Suriya",
      role: "DSP Inbaraj (Inba)",
      description: "An eccentric, celebrated police officer secretly grappling with progressive vision loss while reopening a serial killer case"
    },
    {
      actor: "Naslen",
      role: "Eeswaran",
      description: "A cold, methodical contract killer who disguises hits using the Perfume Killer's modus operandi"
    },
    {
      actor: "Nazriya Nazim",
      role: "Maya",
      description: "Inbaraj's astute house helper who serves as his vital 'eyes' during the investigation"
    },
    {
      actor: "Anandaraj",
      role: "Senior Police Officer",
      description: "High-ranking police department official"
    },
    {
      actor: "Lal",
      role: "Key Role",
      description: "Veteran investigator / key figure in the case"
    },
    {
      actor: "Rajpriyan",
      role: "Squad Member",
      description: "Member of Inbaraj's investigative team"
    },
    {
      actor: "Suresh Mathiyalagan",
      role: "Supporting Role",
      description: "Supporting role in the investigation"
    },
    {
      actor: "Gajaraj",
      role: "Supporting Role",
      description: "Supporting role"
    },
    {
      actor: "John Vijay",
      role: "Police Inspector",
      description: "Veteran officer caught in the chaos of Inbaraj's reopened investigation"
    }
  ],
  trailers: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=LM4ByXufv2w",
      embedUrl: "https://www.youtube-nocookie.com/embed/LM4ByXufv2w",
      youtubeId: "LM4ByXufv2w",
      type: "Trailer"
    },
    {
      title: "Teaser",
      url: "https://www.youtube.com/watch?v=_nuRAflabx8",
      embedUrl: "https://www.youtube-nocookie.com/embed/_nuRAflabx8",
      youtubeId: "_nuRAflabx8",
      type: "Teaser"
    },
    {
      title: "Song 1: Aathi Iva Yarraa",
      url: "https://www.youtube.com/watch?v=bN1t-9ZH-uU",
      embedUrl: "https://www.youtube-nocookie.com/embed/bN1t-9ZH-uU",
      youtubeId: "bN1t-9ZH-uU",
      type: "Song"
    },
    {
      title: "Song 2: Aeroplane",
      url: "https://www.youtube.com/watch?v=jturxcajQgg",
      embedUrl: "https://www.youtube-nocookie.com/embed/jturxcajQgg",
      youtubeId: "jturxcajQgg",
      type: "Song"
    }
  ],
  videos: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=LM4ByXufv2w",
      youtubeId: "LM4ByXufv2w"
    },
    {
      title: "Teaser",
      url: "https://www.youtube.com/watch?v=_nuRAflabx8",
      youtubeId: "_nuRAflabx8"
    },
    {
      title: "Song 1: Aathi Iva Yarraa",
      url: "https://www.youtube.com/watch?v=bN1t-9ZH-uU",
      youtubeId: "bN1t-9ZH-uU"
    },
    {
      title: "Song 2: Aeroplane",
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
      label: "Book Tickets on BookMyShow",
      rank: 1
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/scene-movie-tickets-MV233181?srsltid=AYCX9vLV3JPtUCBgp2IsCDmXohhBEsNNnTzmaw-UFMEY08xziDGQcf7z",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District",
      rank: 2
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/scene-movie-detail-233181",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book Tickets on TicketNew",
      rank: 3
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/scene-2026-248114/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango",
      rank: 4
    }
  ],
  articles: [
    {
      headline: "Scene Movie Review: Jithu Madhavan's follow-up to Aavesham is an unserious, hero-esque crime comedy where Suriya, Nazriya Nazim and Naslen shine",
      url: "https://www.hindustantimes.com/entertainment/tamil-cinema/scene-movie-review-jithu-madhavan-follow-up-aavesham-unserious-hero-esque-film-suriya-nazriya-nazim-naslen-101793953191346.html",
      author: "Hindustan Times",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Scene movie review: Suriya leads a wild, funny, dark roller-coaster",
      url: "https://indianexpress.com/article/entertainment/movie-review/scene-movie-review-suriya-wild-funny-dark-roller-coaster-10953104/",
      author: "The Indian Express",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Scene Movie Review: Suriya, Jithu Madhavan, Nazriya and Naslen deliver a wildly entertaining serial-killer thriller",
      url: "https://www.indiatoday.in/movies/reviews/story/scene-movie-review-suriya-jithu-madhavan-nazriya-naslen-serial-killer-thriller-3033500-2026-11-06",
      author: "India Today",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Scene Review: Suriya's Eccentric Cop Avatar Is A Total Delight",
      url: "https://www.ndtv.com/entertainment/scene-review-suriyas-eccentric-cop-avatar-is-a-total-delight-3-5-stars-12291889",
      author: "NDTV",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Suriya's Scene Review: Jithu Madhavan delivers an engaging investigative thriller",
      url: "https://www.rediff.com/movies/review/suriyas-scene-review-jithu-madhavan-delivers-engaging-investigative-thriller/20261106.htm",
      author: "Rediff",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Scene Movie Review: Suriya and Jithu Madhavan strike gold with a quirky, high-energy dark comedy thriller",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movie-reviews/scene/movie-review/135594643.cms",
      author: "The Times of India",
      date: "November 6, 2026",
      section: "Critic Reviews"
    },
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

// Also ensure Jailer2 does not have extra top tags if any were added
const j2Idx = movies.findIndex(m => m.id === 'Jailer2' || m.filename === 'Jailer2.html');
if (j2Idx !== -1) {
  delete movies[j2Idx].tag;
  delete movies[j2Idx].tags;
}

const mIndex = movies.findIndex(m => m.id === 'Scene2026TamilMovie' || m.filename === 'Scene2026TamilMovie.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(sceneMovie);
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed released Scene2026TamilMovie at index 0 of movies.json (${movies.length} total entries).`);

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
  score: 8.0,
  filename: "Scene2026TamilMovie.html",
  fileName: "Scene2026TamilMovie.html",
  releaseDate: "November 6, 2026",
  status: "released",
  director: "Jithu Madhavan",
  url: "Scene2026TamilMovie.html",
  ratings: sceneMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'Scene2026TamilMovie' || s.url === 'Scene2026TamilMovie.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = [
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Scene Movie Review: Jithu Madhavan's follow-up to Aavesham is an unserious, hero-esque crime comedy where Suriya, Nazriya Nazim and Naslen shine",
    source: "Hindustan Times",
    date: "November 6, 2026",
    url: "https://www.hindustantimes.com/entertainment/tamil-cinema/scene-movie-review-jithu-madhavan-follow-up-aavesham-unserious-hero-esque-film-suriya-nazriya-nazim-naslen-101793953191346.html",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Scene movie review: Suriya leads a wild, funny, dark roller-coaster",
    source: "The Indian Express",
    date: "November 6, 2026",
    url: "https://indianexpress.com/article/entertainment/movie-review/scene-movie-review-suriya-wild-funny-dark-roller-coaster-10953104/",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Scene Movie Review: Suriya, Jithu Madhavan, Nazriya and Naslen deliver a wildly entertaining serial-killer thriller",
    source: "India Today",
    date: "November 6, 2026",
    url: "https://www.indiatoday.in/movies/reviews/story/scene-movie-review-suriya-jithu-madhavan-nazriya-naslen-serial-killer-thriller-3033500-2026-11-06",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Scene Review: Suriya's Eccentric Cop Avatar Is A Total Delight",
    source: "NDTV",
    date: "November 6, 2026",
    url: "https://www.ndtv.com/entertainment/scene-review-suriyas-eccentric-cop-avatar-is-a-total-delight-3-5-stars-12291889",
    category: "Kollywood"
  },
  {
    movieId: "Scene2026TamilMovie",
    movieTitle: "Scene",
    title: "Suriya's Scene Review: Jithu Madhavan delivers an engaging investigative thriller",
    source: "Rediff",
    date: "November 6, 2026",
    url: "https://www.rediff.com/movies/review/suriyas-scene-review-jithu-madhavan-delivers-engaging-investigative-thriller/20261106.htm",
    category: "Kollywood"
  },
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

// 5. Update releases.json if November 2026 hubs exist
if (fs.existsSync(releasesPath)) {
  let releases = JSON.parse(fs.readFileSync(releasesPath, 'utf8'));
  const releaseHubItem = {
    title: "Scene",
    poster: "pics/Films/Scene2026TamilMovie/1.jpeg",
    alt: "Scene",
    language: "Tamil",
    category: "Indian",
    releaseDate: "November 6, 2026",
    genre: "Crime, Action, Comedy, Thriller",
    status: "released",
    moreLink: "Scene2026TamilMovie.html",
    trailerLink: "https://www.youtube.com/watch?v=LM4ByXufv2w",
    ratings: sceneMovie.ratings.slice(0, 3)
  };

  ['IndianReleases2026November', 'Releases2026November'].forEach(hubId => {
    const hub = releases.find(r => r.id === hubId);
    if (hub && Array.isArray(hub.items)) {
      const exIdx = hub.items.findIndex(it => it.title === 'Scene' || it.moreLink === 'Scene2026TamilMovie.html');
      if (exIdx !== -1) {
        hub.items[exIdx] = releaseHubItem;
      } else {
        hub.items.unshift(releaseHubItem);
      }
      hub.totalItems = hub.items.length;
    }
  });
  fs.writeFileSync(releasesPath, JSON.stringify(releases, null, 2), 'utf8');
}

// 6. Ensure images in directories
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
  }
  console.log('Synchronized all images for Scene2026TamilMovie.');
}

console.log('=== Finished Updating Scene (2026 Tamil Movie) ===');
