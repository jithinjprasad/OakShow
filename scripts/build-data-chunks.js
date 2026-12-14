/**
 * OakShow Build-Time Data Chunk Generator
 *
 * Splits the 6+ MB data/movies.json and 430+ KB data/series.json into:
 *  1. src/generated/homeBootstrap.json — Tiny (~30 KB) pre-sliced homepage payload (Hero + 7 rails)
 *  2. src/generated/moviesLite.json    — Lightweight catalog metadata for filters, upcoming, OTT & recommendations
 *  3. src/generated/seriesLite.json    — Lightweight series metadata for SeriesHub & RecentReleasesSection
 *  4. src/generated/movieShardMap.json — Fast id/slug/filename/title/alias -> shardIndex lookup + total count
 *  5. src/generated/movieShards/shard-0..31.json — Deterministic full-detail movie shards (~35 movies each)
 *
 * Loaded dynamically via Vite code-splitting so initial JS drops from ~7.7 MB to < 150 KB gzipped!
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.resolve(rootDir, 'data');
const outDir = path.resolve(rootDir, 'src', 'generated');
const shardsDir = path.resolve(outDir, 'movieShards');

const SHARD_COUNT = 32;

function hashToShard(key) {
  let h = 2166136261;
  const s = String(key || '').toLowerCase();
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % SHARD_COUNT;
}

function parseReleaseDateMs(item) {
  if (!item) return 0;
  if (item.releaseDate) {
    const clean = item.releaseDate.replace(/\(.*?\)/g, '').replace(/,/g, ', ').replace(/\s+/g, ' ').trim();
    const t = Date.parse(clean);
    if (!isNaN(t) && t > 0) return t;
    const m = clean.match(/(\d{4})/);
    if (m) return new Date(parseInt(m[1], 10), 0, 1).getTime();
  }
  if (item.year) {
    const y = parseInt(item.year, 10);
    if (!isNaN(y) && y > 0) return new Date(y, 0, 1).getTime();
  }
  return 0;
}

function detectUniverseTag(item) {
  if (!item) return undefined;
  if (item.universe) return item.universe;
  const text = `${item.id || ''} ${item.title || ''} ${item.genre || ''} ${item.plot || ''} ${item.description || ''}`.toLowerCase();
  if (/(dragon\s*ball|dragonball|goku|vegeta|broly|saiyan|dbs\b)/i.test(text)) return 'dragonball';
  if (/(marvel|mcu|avengers|iron man|spider-?man|thor\b|captain america|black panther|doctor strange|ant-man|guardians of the galaxy|deadpool|wolverine|x-men|hulk\b|thanos|eternals|shang-chi|black widow|loki\b|falcon and the winter soldier|wandavision|blade\b)/i.test(text)) return 'marvel';
  if (/(dceu|dc comics|batman|dark knight|superman|justice league|wonder woman|flash\b|joker\b|aquaman|shazam|harley quinn|suicide squad|green lantern|lanterns|peacemaker|supergirl|robin\b|batgirl)/i.test(text)) return 'dc';
  if (/(star\s*wars|jedi|sith|skywalker|mandalorian|darth\b)/i.test(text)) return 'starwars';
  return undefined;
}

function cleanMoviesList(rawMovies) {
  const seen = new Set();
  const list = [];
  for (const m of rawMovies) {
    if (!m) continue;
    const id = (m.id || '').toLowerCase();
    const type = (m.type || '').toLowerCase();
    if (type === 'series' || type === 'episode' || m.isEpisode) continue;
    if (id === 'lanterns' || id.startsWith('lanterns')) continue;
    if (/[sS]\d+[eE]\d+/.test(id) || /dbsepisode/i.test(id) || /\bepisode\s*\d+/i.test(id)) continue;
    if (seen.has(id)) continue;
    seen.add(id);
    list.push(m);
  }
  return list;
}

function cleanSeriesList(rawSeries) {
  const seen = new Set();
  const list = [];
  for (const s of rawSeries) {
    if (!s) continue;
    const id = (s.id || '').toLowerCase();
    if (seen.has(id)) continue;
    seen.add(id);
    list.push(s);
  }
  return list;
}

function pickKeyGalleryImages(gallery) {
  if (!Array.isArray(gallery) || gallery.length === 0) return undefined;
  const picked = [];
  const img1 = gallery.find(g => g?.src && /(?:^|[/\\])1\.(?:jpg|jpeg|png)$/i.test(g.src));
  const img2 = gallery.find(g => g?.src && /(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(g.src));
  if (img1) picked.push({ src: img1.src });
  if (img2 && img2 !== img1) picked.push({ src: img2.src });
  return picked.length > 0 ? picked : undefined;
}

function pickLiteRatings(ratings) {
  if (!Array.isArray(ratings) || ratings.length === 0) return undefined;
  const prioritySources = ['oakshow', 'imdb', 'rotten tomatoes', 'metacritic'];
  const picked = [];
  for (const src of prioritySources) {
    const found = ratings.find(r => r?.source && r.source.toLowerCase() === src && r.score);
    if (found) picked.push({ source: found.source, score: found.score });
  }
  if (picked.length === 0 && ratings[0]?.score) {
    picked.push({ source: ratings[0].source || 'Rating', score: ratings[0].score });
  }
  return picked.length > 0 ? picked : undefined;
}

function pickLiteWatchOnline(watchOnline) {
  if (!Array.isArray(watchOnline) || watchOnline.length === 0) return undefined;
  const valid = watchOnline
    .filter(w => w && w.url && w.url.trim() && w.url !== '#')
    .map(w => ({
      platform: w.platform || w.provider || w.label || '',
      url: w.url
    }));
  return valid.length > 0 ? valid : undefined;
}

function pickLiteBookings(bookings) {
  if (!Array.isArray(bookings) || bookings.length === 0) return undefined;
  const valid = bookings
    .filter(b => b && b.url && b.url.trim() && b.url !== '#')
    .slice(0, 2)
    .map(b => ({
      provider: b.provider || b.label || '',
      url: b.url
    }));
  return valid.length > 0 ? valid : undefined;
}

function pickLiteVideos(videos) {
  if (!Array.isArray(videos) || videos.length === 0) return undefined;
  const v = videos[0];
  if (!v) return undefined;
  const lite = {};
  if (v.title) lite.title = v.title;
  if (v.url) lite.url = v.url;
  if (v.youtubeId) lite.youtubeId = v.youtubeId;
  return Object.keys(lite).length > 0 ? [lite] : undefined;
}

function toLiteMovie(m, includeDescription = false) {
  const obj = {
    id: m.id,
    title: m.title
  };
  if (m.slug && m.slug !== m.id) obj.slug = m.slug;
  if (m.filename) obj.filename = m.filename;
  else if (m.fileName) obj.filename = m.fileName;
  if (m.category) obj.category = m.category;
  if (m.year) obj.year = m.year;
  if (m.releaseDate) obj.releaseDate = m.releaseDate;
  if (m.status) obj.status = m.status;
  if (m.language) obj.language = m.language;
  if (m.genre) obj.genre = m.genre;
  if (m.duration && m.duration !== 'N/A') obj.duration = m.duration;
  if (m.score !== undefined && m.score !== null) obj.score = m.score;
  if (m.poster) obj.poster = m.poster;
  if (m.banner) obj.banner = m.banner;
  if (m.folder) obj.folder = m.folder;

  const universe = detectUniverseTag(m);
  if (universe) obj.universe = universe;

  if (Array.isArray(m.aliases) && m.aliases.length > 0) obj.aliases = m.aliases;

  if (includeDescription) {
    const rawDesc = m.description || m.plot;
    if (rawDesc) {
      obj.description = rawDesc.length > 260 ? `${rawDesc.slice(0, 257).trim()}...` : rawDesc;
    }
  }

  const ratings = pickLiteRatings(m.ratings);
  if (ratings) obj.ratings = ratings;

  const gallery = pickKeyGalleryImages(m.gallery);
  if (gallery) obj.gallery = gallery;

  const watchOnline = pickLiteWatchOnline(m.watchOnline);
  if (watchOnline) obj.watchOnline = watchOnline;

  const bookings = pickLiteBookings(m.bookings);
  if (bookings) obj.bookings = bookings;

  const videos = pickLiteVideos(m.videos);
  if (videos) obj.videos = videos;

  return obj;
}

function toLiteSeries(s) {
  const obj = {
    id: s.id,
    title: s.title,
    type: 'series'
  };
  if (s.slug && s.slug !== s.id) obj.slug = s.slug;
  if (s.filename) obj.filename = s.filename;
  if (s.category) obj.category = s.category;
  if (s.year) obj.year = s.year;
  if (s.releaseDate) obj.releaseDate = s.releaseDate;
  if (s.status) obj.status = s.status;
  if (s.language) obj.language = s.language;
  if (s.genre) obj.genre = s.genre;
  if (s.seasons) obj.seasons = s.seasons;
  if (s.score !== undefined && s.score !== null) obj.score = s.score;
  if (s.poster) obj.poster = s.poster;
  if (s.banner) obj.banner = s.banner;
  if (s.folder) obj.folder = s.folder;
  if (s.network) obj.network = s.network;
  if (Array.isArray(s.episodes)) obj.episodeCount = s.episodes.length;
  if (Array.isArray(s.seasonsData)) obj.seasonCount = s.seasonsData.length;

  const rawDesc = s.description || s.plot;
  if (rawDesc) {
    obj.description = rawDesc.length > 220 ? `${rawDesc.slice(0, 217).trim()}...` : rawDesc;
  }

  const ratings = pickLiteRatings(s.ratings);
  if (ratings) obj.ratings = ratings;

  const gallery = pickKeyGalleryImages(s.gallery);
  if (gallery) obj.gallery = gallery;

  const watchOnline = pickLiteWatchOnline(s.watchOnline);
  if (watchOnline) obj.watchOnline = watchOnline;

  const videos = pickLiteVideos(s.videos);
  if (videos) obj.videos = videos;

  return obj;
}

function run() {
  const rawMovies = JSON.parse(fs.readFileSync(path.join(dataDir, 'movies.json'), 'utf8'));
  const rawSeries = JSON.parse(fs.readFileSync(path.join(dataDir, 'series.json'), 'utf8'));

  const cleanMovies = cleanMoviesList(rawMovies);
  const cleanSeries = cleanSeriesList(rawSeries);

  fs.mkdirSync(shardsDir, { recursive: true });

  // Build 32 deterministic movie shards + lookup map
  const shards = Array.from({ length: SHARD_COUNT }, () => []);
  const byKey = {};
  const byTitleKey = {};

  for (const m of cleanMovies) {
    const idLower = (m.id || '').toLowerCase();
    const shardIdx = hashToShard(idLower || m.title);
    shards[shardIdx].push(m);

    if (idLower) byKey[idLower] = shardIdx;
    if (m.slug) byKey[m.slug.toLowerCase()] = shardIdx;
    const fname = (m.filename || m.fileName || '').toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '');
    if (fname) byKey[fname] = shardIdx;
    if (Array.isArray(m.aliases)) {
      for (const a of m.aliases) {
        const cleanAlias = String(a).toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '');
        if (cleanAlias) byKey[cleanAlias] = shardIdx;
      }
    }
    const titleKey = (m.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (titleKey && byTitleKey[titleKey] === undefined) {
      byTitleKey[titleKey] = shardIdx;
    }
  }

  for (let i = 0; i < SHARD_COUNT; i++) {
    fs.writeFileSync(
      path.join(shardsDir, `shard-${i}.json`),
      JSON.stringify(shards[i]),
      'utf8'
    );
  }

  const shardMap = {
    totalMovies: cleanMovies.length,
    shardCount: SHARD_COUNT,
    byKey,
    byTitleKey
  };
  fs.writeFileSync(
    path.join(outDir, 'movieShardMap.json'),
    JSON.stringify(shardMap),
    'utf8'
  );

  // Identify Hero spotlight candidates & upcoming movies so only they carry description in lite catalog
  const now = Date.now();
  const heroIds = new Set(
    [...cleanMovies]
      .filter(m => m.poster && m.ratings && m.ratings.length > 0)
      .sort((a, b) => {
        const yearA = parseInt(a.year || '0', 10);
        const yearB = parseInt(b.year || '0', 10);
        if (yearB !== yearA) return yearB - yearA;
        const dateA = new Date(a.releaseDate || '1970-01-01').getTime() || 0;
        const dateB = new Date(b.releaseDate || '1970-01-01').getTime() || 0;
        return dateB - dateA;
      })
      .slice(0, 12)
      .map(m => m.id)
  );

  const moviesLite = cleanMovies.map(m => {
    const isUpcoming = (m.status || '').toLowerCase().trim() === 'upcoming';
    const needsDesc = isUpcoming || heroIds.has(m.id);
    return toLiteMovie(m, needsDesc);
  });
  const seriesLite = cleanSeries.map(toLiteSeries);

  fs.writeFileSync(path.join(outDir, 'moviesLite.json'), JSON.stringify(moviesLite), 'utf8');
  fs.writeFileSync(path.join(outDir, 'seriesLite.json'), JSON.stringify(seriesLite), 'utf8');

  // Pre-slice homepage bootstrap JSON (~30 KB) for sub-100KB initial home load
  const heroMovies = [...moviesLite]
    .filter(m => m.poster && m.ratings && m.ratings.length > 0)
    .sort((a, b) => {
      const yearA = parseInt(a.year || '0', 10);
      const yearB = parseInt(b.year || '0', 10);
      if (yearB !== yearA) return yearB - yearA;
      const dateA = new Date(a.releaseDate || '1970-01-01').getTime() || 0;
      const dateB = new Date(b.releaseDate || '1970-01-01').getTime() || 0;
      return dateB - dateA;
    })
    .slice(0, 10);

  const latestBlockbusters = [...moviesLite]
    .filter(m => {
      const statusLower = (m.status || '').toLowerCase().trim();
      if (statusLower === 'upcoming' || statusLower.includes('postponed')) return false;
      const releaseTime = parseReleaseDateMs(m);
      if (releaseTime > 0 && releaseTime > now) return false;
      return true;
    })
    .sort((a, b) => {
      const timeA = parseReleaseDateMs(a);
      const timeB = parseReleaseDateMs(b);
      if (timeB !== timeA) return timeB - timeA;
      return (a.title || '').localeCompare(b.title || '');
    })
    .slice(0, 12);

  const allUpcoming = moviesLite
    .filter(m => {
      const statusLower = (m.status || '').toLowerCase().trim();
      if (statusLower === 'released') return false;
      if (statusLower === 'upcoming') return true;
      const hasRatings = Array.isArray(m.ratings) && m.ratings.length > 0;
      if (hasRatings) return false;
      const releaseTime = parseReleaseDateMs(m);
      return releaseTime > 0 && releaseTime > now;
    })
    .sort((a, b) => {
      const pA = a.id === 'Digger' ? 2 : 999;
      const pB = b.id === 'Digger' ? 2 : 999;
      if (pA !== pB) return pA - pB;
      const isPostponedA = (a.releaseDate && a.releaseDate.toLowerCase().includes('postponed')) ? 1 : 0;
      const isPostponedB = (b.releaseDate && b.releaseDate.toLowerCase().includes('postponed')) ? 1 : 0;
      if (isPostponedA !== isPostponedB) return isPostponedA - isPostponedB;
      const timeA = parseReleaseDateMs(a) || Infinity;
      const timeB = parseReleaseDateMs(b) || Infinity;
      if (timeA === Infinity && timeB === Infinity) return 0;
      return timeA - timeB;
    });

  const allOtt = moviesLite
    .filter(m => m.watchOnline && Array.isArray(m.watchOnline) && m.watchOnline.some(w => w.url && w.url.trim() && w.url !== '#'))
    .sort((a, b) => {
      const timeA = parseReleaseDateMs(a);
      const timeB = parseReleaseDateMs(b);
      if (timeB !== timeA) return timeB - timeA;
      return (a.title || '').localeCompare(b.title || '');
    });

  const homeBootstrap = {
    totalMovies: moviesLite.length,
    heroMovies,
    latestBlockbusters,
    upcomingTop12: allUpcoming.slice(0, 12),
    upcomingTotal: allUpcoming.length,
    ottTop12: allOtt.slice(0, 12),
    ottTotal: allOtt.length,
    indianTop12: moviesLite.filter(m => m.category === 'Indian').slice(0, 12),
    hollywoodTop12: moviesLite.filter(m => m.category === 'Hollywood').slice(0, 12),
    internationalTop12: moviesLite.filter(m => m.category === 'International').slice(0, 12),
    seriesTop12: seriesLite.slice(0, 12)
  };
  fs.writeFileSync(path.join(outDir, 'homeBootstrap.json'), JSON.stringify(homeBootstrap), 'utf8');

  // Build static shard loader registry so Vite cleanly creates 32 async chunks
  const loaderLines = [
    '// Auto-generated by scripts/build-data-chunks.js — do not edit manually',
    'export const MOVIE_SHARD_LOADERS = {'
  ];
  for (let i = 0; i < SHARD_COUNT; i++) {
    loaderLines.push(`  ${i}: () => import('./movieShards/shard-${i}.json'),`);
  }
  loaderLines.push('};');
  loaderLines.push('');
  fs.writeFileSync(path.join(outDir, 'movieShardLoaders.js'), loaderLines.join('\n'), 'utf8');

  const homeKb = (fs.statSync(path.join(outDir, 'homeBootstrap.json')).size / 1024).toFixed(1);
  const moviesLiteKb = (fs.statSync(path.join(outDir, 'moviesLite.json')).size / 1024).toFixed(1);
  const seriesLiteKb = (fs.statSync(path.join(outDir, 'seriesLite.json')).size / 1024).toFixed(1);
  const mapKb = (fs.statSync(path.join(outDir, 'movieShardMap.json')).size / 1024).toFixed(1);
  console.log(`✅ Built data chunks: ${cleanMovies.length} movies -> homeBootstrap.json (${homeKb} KB), moviesLite.json (${moviesLiteKb} KB), movieShardMap.json (${mapKb} KB), ${SHARD_COUNT} shards; ${cleanSeries.length} series -> seriesLite.json (${seriesLiteKb} KB).`);
}

run();
