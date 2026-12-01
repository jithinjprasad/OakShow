const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log('=== Adding O.M Operation Mole (2026) as Released in OakShow ===');

// 1. Movie Object
const omMovie = {
  id: "OMOperationMole",
  slug: "om-operation-mole",
  type: "movie",
  category: "Indian",
  score: 6.5,
  filename: "OMOperationMole.html",
  fileName: "OMOperationMole.html",
  aliases: ["OMOperationMole", "om-operation-mole", "OMChapter1", "OperationMole"],
  title: "O.M Operation Mole",
  metaTitle: "O.M Operation Mole (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "Set across the forest regions between Tirupati and Thiruvannamalai, ASP Nithya Reddy deploys undercover intelligence operative Pazhanivel (Thiru) to infiltrate a ruthless red sandalwood smuggling syndicate headed by Burma Karthikeyan in Rajkumar Periasamy's spy action thriller.",
  plot: "Set against the treacherous forest corridors stretching between Tirupati and Thiruvannamalai, O.M: Operation Mole (also known as OM Chapter 1: Udhiram – The Blood Wood) follows a high-stakes covert intelligence mission. ASP Nithya Reddy IPS (Sai Pallavi), head of the red sanders protection special task force, deploys undercover Organised Crime Intelligence Unit agent Pazhanivel / Thirukumaran \"Thiru\" (Dhanush) to infiltrate and dismantle an expansive red sandalwood smuggling syndicate.\n\nThe cartel is operated on the ground by formidable kingpin Burma Karthikeyan (Mammootty) under the wider international network of Dubai-based crime lord Abdul Hameed (Naseeruddin Shah). As Thiru embeds himself deeper into Karthikeyan's inner circle while balancing the danger to his wife Roja (Sreeleela), allegiances blur and the undercover operation escalates into a perilous battle of wits and survival.",
  language: "Tamil",
  releaseDate: "November 20, 2026",
  year: "2026",
  status: "released",
  genre: "Spy, Action, Thriller, Crime",
  duration: "2hr 58min",
  certificate: "U/A",
  director: "Rajkumar Periasamy",
  writer: "Rajkumar Periasamy",
  producers: "Dhanush, Shraddha Agrawal, Azmat Jagmag",
  productionCompanies: "Wunderbar Films, RTake Studios",
  cinematography: "K. Ezhil Arasu",
  musicDirector: "Sai Abhyankkar",
  budget: "₹125 crore",
  boxOffice: {
    budget: "₹125 crore",
    worldwideGross: "₹125.25+ crore",
    verdict: "Commercial Success",
    lastUpdated: "December 2026",
    source: "Wikipedia / Hindustan Times / Trade Reports"
  },
  poster: "pics/Films/OMOperationMole/1.jpg",
  banner: "pics/Films/OMOperationMole/2.jpg",
  gallery: [
    {
      src: "pics/Films/OMOperationMole/1.jpg",
      alt: "O.M Operation Mole Official Theatrical Poster"
    },
    {
      src: "pics/Films/OMOperationMole/2.jpg",
      alt: "O.M Operation Mole Official Key Art Banner"
    }
  ],
  awards: [],
  ratings: [
    {
      source: "OakShow",
      score: "6.5/10",
      url: "https://oakshow.in/OMOperationMole.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-safe.png"
    },
    {
      source: "IMDb",
      score: "8.8/10",
      url: "https://www.imdb.com/title/tt34515768/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "NDTV",
      score: "3.5/5",
      url: "https://www.ndtv.com/entertainment/om-review-dhanush-and-mammootty-power-this-engaging-spy-thriller-by-rajkumar-periasamy-3-5-stars-12353064",
      icon: "pics/RatingSiteLogos/ndtv.ico"
    },
    {
      source: "The Indian Express",
      score: "3/5",
      url: "https://indianexpress.com/article/entertainment/movie-review/om-movie-review-dhanush-goes-undercover-as-sai-pallavi-takes-command-in-the-spy-thriller-10971079/",
      icon: "pics/RatingSiteLogos/indian-express.png"
    },
    {
      source: "India Today",
      score: "3/5",
      url: "https://www.indiatoday.in/movies/reviews/story/om-operation-mole-review-dhanush-mammootty-deliver-sai-pallavi-reigns-supreme-3042890-2026-11-20",
      icon: "pics/RatingSiteLogos/india-today.ico"
    },
    {
      source: "Rediff",
      score: "3/5",
      url: "https://www.rediff.com/movies/review/om-operation-mole-movie-review-engaging-but-predictable-thriller/20261121.htm",
      icon: "pics/RatingSiteLogos/rediff.png"
    },
    {
      source: "Times Now",
      score: "3/5",
      url: "https://www.timesnownews.com/entertainment-news/reviews/om-movie-review-2026-dhanush-mammootty-sai-pallavi-tamil-movie-first-review-rating-story-and-cast-review-156536809",
      icon: "pics/RatingSiteLogos/times-now.ico"
    },
    {
      source: "Times of India",
      score: "3/5",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movie-reviews/o-m-operation-mole/movie-review/136018598.cms",
      icon: "pics/RatingSiteLogos/times-of-india.ico"
    }
  ],
  cast: [
    {
      actor: "Dhanush",
      role: "Pazhanivel / Thirukumaran (Thiru)",
      description: "Undercover Organised Crime Intelligence Unit agent infiltrating the red sanders smuggling syndicate"
    },
    {
      actor: "Mammootty",
      role: "Burma Karthikeyan (Red Hills Karthikeyan)",
      description: "Formidable syndicate boss running the red sandalwood smuggling operations"
    },
    {
      actor: "Sai Pallavi",
      role: "ASP Nithya Reddy IPS",
      description: "Commanding officer of the red sanders protection special task force"
    },
    {
      actor: "Sreeleela",
      role: "Roja",
      description: "Thiru's wife"
    },
    {
      actor: "Naseeruddin Shah",
      role: "Abdul Hameed",
      description: "Dubai-based international kingpin overseeing the smuggling cartel"
    },
    {
      actor: "Indrans",
      role: "Supporting Role",
      description: "Key supporting character in the covert operation"
    },
    {
      actor: "Renu Desai",
      role: "Supporting Role",
      description: "Supporting role"
    },
    {
      actor: "Kalairani",
      role: "Supporting Role",
      description: "Supporting role"
    },
    {
      actor: "Lallu",
      role: "Supporting Role",
      description: "Supporting role"
    },
    {
      actor: "Sanjay Swaroop",
      role: "Krishnaiah",
      description: "Supporting role"
    }
  ],
  trailers: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=aGSOpb_6kv8",
      embedUrl: "https://www.youtube-nocookie.com/embed/aGSOpb_6kv8",
      youtubeId: "aGSOpb_6kv8",
      type: "Trailer"
    },
    {
      title: "Teaser",
      url: "https://www.youtube.com/watch?v=zr9QY9am5XE",
      embedUrl: "https://www.youtube-nocookie.com/embed/zr9QY9am5XE",
      youtubeId: "zr9QY9am5XE",
      type: "Teaser"
    },
    {
      title: "Song 1",
      url: "https://www.youtube.com/watch?v=JFNEQAzoKis",
      embedUrl: "https://www.youtube-nocookie.com/embed/JFNEQAzoKis",
      youtubeId: "JFNEQAzoKis",
      type: "Song"
    },
    {
      title: "Song 2",
      url: "https://www.youtube.com/watch?v=sW28DfgQdNM",
      embedUrl: "https://www.youtube-nocookie.com/embed/sW28DfgQdNM",
      youtubeId: "sW28DfgQdNM",
      type: "Song"
    }
  ],
  videos: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=aGSOpb_6kv8",
      youtubeId: "aGSOpb_6kv8"
    },
    {
      title: "Teaser",
      url: "https://www.youtube.com/watch?v=zr9QY9am5XE",
      youtubeId: "zr9QY9am5XE"
    },
    {
      title: "Song 1",
      url: "https://www.youtube.com/watch?v=JFNEQAzoKis",
      youtubeId: "JFNEQAzoKis"
    },
    {
      title: "Song 2",
      url: "https://www.youtube.com/watch?v=sW28DfgQdNM",
      youtubeId: "sW28DfgQdNM"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=aGSOpb_6kv8",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/playlist/6qilXswagqkgQ5ExoWylcC",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to O.M Operation Mole on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/in/album/o-m-operation-mole-original-motion-picture-soundtrack/6838218688",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to O.M Operation Mole on Apple Music"
    },
    {
      provider: "JioSaavn",
      url: "https://www.jiosaavn.com/album/o.m-operation-mole/,BhlcEFro80_",
      icon: "pics/MusicWebsiteLogos/saavn.png",
      label: "Listen to O.M Operation Mole on JioSaavn"
    }
  ],
  watchOnline: [],
  bookings: [
    {
      provider: "BookMyShow",
      url: "https://in.bookmyshow.com/movies/kozhikode/om-operation-mole/ET00526295",
      icon: "pics/BookngWebSiteLogos/book-my-show.png",
      label: "Book Tickets on BookMyShow",
      rank: 1
    },
    {
      provider: "District",
      url: "https://www.district.in/movies/o-m-operation-mole-movie-tickets-MV225928?srsltid=AY6E963MsbqE95eyEokzbKTN2XBTPMDsO6D0Ds4QrCghAeVl224_BbEk",
      icon: "pics/BookngWebSiteLogos/district.png",
      label: "Book Tickets on District",
      rank: 2
    },
    {
      provider: "TicketNew",
      url: "https://ticketnew.com/movies/o-m-operation-mole-movie-detail-225928",
      icon: "pics/BookngWebSiteLogos/ticket-new.png",
      label: "Book Tickets on TicketNew",
      rank: 3
    },
    {
      provider: "Fandango",
      url: "https://www.fandango.com/om-chapter-1-udhiram-the-blood-wood-248486/movie-overview",
      icon: "pics/BookngWebSiteLogos/fandango.png",
      label: "Book Tickets on Fandango",
      rank: 4
    },
    {
      provider: "Cineworld",
      url: "https://www.cineworld.co.uk/films/1000048062-om-chapter-1-udhiram-the-blood-wood/",
      icon: "pics/BookngWebSiteLogos/cineworld.png",
      label: "Book Tickets on Cineworld",
      rank: 5
    }
  ],
  articles: [
    {
      headline: "OM movie review: Dhanush goes undercover as Sai Pallavi takes command in the spy thriller",
      url: "https://indianexpress.com/article/entertainment/movie-review/om-movie-review-dhanush-goes-undercover-as-sai-pallavi-takes-command-in-the-spy-thriller-10971079/",
      author: "The Indian Express",
      date: "November 20, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "O.M Operation Mole Review: Dhanush and Mammootty deliver, Sai Pallavi reigns supreme",
      url: "https://www.indiatoday.in/movies/reviews/story/om-operation-mole-review-dhanush-mammootty-deliver-sai-pallavi-reigns-supreme-3042890-2026-11-20",
      author: "India Today",
      date: "November 20, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "O.M Review: Dhanush And Mammootty Power This Engaging Spy Thriller By Rajkumar Periasamy",
      url: "https://www.ndtv.com/entertainment/om-review-dhanush-and-mammootty-power-this-engaging-spy-thriller-by-rajkumar-periasamy-3-5-stars-12353064",
      author: "NDTV",
      date: "November 20, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "O.M Operation Mole Movie Review: Engaging but predictable thriller",
      url: "https://www.rediff.com/movies/review/om-operation-mole-movie-review-engaging-but-predictable-thriller/20261121.htm",
      author: "Rediff",
      date: "November 21, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "O.M Movie Review: Dhanush, Mammootty and Sai Pallavi elevate Rajkumar Periasamy's spy actioner",
      url: "https://www.timesnownews.com/entertainment-news/reviews/om-movie-review-2026-dhanush-mammootty-sai-pallavi-tamil-movie-first-review-rating-story-and-cast-review-156536809",
      author: "Times Now",
      date: "November 20, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "O.M: Operation Mole Movie Review: Dhanush and Mammootty anchor a grand undercover action thriller",
      url: "https://timesofindia.indiatimes.com/entertainment/tamil/movie-reviews/o-m-operation-mole/movie-review/136018598.cms",
      author: "The Times of India",
      date: "November 20, 2026",
      section: "Critic Reviews"
    }
  ],
  similar: [
    {
      title: "Vada Chennai",
      link: "VadaChennai.html",
      poster: "pics/Films/VadaChennai/1.jpg"
    },
    {
      title: "Sardar 2",
      link: "Sardar2.html",
      poster: "pics/Films/Sardar2/1.jpg"
    },
    {
      title: "Kaithi (2019 film)",
      link: "Kaithi.html",
      poster: "pics/Films/Kaithi/2.jpg"
    },
    {
      title: "Scene",
      link: "Scene2026TamilMovie.html",
      poster: "pics/Films/Scene2026TamilMovie/1.jpeg"
    },
    {
      title: "Jailer 2",
      link: "Jailer2.html",
      poster: "pics/Films/Jailer2/1.jpeg"
    },
    {
      title: "Unda Malayalam Movie",
      link: "Unda.html",
      poster: "pics/Films/Unda/2.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/O.M:_Operation_Mole",
  imdb: "https://www.imdb.com/title/tt34515768/",
  filePath: "E:/OakShow/OMOperationMole.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'OMOperationMole' || m.filename === 'OMOperationMole.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(omMovie);
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed OMOperationMole at index 0 of movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "OMOperationMole",
  slug: "om-operation-mole",
  title: "O.M Operation Mole",
  type: "movie",
  category: "Indian",
  year: "2026",
  genre: "Spy, Action, Thriller, Crime",
  language: "Tamil",
  poster: "pics/Films/OMOperationMole/1.jpg",
  score: 6.5,
  filename: "OMOperationMole.html",
  fileName: "OMOperationMole.html",
  releaseDate: "November 20, 2026",
  status: "released",
  director: "Rajkumar Periasamy",
  url: "OMOperationMole.html",
  ratings: omMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'OMOperationMole' || s.url === 'OMOperationMole.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = omMovie.articles.map((art, idx) => ({
  id: `om-operation-mole-news-${idx + 1}`,
  movieId: "OMOperationMole",
  movieTitle: "O.M Operation Mole",
  title: art.headline,
  source: art.author,
  date: art.date,
  url: art.url,
  category: "Kollywood"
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
    title: "O.M Operation Mole",
    poster: "pics/Films/OMOperationMole/1.jpg",
    alt: "O.M Operation Mole",
    language: "Tamil",
    category: "Indian",
    releaseDate: "November 20, 2026",
    genre: "Spy, Action, Thriller, Crime",
    status: "released",
    moreLink: "OMOperationMole.html",
    trailerLink: "https://www.youtube.com/watch?v=aGSOpb_6kv8",
    ratings: omMovie.ratings.slice(0, 3)
  };

  ['IndianReleases2026November', 'Releases2026November'].forEach(hubId => {
    const hub = releases.find(r => r.id === hubId);
    if (hub && Array.isArray(hub.items)) {
      const exIdx = hub.items.findIndex(it => it.title === 'O.M Operation Mole' || it.moreLink === 'OMOperationMole.html');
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

// 6. Ensure images in dist/pics/Films/OMOperationMole
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'OMOperationMole');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'OMOperationMole');
if (!fs.existsSync(distPicsFilmsDir)) {
  fs.mkdirSync(distPicsFilmsDir, { recursive: true });
}
if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    fs.copyFileSync(path.join(srcPicsDir, f), path.join(distPicsFilmsDir, f));
  }
  console.log(`Copied ${files.length} images to dist/pics/Films/OMOperationMole`);
}

console.log('=== Finished Adding O.M Operation Mole (2026) ===');
