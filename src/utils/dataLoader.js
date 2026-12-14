/**
 * OakShow Lazy Data Loader with In-Memory Cache
 *
 * Ensures heavy JSON datasets (movies, series, releases, search index, etc.)
 * are split into separate Vite async chunks and fetched ONLY when needed.
 */

import { MOVIE_SHARD_LOADERS } from '../generated/movieShardLoaders';

const promiseCache = new Map();
const valueCache = new Map();
const shardValueCache = new Map();

function loadCached(key, importer, transform = (d) => d) {
  if (promiseCache.has(key)) return promiseCache.get(key);
  const p = importer().then((mod) => {
    const val = transform(mod.default !== undefined ? mod.default : mod);
    valueCache.set(key, val);
    return val;
  });
  promiseCache.set(key, p);
  return p;
}

export function getCachedData(key) {
  return valueCache.get(key);
}

export function loadHomeBootstrap() {
  return loadCached('homeBootstrap', () => import('../generated/homeBootstrap.json'));
}

export function loadMoviesLite() {
  return loadCached('moviesLite', () => import('../generated/moviesLite.json'));
}

export function loadMovieShardMap() {
  return loadCached('movieShardMap', () => import('../generated/movieShardMap.json'));
}

export function loadSeriesLite() {
  return loadCached('seriesLite', () => import('../generated/seriesLite.json'));
}

export function loadSeriesFull() {
  return loadCached(
    'seriesFull',
    () => import('../../data/series.json'),
    (raw) => {
      const seen = new Set();
      const list = [];
      for (const s of raw || []) {
        if (!s) continue;
        const id = (s.id || '').toLowerCase();
        if (seen.has(id)) continue;
        seen.add(id);
        list.push(s);
      }
      return list;
    }
  );
}

export function loadReleasesData() {
  return loadCached('releases', () => import('../../data/releases.json'));
}

export function loadReviewsData() {
  return loadCached('reviews', () => import('../../data/reviews.json'));
}

export function loadCriticsData() {
  return loadCached('critics', () => import('../../data/critics.json'));
}

export function loadGamesData() {
  return loadCached('games', () => import('../../data/games.json'));
}

export function loadBooksData() {
  return loadCached('books', () => import('../../data/books.json'));
}

export function loadSportsData() {
  return loadCached('sports', () => import('../../data/sports.json'));
}

export function loadNewsData() {
  return loadCached('news', () => import('../../data/news.json'));
}

export function loadBlogsData() {
  return loadCached('blogs', () => import('../../data/blogs.json'));
}

export function loadGalleriesData() {
  return loadCached('galleries', () => import('../../data/galleries.json'));
}

export function loadEmergenciesData() {
  return loadCached('emergencies', () => import('../../data/emergencies.json'));
}

export function loadMusicData() {
  return loadCached('music', () => import('../../data/music.json'));
}

export function loadEventsData() {
  return loadCached('events', () => import('../../data/events.json'));
}

export function loadTrailersData() {
  return loadCached('trailers', () => import('../../data/trailers.json'));
}

export function loadSearchIndex() {
  return loadCached('searchIndex', () => import('../../data/search_index.json'));
}

function matchMovieInList(list, cleanId) {
  if (!Array.isArray(list) || !cleanId) return null;
  const cleanAlpha = cleanId.replace(/[^a-z0-9]/g, '');
  return (
    list.find(
      (m) =>
        m.id?.toLowerCase() === cleanId ||
        m.slug?.toLowerCase() === cleanId ||
        m.filename?.toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '') === cleanId ||
        m.fileName?.toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '') === cleanId ||
        (m.aliases && m.aliases.some((a) => String(a).toLowerCase().replace(/^\/+/, '').replace(/\.html$/i, '') === cleanId)) ||
        (cleanAlpha && m.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha)
    ) || null
  );
}

/**
 * Synchronously return a full movie object if its shard is already cached in memory.
 */
export function getCachedFullMovie(rawId) {
  if (!rawId) return null;
  const cleanId = String(rawId).toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '');
  const map = valueCache.get('movieShardMap');
  if (!map) return null;
  const cleanAlpha = cleanId.replace(/[^a-z0-9]/g, '');
  const shardIdx = map.byKey?.[cleanId] ?? map.byTitleKey?.[cleanAlpha];
  if (shardIdx === undefined) return null;
  const shard = shardValueCache.get(shardIdx);
  if (!shard) return null;
  return matchMovieInList(shard, cleanId);
}

/**
 * Resolve & load ONLY the single ~30KB gzipped shard containing the requested movie.
 * Returns null if the slug does not correspond to a movie in the catalog.
 */
export async function loadFullMovieById(rawId) {
  if (!rawId) return null;
  const cleanId = String(rawId).toLowerCase().replace(/^\/+/, '').replace(/\.html$/, '');
  const map = await loadMovieShardMap();
  const cleanAlpha = cleanId.replace(/[^a-z0-9]/g, '');
  const shardIdx = map.byKey?.[cleanId] ?? map.byTitleKey?.[cleanAlpha];
  if (shardIdx === undefined) return null;

  const loader = MOVIE_SHARD_LOADERS[shardIdx];
  if (!loader) return null;

  const shard = await loadCached(`movieShard:${shardIdx}`, loader, (data) => {
    shardValueCache.set(shardIdx, data);
    return data;
  });

  return matchMovieInList(shard, cleanId);
}
