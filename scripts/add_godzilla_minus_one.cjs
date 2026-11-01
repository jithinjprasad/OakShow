const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const moviesPath = path.join(rootDir, 'data', 'movies.json');
const searchIndexPath = path.join(rootDir, 'data', 'search_index.json');
const newsPath = path.join(rootDir, 'data', 'news.json');

console.log('=== Adding Godzilla Minus One (2023) to OakShow ===');

// 1. Movie Object Definition
const godzillaMinusOneMovie = {
  id: "GodzillaMinusOne",
  slug: "godzilla-minus-one",
  type: "movie",
  category: "International",
  score: 8.5,
  filename: "GodzillaMinusOne.html",
  fileName: "GodzillaMinusOne.html",
  aliases: ["GodzillaMinusOne", "GodzillaMinus1", "Godzilla-Minus-One", "GojiraMinusOne"],
  title: "Godzilla Minus One",
  metaTitle: "Godzilla Minus One (2023) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow",
  tag: "Academy Award Winner — Best Visual Effects",
  tags: [
    "Academy Award Winner — Best Visual Effects",
    "Japan Academy Film Prize Winner — Best Picture",
    "Highest-Grossing Japanese Godzilla Film in History",
    "Certified Fresh 99% on Rotten Tomatoes"
  ],
  description: "In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic.",
  plot: "In 1945, near the end of World War II, kamikaze pilot Kōichi Shikishima lands his Mitsubishi A6M Zero at the Japanese military outpost on Odo Island, claiming mechanical issues to escape his suicide mission. Lead mechanic Sōsaku Tachibana sees through the deception. That night, Godzilla, a colossal prehistoric reptile, attacks the island garrison. Tachibana implores Shikishima to fire upon the beast with his aircraft's 20mm cannons, but Shikishima freezes in paralyzing terror, resulting in the slaughter of almost the entire garrison. Shikishima and Tachibana are the only survivors, leaving Tachibana with intense contempt for Shikishima's cowardice.\n\nReturning to a ruined Tokyo after Japan's surrender, Shikishima discovers that his parents perished in the air raids. Haunted by acute PTSD and survivor's guilt, he shelters a destitute woman, Noriko Ōishi, and an orphaned baby girl named Akiko whom Noriko saved. Shikishima secures perilous employment clearing wartime naval mines aboard the wooden minesweeper Shinsei Maru alongside a tight-knit crew of naval veterans. Meanwhile, American nuclear tests at Bikini Atoll during Operation Crossroads violently mutate and supercharge Godzilla. The radioactive titan sinks American warships and heads directly toward the Japanese mainland. Due to Cold War tensions, the U.S. military provides no active combat support, though General Douglas MacArthur releases decommissioned Imperial Japanese Navy warships to civilian volunteers.\n\nIn May 1947, Shikishima and the Shinsei Maru crew intercept Godzilla in deep waters. They detonate a maritime mine inside its mouth, inflicting severe damage, but the beast's supernatural regenerative factor rapidly heals the wound before it vaporizes the heavy cruiser Takao with its catastrophic atomic heat ray. Days later, Godzilla makes landfall in Tokyo and rampages through Ginza, unleashing its atomic beam that levels districts and claims tens of thousands of lives. Noriko pushes Shikishima out of harm's way before being hurled into the blast's shockwave. Devastated and seeking retribution, Shikishima joins 'Operation Wada,' a daring volunteer plan conceived by former naval technical officer Kenji Noda to lure Godzilla to Sagami Bay, sink it rapidly to 1,500 meters using ruptured Freon tanks to crush it with hydrostatic pressure, and subsequently haul it up via explosive balloons to inflict lethal explosive decompression. Shikishima enlists Tachibana to repair a grounded Kyushu J7W Shinden prototype fighter, outfitting it with heavy naval explosives for a final suicide strike inside the monster's mouth. When Godzilla resurfaces and attacks the fleet, Shikishima flies the Shinden straight into its mouth and triggers the explosion, forcing Godzilla's internal atomic energy to tear its body apart. Just before impact, Shikishima pulls the ejection lever secretly installed by Tachibana, choosing life over death. Reunited with baby Akiko and discovering Noriko miraculously survived in a hospital, Shikishima finally finds peace, while deep beneath the Pacific, a dislodged fragment of Godzilla's flesh begins to regenerate.",
  language: "Japanese",
  releaseDate: "November 3, 2023",
  year: "2023",
  status: "released",
  genre: "Action, Sci-Fi, Drama, Monster, Period War, Horror",
  duration: "2hr 5min",
  certificate: "PG-13 / 12+",
  director: "Takashi Yamazaki",
  writer: "Takashi Yamazaki",
  basedOn: "Godzilla created by Toho Co., Ltd.",
  producers: "Kenji Yamada, Kazuaki Kishida, Gō Abe, Keiichirō Moriya, Minami Ichikawa, Shūji Abe",
  productionCompanies: "Toho Studios, Robot Communications",
  distributor: "Toho (Japan), Toho International (North America)",
  distributors: "Toho, Toho International",
  cinematography: "Kōzō Shibasaki",
  editing: "Ryūji Miyajima",
  musicDirector: "Naoki Satō",
  visualEffects: "Takashi Yamazaki, Kiyoko Shibuya, Masaki Takahashi, Tatsuji Nojima (Shirogumi)",
  budget: "$10–12 Million",
  boxOffice: {
    budget: "$10–12 Million",
    worldwideGross: "$116.0 Million ($115.8 Million)",
    domesticGross: "$57.1 Million (USA & Canada — 3rd Highest-Grossing Non-English Film in North American Box Office History)",
    overseasGross: "$58.9 Million (International & Japan — ¥7.65+ Billion / $48.2M+ in Japan)",
    openingWeekend: "$11.0 Million (North America, 3-Day Record for Live-Action Japanese Film) / ¥1.04 Billion ($6.6M, Japan)",
    openingDay: "$4.2 Million (North America, including $2.1M previews)",
    verdict: "Historic Commercial Blockbuster & Global Box Office Phenomenon (Over 10x ROI; Highest-Grossing Japanese Godzilla Film in History)",
    rank: "Highest-Grossing Japanese Godzilla Film of All Time & 3rd Highest-Grossing Foreign-Language Film in US Box Office History",
    lastUpdated: "November 2024",
    source: "Box Office Mojo, The Numbers, The Japan Times, Deadline Hollywood & Toho"
  },
  poster: "pics/Films/GodzillaMinusOne/1.jpg",
  banner: "pics/Films/GodzillaMinusOne/2.jpg",
  gallery: [
    {
      src: "pics/Films/GodzillaMinusOne/1.jpg",
      alt: "Godzilla Minus One Theatrical Poster"
    },
    {
      src: "pics/Films/GodzillaMinusOne/2.jpg",
      alt: "Godzilla Minus One Official Key Art Banner"
    }
  ],
  ratings: [
    {
      source: "OakShow",
      score: "8.5/10",
      url: "https://oakshow.in/GodzillaMinusOne.html",
      icon: "pics/RatingSiteLogos/OakShowCertificates/oakshow-says-it-is-a-must-watch.png"
    },
    {
      source: "Rotten Tomatoes",
      score: "99%",
      url: "https://www.rottentomatoes.com/m/godzilla_minus_one",
      icon: "pics/RatingSiteLogos/rotten-tomatoes-certified-fresh.png"
    },
    {
      source: "IMDb",
      score: "7.6/10",
      url: "https://www.imdb.com/title/tt23289160/",
      icon: "pics/RatingSiteLogos/imdb.png"
    },
    {
      source: "Metacritic",
      score: "81/100",
      url: "https://www.metacritic.com/movie/godzilla-minus-one/",
      icon: "pics/RatingSiteLogos/metacritic.png"
    },
    {
      source: "India Today",
      score: "5/5",
      url: "https://www.indiatoday.in/movies/reviews/story/godzilla-minus-one-review-the-best-godzilla-film-ever-2550175-2024-06-07",
      icon: "pics/RatingSiteLogos/india-today.ico"
    },
    {
      source: "Den of Geek",
      score: "4/5",
      url: "https://www.denofgeek.com/movies/godzilla-minus-one-review-japanese-king/",
      icon: "pics/RatingSiteLogos/denofgeek.ico"
    },
    {
      source: "Common Sense Media",
      score: "4/5",
      url: "https://www.commonsensemedia.org/movie-reviews/godzilla-minus-one",
      icon: "pics/RatingSiteLogos/common-sense-media.png"
    },
    {
      source: "The Guardian",
      score: "4/5",
      url: "https://www.theguardian.com/film/2023/dec/17/godzilla-minus-one-review-takashi-yamazaki-a-thunderously-entertaining-sequel",
      icon: "pics/RatingSiteLogos/the-guardian.png"
    },
    {
      source: "IGN",
      score: "8.5/10",
      url: "https://www.ign.com/movies/godzilla-minus-one",
      icon: "pics/RatingSiteLogos/ign.png"
    },
    {
      source: "Roger Ebert",
      score: "3/4",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-one-movie-review-2023",
      icon: "pics/RatingSiteLogos/rogerebert.ico"
    }
  ],
  awards: [
    {
      organization: "Academy Awards (Oscars)",
      year: "2024 (96th)",
      wins: [
        {
          category: "Best Visual Effects",
          recipient: "Takashi Yamazaki, Kiyoko Shibuya, Masaki Takahashi, and Tatsuji Nojima"
        }
      ],
      nominations: []
    },
    {
      organization: "Japan Academy Film Prize",
      year: "2024 (47th)",
      wins: [
        { category: "Best Picture (Picture of the Year)", recipient: "Godzilla Minus One" },
        { category: "Best Screenplay", recipient: "Takashi Yamazaki" },
        { category: "Best Supporting Actress", recipient: "Sakura Ando" },
        { category: "Best Cinematography", recipient: "Kōzō Shibasaki" },
        { category: "Best Lighting Direction", recipient: "Tsuyoshi Kuwabara" },
        { category: "Best Art Direction", recipient: "Asato Kamijo" },
        { category: "Best Sound Recording", recipient: "Hisashi Takeuchi" },
        { category: "Best Film Editing", recipient: "Ryūji Miyajima" }
      ],
      nominations: [
        { category: "Best Director", recipient: "Takashi Yamazaki" },
        { category: "Best Actor", recipient: "Ryunosuke Kamiki" },
        { category: "Best Actress", recipient: "Minami Hamabe" },
        { category: "Best Music", recipient: "Naoki Satō" }
      ]
    },
    {
      organization: "Critics' Choice Super Awards",
      year: "2024",
      wins: [
        { category: "Best Science Fiction/Fantasy Movie", recipient: "Godzilla Minus One" },
        { category: "Best Villain in a Movie", recipient: "Godzilla" }
      ],
      nominations: []
    },
    {
      organization: "Asian Film Awards",
      year: "2024 (17th)",
      wins: [
        { category: "Best Visual Effects", recipient: "Takashi Yamazaki, Kiyoko Shibuya, Masaki Takahashi, Tatsuji Nojima" },
        { category: "Best Sound", recipient: "Hisashi Takeuchi" }
      ],
      nominations: [
        { category: "Best Supporting Actress", recipient: "Minami Hamabe" }
      ]
    },
    {
      organization: "Blue Ribbon Awards",
      year: "2024 (66th)",
      wins: [
        { category: "Best Film", recipient: "Godzilla Minus One" },
        { category: "Best Actor", recipient: "Ryunosuke Kamiki" },
        { category: "Best Supporting Actress", recipient: "Minami Hamabe" }
      ],
      nominations: []
    },
    {
      organization: "Seattle Film Critics Society",
      year: "2024",
      wins: [
        { category: "Best International Film", recipient: "Godzilla Minus One" },
        { category: "Best Visual Effects", recipient: "Takashi Yamazaki, Kiyoko Shibuya, Masaki Takahashi, Tatsuji Nojima" },
        { category: "Villain of the Year", recipient: "Godzilla" }
      ],
      nominations: []
    },
    {
      organization: "Austin Film Critics Association",
      year: "2024 (19th)",
      wins: [
        { category: "Best International Film", recipient: "Godzilla Minus One" }
      ],
      nominations: []
    }
  ],
  cast: [
    {
      actor: "Ryunosuke Kamiki",
      role: "Kōichi Shikishima",
      description: "A former kamikaze pilot tortured by survivor's guilt who seeks redemption defending post-war Japan"
    },
    {
      actor: "Minami Hamabe",
      role: "Noriko Ōishi",
      description: "A resilient survivor of the Tokyo firebombing who builds a family with Shikishima and baby Akiko"
    },
    {
      actor: "Yuki Yamada",
      role: "Shirō Mizushima",
      description: "A spirited young crewman on the minesweeper Shinsei Maru eager to prove his courage"
    },
    {
      actor: "Munetaka Aoki",
      role: "Sōsaku Tachibana",
      description: "A former naval aviation mechanic who survived the Odo Island massacre and restores the Shinden fighter"
    },
    {
      actor: "Hidetaka Yoshioka",
      role: "Kenji Noda",
      description: "A brilliant former naval technical officer and engineer who devises Operation Wada"
    },
    {
      actor: "Sakura Ando",
      role: "Sumiko Ōta",
      description: "Shikishima's grieving neighbor who lost her children in the bombings and helps raise baby Akiko"
    },
    {
      actor: "Kuranosuke Sasaki",
      role: "Yōji Akitsu",
      description: "The battle-hardened and steadfast captain of the wooden minesweeper Shinsei Maru"
    },
    {
      actor: "Mio Tanaka",
      role: "Captain Tatsuo Hotta",
      description: "Former captain of the destroyer Yukikaze who commands the Operation Wada volunteer naval flotilla"
    },
    {
      actor: "Sae Nagatani",
      role: "Akiko",
      description: "An orphaned infant girl taken in and raised by Noriko and Shikishima in post-war Tokyo"
    }
  ],
  videos: [
    {
      title: "Godzilla Minus One - Official Trailer",
      url: "https://www.youtube.com/watch?v=nAYKaslCXPc",
      youtubeId: "nAYKaslCXPc"
    },
    {
      title: "Godzilla Minus One - Official Teaser Trailer",
      url: "https://www.youtube.com/watch?v=r7DqccP1Q_4",
      youtubeId: "r7DqccP1Q_4"
    }
  ],
  trailerLink: "https://www.youtube.com/watch?v=nAYKaslCXPc",
  music: [
    {
      provider: "Spotify",
      url: "https://open.spotify.com/album/493OkghuQsDbJMa0krFlSz",
      icon: "pics/MusicWebsiteLogos/spotify.png",
      label: "Listen to Godzilla Minus One Soundtrack on Spotify"
    },
    {
      provider: "Apple Music",
      url: "https://music.apple.com/in/album/godzilla-minus-one-original-soundtrack/1713188955",
      icon: "pics/MusicWebsiteLogos/itunes.png",
      label: "Listen to Godzilla Minus One Soundtrack on Apple Music"
    }
  ],
  watchOnline: [
    {
      provider: "Netflix",
      platform: "Netflix",
      url: "https://www.netflix.com/title/81767635",
      icon: "pics/WatchOnline/netflix.png",
      label: "Watch on Netflix",
      lang: "Japanese, English"
    }
  ],
  bookings: [],
  articles: [
    {
      headline: "Godzilla Minus One review: The best Godzilla film ever",
      url: "https://www.indiatoday.in/movies/reviews/story/godzilla-minus-one-review-the-best-godzilla-film-ever-2550175-2024-06-07",
      author: "India Today",
      date: "June 7, 2024",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus One movie review: Takashi Yamazaki’s glorious modern-day monsterpiece",
      url: "https://www.thehindu.com/entertainment/movies/godzilla-minus-one-movie-review-takashi-yamazakis-glorious-modern-day-monsterpiece/article68242570.ece",
      author: "The Hindu",
      date: "June 2, 2024",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus One Review: The Japanese King of the Monsters Reigns Supreme",
      url: "https://www.denofgeek.com/movies/godzilla-minus-one-review-japanese-king/",
      author: "Den of Geek",
      date: "December 2023",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus One movie review & film summary (2023) — A towering monster movie triumph",
      url: "https://www.rogerebert.com/reviews/godzilla-minus-one-movie-review-2023",
      author: "Roger Ebert",
      date: "December 2023",
      section: "Critic Reviews"
    },
    {
      headline: "Godzilla Minus One review: Takashi Yamazaki's thunderously entertaining monster epic",
      url: "https://www.theguardian.com/film/2023/dec/17/godzilla-minus-one-review-takashi-yamazaki-a-thunderously-entertaining-sequel",
      author: "The Guardian",
      date: "December 17, 2023",
      section: "Critic Reviews"
    }
  ],
  similar: [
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
  wikipedia: "https://en.wikipedia.org/wiki/Godzilla_Minus_One",
  imdb: "https://www.imdb.com/title/tt23289160/",
  filePath: "E:/OakShow/GodzillaMinusOne.html"
};

// 2. Update movies.json
console.log('Updating movies.json...');
let movies = JSON.parse(fs.readFileSync(moviesPath, 'utf8'));
const mIndex = movies.findIndex(m => m.id === 'GodzillaMinusOne' || m.filename === 'GodzillaMinusOne.html');
if (mIndex !== -1) {
  movies[mIndex] = godzillaMinusOneMovie;
  console.log('Updated existing GodzillaMinusOne entry in movies.json');
} else {
  movies.unshift(godzillaMinusOneMovie);
  console.log('Inserted new GodzillaMinusOne entry into movies.json');
}

// Also update similar arrays in other Godzilla movies
movies.forEach(m => {
  if (m.id === 'GodzillavsKong' || m.id === 'GodzillaKingoftheMonsters') {
    if (!Array.isArray(m.similar)) m.similar = [];
    const hasMinusOne = m.similar.some(s => s.link === 'GodzillaMinusOne.html');
    if (!hasMinusOne) {
      m.similar.unshift({
        title: "Godzilla Minus One",
        link: "GodzillaMinusOne.html",
        poster: "pics/Films/GodzillaMinusOne/1.jpg"
      });
      console.log(`Updated similar in ${m.id} to link to GodzillaMinusOne.html`);
    }
  }
});

fs.writeFileSync(moviesPath, JSON.stringify(movies, null, 2), 'utf8');
console.log(`Saved movies.json (${movies.length} total entries).`);

// 3. Update search_index.json
console.log('Updating search_index.json...');
let searchIndex = JSON.parse(fs.readFileSync(searchIndexPath, 'utf8'));
const searchItem = {
  id: "GodzillaMinusOne",
  slug: "godzilla-minus-one",
  title: "Godzilla Minus One",
  type: "movie",
  category: "International",
  year: "2023",
  genre: "Action, Sci-Fi, Drama, Monster, Period War, Horror",
  language: "Japanese",
  poster: "pics/Films/GodzillaMinusOne/1.jpg",
  score: 8.5,
  filename: "GodzillaMinusOne.html",
  fileName: "GodzillaMinusOne.html",
  releaseDate: "November 3, 2023",
  status: "released",
  director: "Takashi Yamazaki",
  url: "GodzillaMinusOne.html",
  ratings: godzillaMinusOneMovie.ratings.slice(0, 3)
};

const sIdx = searchIndex.findIndex(s => s.id === 'GodzillaMinusOne' || s.url === 'GodzillaMinusOne.html');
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
    movieId: "GodzillaMinusOne",
    movieTitle: "Godzilla Minus One",
    title: "Godzilla Minus One review: The best Godzilla film ever",
    source: "India Today",
    date: "June 7, 2024",
    url: "https://www.indiatoday.in/movies/reviews/story/godzilla-minus-one-review-the-best-godzilla-film-ever-2550175-2024-06-07",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusOne",
    movieTitle: "Godzilla Minus One",
    title: "Godzilla Minus One movie review: Takashi Yamazaki’s glorious modern-day monsterpiece",
    source: "The Hindu",
    date: "June 2, 2024",
    url: "https://www.thehindu.com/entertainment/movies/godzilla-minus-one-movie-review-takashi-yamazakis-glorious-modern-day-monsterpiece/article68242570.ece",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusOne",
    movieTitle: "Godzilla Minus One",
    title: "Godzilla Minus One Review: The Japanese King of the Monsters Reigns Supreme",
    source: "Den of Geek",
    date: "December 2023",
    url: "https://www.denofgeek.com/movies/godzilla-minus-one-review-japanese-king/",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusOne",
    movieTitle: "Godzilla Minus One",
    title: "Godzilla Minus One movie review & film summary (2023) — A towering monster movie triumph",
    source: "Roger Ebert",
    date: "December 2023",
    url: "https://www.rogerebert.com/reviews/godzilla-minus-one-movie-review-2023",
    category: "Critic Reviews"
  },
  {
    movieId: "GodzillaMinusOne",
    movieTitle: "Godzilla Minus One",
    title: "Godzilla Minus One review: Takashi Yamazaki's thunderously entertaining monster epic",
    source: "The Guardian",
    date: "December 17, 2023",
    url: "https://www.theguardian.com/film/2023/dec/17/godzilla-minus-one-review-takashi-yamazaki-a-thunderously-entertaining-sequel",
    category: "Critic Reviews"
  }
];

