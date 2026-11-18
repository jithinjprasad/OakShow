const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log('=== Updating Ramayana: Part 1 (2026) as Released in OakShow ===');

// 1. Movie Object
const ramayanaMovie = {
  id: "RamayanaPart1",
  slug: "ramayanapart1",
  type: "movie",
  category: "Indian",
  score: 9.7,
  filename: "RamayanaPart1.html",
  fileName: "RamayanaPart1.html",
  aliases: [
    "ramayana-part-1",
    "ramayanapart1",
    "ramayana-part1",
    "ramayana-1",
    "ramayana"
  ],
  title: "Ramayana: Part 1",
  metaTitle: "Ramayana: Part 1 (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "Directed by Nitesh Tiwari, the first installment of the monumental live-action adaptation of Valmiki's epic Ramayana chronicles Prince Rama's noble upbringing in Ayodhya, his marriage to Princess Sita of Mithila, his fourteen-year exile into the Dandakaranya forest, and the fateful conflict sparked by the demon king Ravana of Lanka.",
  plot: "Based on Sage Valmiki's ancient Sanskrit epic, Ramayana: Part 1 (released internationally as Ramayana: Rise of a Legend) covers the first three kāṇḍas of the epic. Guided by Maharishi Vishwamitra, young Prince Rama of Ayodhya (Ranbir Kapoor) demonstrates extraordinary martial and spiritual prowess, slaying the demoness Tadaka and protecting sacred rituals. Journeying to Mithila, Rama strings the divine bow of Lord Shiva (Pinaka) at a royal swayamvara to win the hand of Princess Sita (Sai Pallavi).\n\nUpon returning to Ayodhya, palace intrigue orchestrated by Manthara and Queen Kaikeyi (Lara Dutta) compels King Dasharatha (Arun Govil) to banish Rama to a fourteen-year forest exile. Accompanied by his devoted wife Sita and loyal younger brother Lakshmana (Ravi Dubey), Rama embraces an ascetic life in the Dandakaranya forest. Their tranquil exile turns into an epic confrontation after an encounter with Surpanakha (Rakul Preet Singh) draws the wrath of her formidable brother Ravana (Yash), the Rakshasa king of Lanka, culminating in the abduction of Sita and the rise of Hanuman (Sunny Deol) as Rama's greatest ally.",
  language: "Hindi",
  releaseDate: "November 5, 2026",
  year: "2026",
  status: "released",
  genre: "Epic, Mythological, Action, Fantasy, Adventure",
  duration: "2hr 58min",
  certificate: "U/A",
  director: "Nitesh Tiwari",
  writer: "Nitesh Tiwari, Shridhar Raghavan",
  basedOn: "Ramayana by Sage Valmiki",
  producers: "Namit Malhotra, Yash",
  productionCompanies: "Prime Focus Studios, Monster Mind Creations",
  musicDirector: "Hans Zimmer, A. R. Rahman",
  budget: "₹2,000 crore (~$210–240 million)",
  boxOffice: {
    budget: "₹2,000 crore (~$210–240 million)",
    worldwideGross: "₹1,505–1,510 crore (~$180 million)",
    indiaGross: "₹1,000+ crore (₹835–837 crore India Net)",
    overseasGross: "₹500+ crore",
    openingWeekend: "₹230+ crore",
    verdict: "Commercial Success / Blockbuster",
    lastUpdated: "November 2026",
    source: "Wikipedia / Sacnilk / Koimoi / Bollywood Hungama / ETV Bharat"
  },
  poster: "pics/Films/RamayanaPart1/1.jpg",
  banner: "pics/Films/RamayanaPart1/2.jpg",
  gallery: [
    {
      src: "pics/Films/RamayanaPart1/1.jpg",
      alt: "Ramayana: Part 1 Official Theatrical Poster"
    },
    {
      src: "pics/Films/RamayanaPart1/2.jpg",
      alt: "Ramayana: Part 1 Grand Motion Poster Banner"
    },
    {
      src: "pics/Films/RamayanaPart1/3.jpg",
      alt: "Ranbir Kapoor as Lord Rama and Sai Pallavi as Sita"
    }
  ],
  awards: [],
  ratings: [
    {
      source: "OakShow",
      score: "9.7/10",
      url: "https://oakshow.in/RamayanaPart1.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png"
    },
    {
      source: "IMDb",
      score: "8.2/10",
      url: "https://www.imdb.com/title/tt27988879/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "Rotten Tomatoes",
      score: "78%",
      url: "https://www.rottentomatoes.com/m/ramayana_rise_of_a_legend",
      icon: "pics/RatingSiteLogos/rotten-tomatoes-fresh.png"
    },
    {
      source: "Times of India",
      score: "4.5/5",
      url: "https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/ramayana-rise-of-a-legend/movie-review/135561385.cms",
      icon: "pics/RatingSiteLogos/times-of-india.ico"
    },
    {
      source: "The Guardian",
      score: "4/5",
      url: "https://www.theguardian.com/film/2026/nov/04/ramayana-rise-of-a-legend-review-indias-most-expensive-film-ever-becomes-spectacular-huge-scale-epic",
      icon: "pics/RatingSiteLogos/the-guardian.png"
    },
    {
      source: "India Today",
      score: "4/5",
      url: "https://www.indiatoday.in/movies/reviews/story/ramayana-part-1-review-ranbirs-rama-yashs-ravana-in-a-spellbinding-epic-for-the-ages-3032286-2026-11-05",
      icon: "pics/RatingSiteLogos/india-today.ico"
    },
    {
      source: "Hindustan Times",
      score: "4/5",
      url: "https://www.hindustantimes.com/entertainment/bollywood/ramayana-part-1-review-yash-ranbir-kapoor-sai-pallavis-spectacular-film-breathes-new-life-into-an-epic-we-know-by-heart-101793853147143.html",
      icon: "pics/RatingSiteLogos/hindustan-times.png"
    },
    {
      source: "Common Sense Media",
      score: "3/5",
      url: "https://www.commonsensemedia.org/movie-reviews/ramayana-rise-of-a-legend",
      icon: "pics/RatingSiteLogos/common-sense-media.png"
    },
    {
      source: "NDTV",
      score: "3/5",
      url: "https://www.ndtv.com/entertainment/ramayana-review-spectacle-overshadows-substance-in-ranbir-kapoor-and-yash-film-3-stars-12285603",
      icon: "pics/RatingSiteLogos/ndtv.ico"
    },
    {
      source: "The Indian Express",
      score: "3/5",
      url: "https://indianexpress.com/article/entertainment/movie-review/ramayana-part-1-movie-review-ranbir-kapoor-namit-malhotra-perfect-epic-for-kalyuga-10951499/",
      icon: "pics/RatingSiteLogos/indian-express.png"
    },
    {
      source: "Metacritic",
      score: "58/100",
      url: "https://www.metacritic.com/movie/ramayana-rise-of-a-legend/",
      icon: "pics/RatingSiteLogos/metacritic.png"
    },
    {
      source: "IGN",
      score: "4/10",
      url: "https://www.ign.com/articles/ramayana-rise-of-a-legend-review",
      icon: "pics/RatingSiteLogos/ign.png"
    },
    {
      source: "Roger Ebert",
      score: "1/4",
      url: "https://www.rogerebert.com/reviews/ramayana-rise-of-a-legend-india-movie-review-2026",
      icon: "pics/RatingSiteLogos/rogerebert.ico"
    }
  ],
  cast: [
    {
      actor: "Ranbir Kapoor",
      role: "Prince Rama / Parshuram",
      description: "Prince of Ayodhya, the righteous avatar of Lord Vishnu"
    },
    {
      actor: "Sai Pallavi",
      role: "Sita",
      description: "Princess of Mithila, consort of Lord Rama and incarnation of Goddess Lakshmi"
    },
    {
      actor: "Yash",
      role: "Ravana",
      description: "The formidable scholar and Rakshasa king of Lanka"
    },
    {
      actor: "Sunny Deol",
      role: "Hanuman",
      description: "The mighty Vanara devotee and ally of Lord Rama"
    },
    {
      actor: "Ravi Dubey",
      role: "Lakshmana",
      description: "Devoted younger brother and loyal companion of Rama"
    },
    {
      actor: "Adinath Kothare",
      role: "Bharata",
      description: "Younger brother of Rama"
    },
    {
      actor: "Arun Govil",
      role: "King Dasharatha",
      description: "King of Ayodhya and father of Rama"
    },
    {
      actor: "Lara Dutta",
      role: "Queen Kaikeyi",
      description: "Queen of Ayodhya whose boons trigger Rama's exile"
    },
    {
      actor: "Rakul Preet Singh",
      role: "Surpanakha",
      description: "Sister of Ravana whose malice provokes the epic conflict"
    },
    {
      actor: "Vivek Oberoi",
      role: "Vidyutjihva",
      description: "Danava warrior and husband of Surpanakha"
    },
    {
      actor: "Kajal Aggarwal",
      role: "Mandodari",
      description: "Queen of Lanka and consort of Ravana"
    },
    {
      actor: "Anupam Kher",
      role: "Key Role",
      description: "Revered sage in the epic narrative"
    },
    {
      actor: "Rajiv Kumar",
      role: "King Janaka",
      description: "King of Mithila and father of Sita"
    },
    {
      actor: "Kunal Kapoor",
      role: "Lord Indra",
      description: "King of the Devas"
    },
    {
      actor: "Shishir Sharma",
      role: "Sage Vashistha",
      description: "Royal guru of the Ikshvaku dynasty"
    }
  ],
  trailers: [
    {
      title: "Trailer (English)",
      url: "https://www.youtube.com/watch?v=74nF-FWAS6M",
      embedUrl: "https://www.youtube-nocookie.com/embed/74nF-FWAS6M",
      youtubeId: "74nF-FWAS6M",
      type: "Trailer"
    },
    {
      title: "Trailer (Hindi)",
      url: "https://www.youtube.com/watch?v=1zip1rNaNYs",
      embedUrl: "https://www.youtube-nocookie.com/embed/1zip1rNaNYs",
      youtubeId: "1zip1rNaNYs",
      type: "Trailer"
    },
    {
      title: "The Introduction",
      url: "https://www.youtube.com/watch?v=8HiWKbDTc7w",
      embedUrl: "https://www.youtube-nocookie.com/embed/8HiWKbDTc7w",
      youtubeId: "8HiWKbDTc7w",
      type: "Teaser"
    },
    {
      title: "Rama Teaser",
      url: "https://www.youtube.com/watch?v=YleIZgpTF6w",
      embedUrl: "https://www.youtube-nocookie.com/embed/YleIZgpTF6w",
      youtubeId: "YleIZgpTF6w",
      type: "Teaser"
    },
    {
      title: "Jai Jai Ram (Song)",
      url: "https://www.youtube.com/watch?v=yWNPxS0sXnE",
      embedUrl: "https://www.youtube-nocookie.com/embed/yWNPxS0sXnE",
      youtubeId: "yWNPxS0sXnE",
      type: "Song"
    }
  ],
  videos: [
    {
      url: "https://www.youtube.com/watch?v=74nF-FWAS6M",
      youtubeId: "74nF-FWAS6M",
      title: "Trailer (English)"
    },
    {
      url: "https://www.youtube.com/watch?v=1zip1rNaNYs",
      youtubeId: "1zip1rNaNYs",
      title: "Trailer (Hindi)"
    },
    {
      url: "https://www.youtube.com/watch?v=8HiWKbDTc7w",
      youtubeId: "8HiWKbDTc7w",
      title: "The Introduction"
    },
    {
      url: "https://www.youtube.com/watch?v=YleIZgpTF6w",
      youtubeId: "YleIZgpTF6w",
      title: "Rama Teaser"
    },
    {
      url: "https://www.youtube.com/watch?v=yWNPxS0sXnE",
      youtubeId: "yWNPxS0sXnE",
      title: "Jai Jai Ram (Song)"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=74nF-FWAS6M",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/playlist/4gl2SNyUTz2tw9K59E5sjA",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      language: "Hindi",
      label: "Stream Songs on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/in/album/jai-jai-ram-from-ramayana-single/6811746467",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      language: "Hindi",
      label: "Listen on Apple Music"
    },
    {
      provider: "JioSaavn",
      url: "https://www.jiosaavn.com/album/jai-jai-ram-from-ramayana/VYCMBfSRsuY_",
      icon: "pics/MusicWebsiteLogos/saavn.png",
      language: "Hindi",
      label: "Stream on JioSaavn"
    }
  ],
  watchOnline: [],
  bookings: [
    {
      provider: "BookMyShow",
      url: "https://in.bookmyshow.com/movies/calicut/ramayana/ET00451914",
      icon: "pics/BookngWebSiteLogos/book-my-show.png",
      label: "Book on BookMyShow",
      rank: 1
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/ramayana-movie-tickets-MV176276?srsltid=AU7gw4VocXazaAxxJmXfgbqMj_ekW57aqLRHGla7ogQY-cNOXyF95kNI",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book on District",
      rank: 2
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/ramayana-movie-detail-176276",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book on TicketNew",
      rank: 3
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/ramayana-2026-245446/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book on Fandango",
      rank: 4
    },
    {
      provider: "Eventbrite",
      url: "https://www.eventbrite.nl/e/rama-rasaamritam-tickets-2000293240930",
      icon: "pics/BookngWebSiteLogos/eventbrite.png",
      label: "Book on Eventbrite",
      rank: 5
    }
  ],
  articles: [
    {
      headline: "Ramayana Part 1 review: Yash, Ranbir Kapoor, Sai Pallavi's spectacular film breathes new life into an epic we know by heart",
      url: "https://www.hindustantimes.com/entertainment/bollywood/ramayana-part-1-review-yash-ranbir-kapoor-sai-pallavis-spectacular-film-breathes-new-life-into-an-epic-we-know-by-heart-101793853147143.html",
      author: "Hindustan Times",
      date: "November 5, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana Part 1 movie review: Ranbir Kapoor, Namit Malhotra deliver the perfect epic for Kalyuga",
      url: "https://indianexpress.com/article/entertainment/movie-review/ramayana-part-1-movie-review-ranbir-kapoor-namit-malhotra-perfect-epic-for-kalyuga-10951499/",
      author: "The Indian Express",
      date: "November 5, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana Part 1 Review: Ranbir's Rama, Yash's Ravana in a spellbinding epic for the ages",
      url: "https://www.indiatoday.in/movies/reviews/story/ramayana-part-1-review-ranbirs-rama-yashs-ravana-in-a-spellbinding-epic-for-the-ages-3032286-2026-11-05",
      author: "India Today",
      date: "November 5, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana Review: Spectacle Overshadows Substance In Ranbir Kapoor And Yash Film",
      url: "https://www.ndtv.com/entertainment/ramayana-review-spectacle-overshadows-substance-in-ranbir-kapoor-and-yash-film-3-stars-12285603",
      author: "NDTV",
      date: "November 5, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana: Rise of a Legend Movie Review (2026)",
      url: "https://www.rogerebert.com/reviews/ramayana-rise-of-a-legend-india-movie-review-2026",
      author: "Roger Ebert",
      date: "November 2026",
      section: "Critic Reviews"
    },
    {
      headline: "'Ramayana: Rise of a Legend' Review: Nitesh Tiwari's Lush Mythological Spectacle",
      url: "https://variety.com/2026/film/reviews/ramayana-rise-of-a-legend-review-1236948024/",
      author: "Variety",
      date: "November 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana: Rise of a Legend review – India's most expensive film ever becomes a spectacular, huge-scale epic",
      url: "https://www.theguardian.com/film/2026/nov/04/ramayana-rise-of-a-legend-review-indias-most-expensive-film-ever-becomes-spectacular-huge-scale-epic",
      author: "The Guardian",
      date: "November 4, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Ramayana: Rise of a Legend Movie Review: A grand, visually breathtaking mythological spectacle",
      url: "https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/ramayana-rise-of-a-legend/movie-review/135561385.cms",
      author: "The Times of India",
      date: "November 5, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Manoj Muntashir trolled for resharing Adipurush song after Ramayana Jai Jai Ram release",
      url: "https://www.idiva.com/entertainment/bollywood/manoj-muntashir-trolled-for-resharing-adipurush-song-after-ramayana-jai-jai-ram-release/18098228",
      author: "iDiva",
      date: "September 15, 2026",
      section: "News"
    },
    {
      headline: "Manoj Muntashir trolled for sharing Adipurush song amid Ramayana Jai Jai Ram craze",
      url: "https://www.mensxp.com/entertainment/celebrities/185835-manoj-muntashir-trolled-sharing-adipurush-song-ramayana-jai-jai-ram.html",
      author: "MensXP",
      date: "September 15, 2026",
      section: "News"
    },
    {
      headline: "Ramayana motion poster: Ranbir Kapoor and Sai Pallavi's Ram-Siya look revealed on Ganesh Chaturthi",
      url: "https://www.indiatoday.in/movies/bollywood/story/ramayana-motion-poster-ranbir-kapoor-sai-pallavi-ram-siya-ganesh-chaturthi-2994006-2026-09-14",
      author: "India Today",
      date: "September 14, 2026",
      section: "News"
    },
    {
      headline: "Ramayana first song Jai Jai Ram: AR Rahman, Arijit Singh, Shreya Ghoshal celebrate Shri Ram",
      url: "https://indianexpress.com/article/entertainment/bollywood/ramayana-first-song-jai-jai-ram-ar-rahman-arijit-singh-shreya-ghoshal-celebrate-shri-ram-10877144/",
      author: "The Indian Express",
      date: "September 14, 2026",
      section: "News"
    },
    {
      headline: "Ramayana: Ranbir Kapoor, Sai Pallavi's Ram-Siya poster captures their divine bond",
      url: "https://www.etvbharat.com/en/entertainment/ramayana-ranbir-kapoor-sai-pallavis-ram-siya-poster-captures-their-divine-bond-enn26091400399",
      author: "ETV Bharat",
      date: "September 14, 2026",
      section: "News"
    },
    {
      headline: "‘Jai Jai Ram’, first song from Nitesh Tiwari’s ‘Ramayana’ out",
      url: "https://www.thehindu.com/entertainment/movies/jai-jai-ram-first-song-from-nitesh-tiwaris-ramayana-out/article71465604.ece",
      author: "The Hindu",
      date: "September 14, 2026",
      section: "News"
    },
    {
      headline: "Ramayana song Jai Jai Ram out: Arijit Singh, Shreya Ghoshal, AR Rahman create spiritual magic",
      url: "https://www.indiatoday.in/amp/movies/bollywood/story/ramayana-jai-jai-ram-song-out-arijit-singh-shreya-ghoshal-ar-rahman-2994063-2026-09-14",
      author: "India Today",
      date: "September 14, 2026",
      section: "News"
    }
  ],
  similar: [
    {
      title: "Baahubali: The Conclusion",
      link: "BaahubaliTheConclusion.html",
      poster: "pics/Films/Baahubali The Conclusion/1.jpg"
    },
    {
      title: "Dangal",
      link: "Dangal.html",
      poster: "pics/Films/Dangal/1.jpg"
    },
    {
      title: "Padmaavat",
      link: "Padmavati.html",
      poster: "pics/Films/Padmavati/1.jpg"
    },
    {
      title: "Sanju",
      link: "Sanju.html",
      poster: "pics/Films/Sanju/1.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/Ramayana:_Part_1",
  imdb: "https://www.imdb.com/title/tt27988879/",
  filePath: "E:/OakShow/RamayanaPart1.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'RamayanaPart1' || m.filename === 'RamayanaPart1.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(ramayanaMovie);
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed released RamayanaPart1 at index 0 of movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "RamayanaPart1",
  slug: "ramayanapart1",
  title: "Ramayana: Part 1",
  type: "movie",
  category: "Indian",
  year: "2026",
  genre: "Epic, Mythological, Action, Fantasy, Adventure",
  language: "Hindi",
  poster: "pics/Films/RamayanaPart1/1.jpg",
  score: 9.7,
  filename: "RamayanaPart1.html",
  fileName: "RamayanaPart1.html",
  releaseDate: "November 5, 2026",
  status: "released",
  director: "Nitesh Tiwari",
  url: "RamayanaPart1.html",
  ratings: ramayanaMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'RamayanaPart1' || s.url === 'RamayanaPart1.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));
const newsToAdd = ramayanaMovie.articles.map((art, idx) => ({
  id: `ramayanapart1-news-${idx + 1}`,
  movieId: "RamayanaPart1",
  movieTitle: "Ramayana: Part 1",
  title: art.headline,
  source: art.author,
  date: art.date,
  url: art.url,
  category: "Bollywood"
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
    title: "Ramayana: Part 1",
    poster: "pics/Films/RamayanaPart1/1.jpg",
    alt: "Ramayana: Part 1",
    language: "Hindi",
    category: "Indian",
    releaseDate: "November 5, 2026",
    genre: "Epic, Mythological, Action, Fantasy, Adventure",
    status: "released",
    moreLink: "RamayanaPart1.html",
    trailerLink: "https://www.youtube.com/watch?v=74nF-FWAS6M",
    ratings: ramayanaMovie.ratings.slice(0, 3)
  };

  ['IndianReleases2026November', 'Releases2026November'].forEach(hubId => {
    const hub = releases.find(r => r.id === hubId);
    if (hub && Array.isArray(hub.items)) {
      const exIdx = hub.items.findIndex(it => it.title === 'Ramayana: Part 1' || it.moreLink === 'RamayanaPart1.html');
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
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'RamayanaPart1');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'RamayanaPart1');
const picsDirectDir = path.join(rootDir, 'pics', 'RamayanaPart1');
const distPicsDirectDir = path.join(rootDir, 'dist', 'pics', 'RamayanaPart1');

[srcPicsDir, distPicsFilmsDir, picsDirectDir, distPicsDirectDir].forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    const sFile = path.join(srcPicsDir, f);
    fs.copyFileSync(sFile, path.join(distPicsFilmsDir, f));
    fs.copyFileSync(sFile, path.join(picsDirectDir, f));
    fs.copyFileSync(sFile, path.join(distPicsDirectDir, f));
  }
  console.log('Synchronized all images for RamayanaPart1.');
}

console.log('=== Finished Updating Ramayana: Part 1 (2026) ===');
