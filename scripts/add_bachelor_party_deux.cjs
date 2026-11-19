const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');
const releasesPath = path.join(rootDir, 'data', 'releases.json');

console.log("=== Adding Bachelor Party D'Eux (2026) as Released in OakShow ===");

// 1. Movie Object
const bachelorPartyDeuxMovie = {
  id: "BachelorPartyDEux",
  slug: "bachelor-party-deux",
  type: "movie",
  category: "Indian",
  score: 4.0,
  filename: "BachelorPartyDEux.html",
  fileName: "BachelorPartyDEux.html",
  aliases: ["BachelorPartyDEux", "BachelorPartyDeux", "bachelor-party-deux"],
  title: "Bachelor Party D'Eux",
  metaTitle: "Bachelor Party D'Eux (2026) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  description: "Directed by Amal Neerad as a spiritual sequel to his 2012 gangster thriller Bachelor Party, five men who grew up together in an orphanage and became underworld mercenaries reunite amidst double-crosses and ruthless crime syndicates in Kochi.",
  plot: "Set in the stylized, neon-lit criminal underworld of Kochi, Bachelor Party D'Eux follows five men—Dani (Soubin Shahir), Xavi (Sreenath Bhasi), Mammu (Chandu Salimkumar), Pappan (Sharafudheen), and Sony (Naslen)—who grew up together in an orphanage, forging a bond of brotherhood before drifting apart as contract killers and enforcers for rival crime bosses, including local kingpin Guru (Shine Tom Chacko).\n\nYears after a bitter split fractured their gang, a sequence of underworld betrayals and a crucial connection to Anna Mathews (Nadhiya Moidu), a maternal figure from their past, force the five men back onto colliding paths. Confronted by the eccentric, satirical, and ruthless crime lord Dheeraj Prabhu (Kunchacko Boban), the reunited brothers are drawn into high-stakes Mexican standoffs and bloody shootouts to settle old debts and survive.",
  language: "Malayalam",
  releaseDate: "November 19, 2026",
  year: "2026",
  status: "released",
  genre: "Action, Crime, Thriller, Gangster",
  duration: "2hr 12min",
  certificate: "U/A",
  director: "Amal Neerad",
  writer: "Amal Neerad",
  basedOn: "Characters & spiritual follow-up to Bachelor Party (2012)",
  producers: "Amal Neerad, Anwar Rasheed",
  productionCompanies: "Amal Neerad Productions, Anwar Rasheed Entertainments",
  cinematography: "Appu Prabhakar",
  musicDirector: "Christo Xavier",
  poster: "pics/Films/BachelorPartyDEux/1.jpg",
  banner: "pics/Films/BachelorPartyDEux/2.jpg",
  gallery: [
    {
      src: "pics/Films/BachelorPartyDEux/1.jpg",
      alt: "Bachelor Party D'Eux Official Theatrical Poster"
    },
    {
      src: "pics/Films/BachelorPartyDEux/2.jpg",
      alt: "Bachelor Party D'Eux Official Key Art Banner"
    }
  ],
  awards: [],
  ratings: [
    {
      source: "OakShow",
      score: "4/10",
      url: "https://oakshow.in/BachelorPartyDEux.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-to-watch-it-at-your-own-risk.png"
    },
    {
      source: "The Indian Express",
      score: "1.5/5",
      url: "https://indianexpress.com/article/entertainment/movie-review/bachelor-party-deux-movie-review-a-ghost-of-the-og-film-that-needs-to-be-exorcised-asap-10969128/",
      icon: "pics/RatingSiteLogos/indian-express.png"
    },
    {
      source: "India Today",
      score: "1/5",
      url: "https://www.indiatoday.in/movies/regional-cinema/story/bachelor-party-deux-review-amal-neerad-gangster-sequel-style-without-substance-3042388-2026-11-19",
      icon: "pics/RatingSiteLogos/india-today.ico"
    }
  ],
  cast: [
    {
      actor: "Soubin Shahir",
      role: "Dani",
      description: "One of the five orphanage brothers operating in the Kochi underworld"
    },
    {
      actor: "Naslen",
      role: "Sony",
      description: "Youngest member of the core brotherhood"
    },
    {
      actor: "Kunchacko Boban",
      role: "Dheeraj Prabhu",
      description: "A ruthless yet satirical crime boss who clashes with the gang"
    },
    {
      actor: "Sreenath Bhasi",
      role: "Xavi (Xavier)",
      description: "Member of the five-man gang"
    },
    {
      actor: "Sharafudheen",
      role: "Pappan",
      description: "Member of the five-man gang"
    },
    {
      actor: "Chandu Salimkumar",
      role: "Mammu",
      description: "Member of the five-man gang"
    },
    {
      actor: "Shine Tom Chacko",
      role: "Guru",
      description: "Local crime don"
    },
    {
      actor: "Tovino Thomas",
      role: "Extended Cameo Appearance",
      description: "Special extended appearance"
    },
    {
      actor: "Nadhiya Moidu",
      role: "Anna Mathews",
      description: "Maternal figure from the gang's orphanage past"
    },
    {
      actor: "Rajisha Vijayan",
      role: "Simple",
      description: "Key supporting role"
    },
    {
      actor: "Jyothirmayi",
      role: "Paulie",
      description: "Key supporting role"
    },
    {
      actor: "Hansika Krishna",
      role: "Carol",
      description: "Supporting role"
    },
    {
      actor: "Paris Laxmi",
      role: "Nalini",
      description: "Supporting role"
    },
    {
      actor: "Lal",
      role: "Underworld Veteran",
      description: "Supporting role"
    }
  ],
  trailers: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=eJMQsl2a2Ds",
      embedUrl: "https://www.youtube-nocookie.com/embed/eJMQsl2a2Ds",
      youtubeId: "eJMQsl2a2Ds",
      type: "Trailer"
    },
    {
      title: "Song 1",
      url: "https://www.youtube.com/watch?v=Q6tCeuuNwig",
      embedUrl: "https://www.youtube-nocookie.com/embed/Q6tCeuuNwig",
      youtubeId: "Q6tCeuuNwig",
      type: "Song"
    }
  ],
  videos: [
    {
      title: "Main Trailer",
      url: "https://www.youtube.com/watch?v=eJMQsl2a2Ds",
      youtubeId: "eJMQsl2a2Ds"
    },
    {
      title: "Song 1",
      url: "https://www.youtube.com/watch?v=Q6tCeuuNwig",
      youtubeId: "Q6tCeuuNwig"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=eJMQsl2a2Ds",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/playlist/1NRFUoItMat4fneO7UWxoe?go=1&sp_cid=786f579f629ef8c0086054fde7d082bc&utm_source=embed_player_p&utm_medium=desktop&nd=1&dlsi=6cb96b1817734b3b",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to Bachelor Party D'Eux on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/fm/album/bachelor-party-deux-original-motion-picture-soundtrack/6835401392",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to Bachelor Party D'Eux on Apple Music"
    },
    {
      provider: "JioSaavn",
      url: "https://www.jiosaavn.com/album/bachelor-party-deux/81UABWABBA4_",
      icon: "pics/MusicWebsiteLogos/saavn.png",
      label: "Listen to Bachelor Party D'Eux on JioSaavn"
    }
  ],
  watchOnline: [],
  bookings: [],
  articles: [
    {
      headline: "Bachelor Party D'Eux movie review: A ghost of the OG film that needs to be exorcised ASAP",
      url: "https://indianexpress.com/article/entertainment/movie-review/bachelor-party-deux-movie-review-a-ghost-of-the-og-film-that-needs-to-be-exorcised-asap-10969128/",
      author: "The Indian Express",
      date: "November 19, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Bachelor Party D'Eux Review: Is Amal Neerad's new film worth watching? Here's what we know",
      url: "https://newsable.asianetnews.com/entertainment/bachelor-party-deux-review-is-amal-neerads-new-film-worth-watching-heres-what-we-know-articleshow-laximo5",
      author: "Asianet News",
      date: "November 19, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Bachelor Party D'Eux movie review: Amal Neerad makes a sequel almost as forgettable as the original",
      url: "https://www.thehindu.com/entertainment/movies/bachelor-party-deux-movie-review-amal-neerad-makes-a-sequel-almost-as-forgettable-as-the-original/article71720038.ece",
      author: "The Hindu",
      date: "November 19, 2026",
      section: "Critic Reviews"
    },
    {
      headline: "Bachelor Party D'Eux Review: Amal Neerad's gangster sequel is style without substance",
      url: "https://www.indiatoday.in/movies/regional-cinema/story/bachelor-party-deux-review-amal-neerad-gangster-sequel-style-without-substance-3042388-2026-11-19",
      author: "India Today",
      date: "November 19, 2026",
      section: "Critic Reviews"
    }
  ],
  similar: [
    {
      title: "Titans",
      link: "TitansMalayalamMovie.html",
      poster: "pics/Films/TitansMalayalamMovie/1.jpg"
    },
    {
      title: "Lucifer",
      link: "Lucifer.html",
      poster: "pics/Films/Lucifer/2.jpg"
    },
    {
      title: "Varathan",
      link: "Varathan.html",
      poster: "pics/Films/Varathan/2.jpg"
    },
    {
      title: "Abrahaminte Santhathikal",
      link: "AbrahaminteSanthathikal.html",
      poster: "pics/Films/AbrahaminteSanthathikal/2.jpg"
    },
    {
      title: "Mikhael",
      link: "Mikhael.html",
      poster: "pics/Films/Mikhael/2.jpg"
    },
    {
      title: "Kalki",
      link: "Kalki.html",
      poster: "pics/Films/Kalki/2.jpg"
    }
  ],
  wikipedia: "https://en.wikipedia.org/wiki/Bachelor_Party_(2012_film)",
  imdb: "https://www.imdb.com/title/tt41075537/",
  filePath: "E:/OakShow/BachelorPartyDEux.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'BachelorPartyDEux' || m.filename === 'BachelorPartyDEux.html');