newsToAdd.forEach((n, idx) => {
  const fIdx = news.findIndex(item => item.url === n.url);
  const newsObj = {
    id: `godzilla-minus-one-news-${idx + 1}`,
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

// 5. Ensure image directories and copy pictures
const srcPicsDir = path.join(rootDir, 'pics', 'Films', 'GodzillaMinusOne');
const distPicsFilmsDir = path.join(rootDir, 'dist', 'pics', 'Films', 'GodzillaMinusOne');
const picsGodzillaDir = path.join(rootDir, 'pics', 'GodzillaMinusOne');
const distPicsGodzillaDir = path.join(rootDir, 'dist', 'pics', 'GodzillaMinusOne');

[distPicsFilmsDir, picsGodzillaDir, distPicsGodzillaDir].forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

if (fs.existsSync(srcPicsDir)) {
  const files = fs.readdirSync(srcPicsDir);
  for (const f of files) {
    const sFile = path.join(srcPicsDir, f);
    fs.copyFileSync(sFile, path.join(distPicsFilmsDir, f));
    fs.copyFileSync(sFile, path.join(picsGodzillaDir, f));
    fs.copyFileSync(sFile, path.join(distPicsGodzillaDir, f));
  }
  console.log(`Copied ${files.length} images to all destination directories.`);
}

// 6. Generate GodzillaMinusOne.html template (matching the standalone single-page application structure)
// Dynamically check bundle assets in dist/assets or dist/index.html
let jsBundle = '/assets/index-DWNGhiIa.js';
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
          document.title = readable + ' (2023) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow';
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
  
  <title>Godzilla Minus One (2023) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow</title>
  <meta name="description" content="In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic." />
  <meta name="keywords" content="OakShow, movie reviews, ratings, cinema, Hollywood, Bollywood, Tollywood, Mollywood, Kollywood, upcoming movies, release calendar, critic reviews, showtimes, BookMyShow" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="https://oakshow.in/GodzillaMinusOne.html" />
  
  <!-- OpenGraph Metadata -->
  <meta property="og:site_name" content="OakShow" />
  <meta property="og:title" content="Godzilla Minus One (2023) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta property="og:description" content="In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic." />
  <meta property="og:type" content="video.movie" />
  <meta property="og:url" content="https://oakshow.in/GodzillaMinusOne.html" />
  <meta property="og:image" content="https://oakshow.in/pics/Films/GodzillaMinusOne/2.jpg" />

  <!-- Twitter Card Metadata -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@OakShow" />
  <meta name="twitter:creator" content="@OakShow" />
  <meta name="twitter:title" content="Godzilla Minus One (2023) All Ratings, Reviews, Songs, Videos, Bookings and News — OakShow" />
  <meta name="twitter:description" content="In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic." />
  <meta name="twitter:image" content="https://oakshow.in/pics/Films/GodzillaMinusOne/2.jpg" />

  <!-- Schema.org JSON-LD Organization Data -->
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Movie",
  "name": "Godzilla Minus One",
  "description": "In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic.",
  "image": "https://oakshow.in/pics/Films/GodzillaMinusOne/2.jpg",
  "url": "https://oakshow.in/GodzillaMinusOne.html",
  "datePublished": "November 3, 2023",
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

      <h1>Godzilla Minus One (2023)</h1>
      <p><strong>Director:</strong> Takashi Yamazaki | <strong>Release Date:</strong> November 3, 2023 | <strong>Genre:</strong> Action, Sci-Fi, Drama, Monster, Period War, Horror | <strong>Language:</strong> Japanese</p>
      <p>In post-war Japan devastated by World War II, a traumatized kamikaze pilot wracked with survivor's guilt joins fellow veterans and citizens to confront a towering, radioactive behemoth rising from the ocean depths in Takashi Yamazaki's Oscar-winning monster epic.</p>
      <p><strong>Watch Online:</strong> <a href="https://www.netflix.com/title/81767635" target="_blank" rel="noopener noreferrer">Watch on Netflix</a></p>
      <p><a href="https://oakshow.in/">Explore OakShow Entertainment</a></p>
    
</div>
</noscript>
</body>
</html>`;

fs.writeFileSync(path.join(rootDir, 'GodzillaMinusOne.html'), htmlTemplate, 'utf8');
fs.writeFileSync(path.join(rootDir, 'dist', 'GodzillaMinusOne.html'), htmlTemplate, 'utf8');
console.log('Successfully saved GodzillaMinusOne.html in both root and dist/ directories.');

console.log('=== Finished Successfully Adding Godzilla Minus One (2023) ===');
