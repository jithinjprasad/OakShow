const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log('=== Adding Hail Mary (2026 Malayalam Movie) as Released in OakShow ===');

// 1. Movie Object
const hailMaryMovie = {
  id: "HailMaryMalayalam",
  slug: "hail-mary-malayalam",
  type: "movie",
  category: "Indian",
  score: 6.6,
  filename: "HailMaryMalayalam.html",
  fileName: "HailMaryMalayalam.html",
  aliases: ["HailMaryMalayalam", "HailMary", "hail-mary-malayalam"],
  title: "Hail Mary",
  metaTitle: "Hail Mary (2026 Malayalam Movie) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "Directed by Vishnu Revikumar and based on G. R. Indugopan's story Ambilymol Thirodhanam, an ordinary Kochi school bus driver's quiet life is upended when a 23-year-old cold case from Wayanad resurfaces and puts him under intense suspicion.",
  plot: "Based on G. R. Indugopan's acclaimed story \"Ambilymol Thirodhanam,\" Hail Mary follows Madhuchandran \"Madhu\" (Kunchacko Boban), an ordinary school bus driver in Kochi preparing to begin a peaceful new chapter in life with Annie (Anu Sithara) and her young daughter Hanna. His quiet routine is abruptly shattered when an official summons and a reopened legal inquiry drag him back into a haunting 23-year-old cold case—the unresolved disappearance of a young girl named Maria Theresa in Wayanad.\n\nFinding himself placed under heavy suspicion, Madhu draws upon his sharp eye for detail and understanding of forensic procedures to travel to Wayanad and investigate the decades-old mystery himself. Alongside key figures from the past and present including Sibi (Suraj Venjaramoodu) and Balu (Vinay Forrt), Madhu unearths buried secrets and unexpected twists in his urgent quest to uncover the truth and clear his name.",
  language: "Malayalam",
  releaseDate: "November 26, 2026",
  year: "2026",
  status: "released",
  genre: "Crime, Mystery, Thriller, Drama",
  duration: "2hr 32min",
  certificate: "U/A",
  director: "Vishnu Revikumar",
  writer: "Martin Prakkat, Neeraj Rajan",
  basedOn: "Ambilymol Thirodhanam by G. R. Indugopan",
  producers: "Martin Prakkat, Siby Chavara, Renjith Nair",
  productionCompanies: "Martin Prakkat Films, Green Room Productions",
  cinematography: "Roby Varghese Raj",
  editing: "Chaman Chacko",
  musicDirector: "Jakes Bejoy",
  boxOffice: {
    worldwideGross: "₹14–15 crore (5 Days)",
    openingDay: "₹75–87 lakh (Kerala)",
    indiaGross: "₹6–6.85 crore (Kerala Gross)",
    verdict: "Running in Theatres",
    lastUpdated: "December 2026",
    source: "Wikipedia / Sacnilk / Pinkvilla / The Indian Express"
  },
  poster: "pics/Films/HailMaryMalayalam/1.jpg",
  banner: "pics/Films/HailMaryMalayalam/2.jpg",
  gallery: [
    {
      src: "pics/Films/HailMaryMalayalam/1.jpg",
      alt: "Hail Mary Official Theatrical Poster"
    },
    {
      src: "pics/Films/HailMaryMalayalam/2.jpg",
      alt: "Hail Mary Official Key Art Banner"
    }
  ],
  awards: [],
  ratings: [
    {
      source: "OakShow",
      score: "6.6/10",
      url: "https://oakshow.in/HailMaryMalayalam.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-safe.png"
    },
    {
      source: "IMDb",
      score: "7.7/10",
      url: "https://www.imdb.com/title/tt44090225/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "Rediff",
      score: "3.5/5",
      url: "https://www.rediff.com/movies/review/hail-mary-movie-review-absorbing-thriller/20261127.htm",
      icon: "pics/RatingSiteLogos/rediff.png"
    },
    {
      source: "Times of India",
      score: "3.5/5",
      url: "https://timesofindia.indiatimes.com/entertainment/malayalam/movie-reviews/hail-mary/movie-review/136195855.cms",
      icon: "pics/RatingSiteLogos/times-of-india.ico"
    },
    {
      source: "The Indian Express",
      score: "3/5",
      url: "https://indianexpress.com/article/entertainment/movie-review/hail-mary-movie-review-kunchacko-boban-suraj-venjaramoodu-mystery-loses-steam-midway-10978918/",
      icon: "pics/RatingSiteLogos/indian-express.png"
    },
    {
      source: "India Today",
      score: "3/5",
      url: "https://www.indiatoday.in/movies/reviews/story/hail-mary-review-kunchacko-boban-gripping-thriller-weak-climax-3047952-2026-11-27",
      icon: "pics/RatingSiteLogos/india-today.ico"
    },
    {
      source: "NDTV",
      score: "3/5",
      url: "https://www.ndtv.com/entertainment/hail-mary-review-kunchacko-boban-anchors-a-gripping-23-year-old-cold-case-thriller-3-stars-12384805",
      icon: "pics/RatingSiteLogos/ndtv.ico"
    }
  ],
  cast: [
    {
      actor: "Kunchacko Boban",
      role: "Madhuchandran (Madhu)",
      description: "An ordinary Kochi school bus driver drawn back into a 23-year-old cold case in Wayanad"
    },
    {
      actor: "Suraj Venjaramoodu",
      role: "Sibi",
      description: "Key figure tied to the reopened mystery"
    },
    {
      actor: "Vinay Forrt",
      role: "Balu",
      description: "Key supporting role"
    },
    {
      actor: "Anu Sithara",
      role: "Annie",
      description: "Madhu's partner and mother of Hanna"
    },
    {
      actor: "Suhasini Maniratnam",
      role: "Supporting Role",
      description: "Pivotal supporting role"
    },
    {
      actor: "Jagadish",
      role: "Supporting Role",
      description: "Key supporting role"
    },
    {
      actor: "Hakim Shahjahan",
      role: "Supporting Role",
      description: "Supporting role"
    },
    {
      actor: "Kavya Ramachandran",
      role: "Supporting Role",
      description: "Supporting role"
    }
  ],
  trailers: [],
  videos: [],
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/album/1kOKZxQKr8ANxLFlNRP4Pb",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to Hail Mary Soundtrack on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/us/album/mary-theme-from-hail-mary-single/6831649813",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to Mary Theme on Apple Music"
    },
    {
      provider: "JioSaavn",
      url: "https://www.jiosaavn.com/song/maarivil-chirake-from-hail-mary/P10FViIGAUQ",
      icon: "pics/MusicWebsiteLogos/saavn.png",
      label: "Listen to Maarivil Chirake on JioSaavn"
    }
  ],
  watchOnline: [],
  bookings: [
    {
      provider: "BookMyShow",
      url: "https://in.bookmyshow.com/movies/kozhikode/hail-mary/ET00526356",
      icon: "pics/BookngWebSiteLogos/book-my-show.png",
      label: "Book Tickets on BookMyShow",
      rank: 1
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/hail-mary-movie-tickets-MV238848?srsltid=AY6E963RTauYJeHyMXdWWUlNFyxLkc0DoViSIUdrZ8_--4Wp5rc1URwl",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District",
      rank: 2
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/hail-mary-2026-248684/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango",
      rank: 3
    }
  ],
  articles: [
    {
      headline: "Hail Mary movie review: Kunchacko Boban, Suraj Venjaramoodu mystery loses steam midway",
      url: "https://indianexpress.com/article/entertainment/movie-review/hail-mary-movie-review-kunchacko-boban-suraj-venjaramoodu-mystery-loses-steam-midway-10978918/",
      author: "The Indian Express",
      date: "November 27, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Hail Mary Review: Kunchacko Boban anchors a gripping thriller with a weak climax",
      url: "https://www.indiatoday.in/movies/reviews/story/hail-mary-review-kunchacko-boban-gripping-thriller-weak-climax-3047952-2026-11-27",
      author: "India Today",
      date: "November 27, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Hail Mary Review: Kunchacko Boban Anchors A Gripping 23-Year-Old Cold Case Thriller",
      url: "https://www.ndtv.com/entertainment/hail-mary-review-kunchacko-boban-anchors-a-gripping-23-year-old-cold-case-thriller-3-stars-12384805",
      author: "NDTV",
      date: "November 27, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Hail Mary Movie Review: Absorbing investigative thriller",
      url: "https://www.rediff.com/movies/review/hail-mary-movie-review-absorbing-thriller/20261127.htm",
      author: "Rediff",
      date: "November 27, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Hail Mary Movie Review: Kunchacko Boban and Suraj Venjaramoodu headline an intriguing cold-case mystery",
      url: "https://timesofindia.indiatimes.com/entertainment/malayalam/movie-reviews/hail-mary/movie-review/136195855.cms",
      author: "The Times of India",
      date: "November 26, 2026",
      section: "Critic Reviews"
    }
  ],
  similar: [
    {
      title: "Drishyam",
      link: "Drishyam.html",
      poster: "pics/Films/Drishyam/1.jpg"
    },
    {
      title: "Drishyam 2: The Resumption",
      link: "Drishyam2.html",
      poster: "pics/Films/Drishyam2/2.jpg"
    },
    {
      title: "Drishyam 3: The Past Never Stays Silent",
      link: "Drishyam3.html",
      poster: "pics/Films/Drishyam3/1.jpg"
    },
    {
      title: "Forensic : The Science of a Crime",
      link: "Forensic.html",
      poster: "pics/Films/Forensic/2.jpg"
    },
    {
      title: "The Priest",
      link: "ThePriest.html",
      poster: "pics/Films/ThePriest/2.jpg"
    },
    {
      title: "Athiran",
      link: "Athiran.html",
      poster: "pics/Films/Athiran/2.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/Hail_Mary_(2026_film)",
  imdb: "https://www.imdb.com/title/tt44090225/",
  filePath: "E:/OakShow/HailMaryMalayalam.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'HailMaryMalayalam' || m.filename === 'HailMaryMalayalam.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(hailMaryMovie);
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed HailMaryMalayalam at index 0 of movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "HailMaryMalayalam",
  slug: "hail-mary-malayalam",
  title: "Hail Mary",
  type: "movie",
  category: "Indian",
  year: "2026",
  genre: "Crime, Mystery, Thriller, Drama",
  language: "Malayalam",
  poster: "pics/Films/HailMaryMalayalam/1.jpg",
  score: 6.6,
  filename: "HailMaryMalayalam.html",
  fileName: "HailMaryMalayalam.html",
  releaseDate: "November 26, 2026",
  status: "released",
  director: "Vishnu Revikumar",
  url: "HailMaryMalayalam.html",
  ratings: hailMaryMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'HailMaryMalayalam' || s.url === 'HailMaryMalayalam.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = hailMaryMovie.articles.map((art, idx) => ({
  id: `hail-mary-malayalam-news-${idx + 1}`,
  movieId: "HailMaryMalayalam",
  movieTitle: "Hail Mary",
  title: art.headline,
  source: art.author,
  date: art.date,
  url: art.url,
  category: "Mollywood"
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

// 5. Update releases.json if November 2026 hubs exist
if (fs.existsSync(releasesPath)) {
  let releases = JSON.parse(fs.readFileSync(releasesPath, 'utf8'));
  const releaseHubItem = {
    title: "Hail Mary",
    poster: "pics/Films/HailMaryMalayalam/1.jpg",
    alt: "Hail Mary",
    language: "Malayalam",
    category: "Indian",
    releaseDate: "November 26, 2026",
    genre: "Crime, Mystery, Thriller, Drama",
    status: "released",
    moreLink: "HailMaryMalayalam.html",
    ratings: hailMaryMovie.ratings.slice(0, 3)
  };

  ['IndianReleases2026November', 'Releases2026November'].forEach(hubId => {
    const hub = releases.find(r => r.id === hubId);
    if (hub && Array.isArray(hub.items)) {
      const exIdx = hub.items.findIndex(it => it.title === 'Hail Mary' || it.moreLink === 'HailMaryMalayalam.html');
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

// 6. Ensure images in dist/pics/Films/HailMaryMalayalam
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'HailMaryMalayalam');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'HailMaryMalayalam');
if (!fs.existsSync(distPicsFilmsDir)) {
  fs.mkdirSync(distPicsFilmsDir, { recursive: true });
}
if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    fs.copyFileSync(path.join(srcPicsDir, f), path.join(distPicsFilmsDir, f));
  }
  console.log(`Copied ${files.length} images to dist/pics/Films/HailMaryMalayalam`);
}

console.log('=== Finished Adding Hail Mary (2026 Malayalam Movie) ===');