if (mIndex !== -1) {
  movies.splice(mIndex, 1);
}
movies.unshift(bachelorPartyDeuxMovie);
fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Placed BachelorPartyDEux at index 0 of movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "BachelorPartyDEux",
  slug: "bachelor-party-deux",
  title: "Bachelor Party D'Eux",
  type: "movie",
  category: "Indian",
  year: "2026",
  genre: "Action, Crime, Thriller, Gangster",
  language: "Malayalam",
  poster: "pics/Films/BachelorPartyDEux/1.jpg",
  score: 4.0,
  filename: "BachelorPartyDEux.html",
  fileName: "BachelorPartyDEux.html",
  releaseDate: "November 19, 2026",
  status: "released",
  director: "Amal Neerad",
  url: "BachelorPartyDEux.html",
  ratings: bachelorPartyDeuxMovie.ratings
};

const sIdx = searchIndex.findIndex(s => s.id === 'BachelorPartyDEux' || s.url === 'BachelorPartyDEux.html');
if (sIdx !== -1) {
  searchIndex.splice(sIdx, 1);
}
searchIndex.unshift(searchItem);
fs.writeFileSync(searchIndexPath, JSON.stringify(searchIndex, null, 2), 'utf8');
console.log(`Saved search_index.json (${searchIndex.length} total entries).`);

// 4. Update news.json
console.log('Updating news.json...');
let news = JSON.parse(fs.readFileSync(newsPath, 'utf8'));

const newsToAdd = bachelorPartyDeuxMovie.articles.map((art, idx) => ({
  id: `bachelor-party-deux-news-${idx + 1}`,
  movieId: "BachelorPartyDEux",
  movieTitle: "Bachelor Party D'Eux",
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

// 5. Ensure images in dist/pics/Films/BachelorPartyDEux
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'BachelorPartyDEux');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'BachelorPartyDEux');
if (!fs.existsSync(distPicsFilmsDir)) {
  fs.mkdirSync(distPicsFilmsDir, { recursive: true });
}
if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    fs.copyFileSync(path.join(srcPicsDir, f), path.join(distPicsFilmsDir, f));
  }
  console.log(`Copied ${files.length} images to dist/pics/Films/BachelorPartyDEux`);
}

console.log("=== Finished Adding Bachelor Party D'Eux (2026) ===");
