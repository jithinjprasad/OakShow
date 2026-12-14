/**
 * OakShow Multi-Page Static Site Generator (SSG) Prerender Script
 * 
 * Generates standalone, crawler-friendly, metadata-complete .html files in dist/
 * for all movies, web series, category hubs, emergencies, and archives.
 * 
 * Preserves 100% of backlinks, canonical URLs, and OpenGraph social previews (WhatsApp/FB/X).
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const dataDir = path.resolve(rootDir, 'data');

const DOMAIN = 'https://oakshow.in';

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function escapeXml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatDateIso(dateObj) {
  const y = dateObj.getUTCFullYear();
  const m = String(dateObj.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseToIsoDate(rawStr, maxIsoDate) {
  if (!rawStr) return null;
  const cleaned = String(rawStr)
    .replace(/\(.*?\)/g, '')
    .replace(/,/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return null;

  // Handle DD-MM-YYYY format (common in OakShow blogs/reviews)
  const dmyMatch = cleaned.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
  if (dmyMatch) {
    const dt = new Date(Date.UTC(parseInt(dmyMatch[3], 10), parseInt(dmyMatch[2], 10) - 1, parseInt(dmyMatch[1], 10)));
    if (!isNaN(dt.getTime())) {
      const iso = formatDateIso(dt);
      return iso > maxIsoDate ? maxIsoDate : iso;
    }
  }

  const ts = Date.parse(cleaned);
  if (!isNaN(ts)) {
    const dt = new Date(ts);
    const yr = dt.getUTCFullYear();
    if (yr >= 1950 && yr <= 2100) {
      const iso = formatDateIso(dt);
      return iso > maxIsoDate ? maxIsoDate : iso;
    }
  }

  const yrMatch = cleaned.match(/\b((?:19|20)\d{2})\b/);
  if (yrMatch) {
    const iso = `${yrMatch[1]}-01-01`;
    return iso > maxIsoDate ? maxIsoDate : iso;
  }

  return null;
}

function buildSitemapXml({ allMovies, allSeries, allReviews, allCritics, allBlogs }) {
  const todayIso = formatDateIso(new Date());
  const seenUrls = new Set();
  const entries = [];

  const addUrl = (locPath, lastmod, changefreq = 'monthly', priority = '0.7') => {
    const normalizedPath = locPath === '/' ? '/' : `/${String(locPath).replace(/^\/+/, '')}`;
    const fullUrl = normalizedPath === '/' ? `${DOMAIN}/` : `${DOMAIN}${encodeURI(normalizedPath)}`;
    const dedupeKey = fullUrl.toLowerCase();
    if (seenUrls.has(dedupeKey)) return;
    seenUrls.add(dedupeKey);
    entries.push({
      loc: fullUrl,
      lastmod: lastmod || todayIso,
      changefreq,
      priority
    });
  };

  // 1. Homepage
  addUrl('/', todayIso, 'daily', '1.0');

  // 2. Canonical Category Hubs & Specialty Portals (skip duplicate alias pages)
  const canonicalHubs = [
    { path: 'indian.html', freq: 'daily', prio: '0.9' },
    { path: 'hollywood.html', freq: 'daily', prio: '0.9' },
    { path: 'international.html', freq: 'daily', prio: '0.9' },
    { path: 'ott.html', freq: 'daily', prio: '0.9' },
    { path: 'upcoming.html', freq: 'daily', prio: '0.9' },
    { path: 'releases.html', freq: 'daily', prio: '0.9' },
    { path: 'series-hub.html', freq: 'weekly', prio: '0.9' },
    { path: 'OakShowReviews.html', freq: 'weekly', prio: '0.9' },
    { path: 'OakShowBlog.html', freq: 'weekly', prio: '0.85' },
    { path: 'OakShowNews.html', freq: 'daily', prio: '0.85' },
    { path: 'OakShowGalleries.html', freq: 'weekly', prio: '0.8' },
    { path: 'remarks.html', freq: 'monthly', prio: '0.8' },
    { path: 'music.html', freq: 'weekly', prio: '0.75' },
    { path: 'trailers.html', freq: 'weekly', prio: '0.8' },
    { path: 'events.html', freq: 'monthly', prio: '0.7' },
    { path: 'sports-hub.html', freq: 'monthly', prio: '0.7' },
    { path: 'games-books.html', freq: 'monthly', prio: '0.7' },
    { path: 'Careers.html', freq: 'monthly', prio: '0.7' },
    { path: 'emergencies.html', freq: 'monthly', prio: '0.7' },
    { path: 'copyright-policy.html', freq: 'yearly', prio: '0.4' },
    { path: 'Releases2026October.html', freq: 'weekly', prio: '0.8' },
    { path: 'HollywoodReleases2026October.html', freq: 'weekly', prio: '0.8' },
    { path: 'Releases2026April.html', freq: 'monthly', prio: '0.75' },
    { path: 'HollywoodReleases2026April.html', freq: 'monthly', prio: '0.75' },
    { path: 'Releases2026March.html', freq: 'monthly', prio: '0.75' },
    { path: 'HollywoodReleases2026March.html', freq: 'monthly', prio: '0.75' },
    { path: 'Releases2022May.html', freq: 'yearly', prio: '0.6' },
    { path: 'HollywoodReleases2022May.html', freq: 'yearly', prio: '0.6' },
    { path: 'keralafloods.html', freq: 'yearly', prio: '0.5' },
    { path: 'keralafloods2019.html', freq: 'yearly', prio: '0.5' },
    { path: 'coronavirusoutbreak.html', freq: 'yearly', prio: '0.5' }
  ];
  for (const h of canonicalHubs) {
    addUrl(h.path, todayIso, h.freq, h.prio);
  }

  // 3. Valid Movies (deduplicated, sorted newest/upcoming first for optimal crawl priority)
  const validMovies = [];
  const seenMovieIds = new Set();
  for (const m of allMovies || []) {
    if (!m) continue;
    const idLower = (m.id || '').toLowerCase();
    const typeLower = (m.type || '').toLowerCase();
    if (typeLower === 'series' || typeLower === 'episode' || m.isEpisode) continue;
    if (idLower === 'lanterns' || idLower.startsWith('lanterns')) continue;
    if (/[sS]\d+[eE]\d+/.test(idLower) || /dbsepisode/i.test(idLower) || /\bepisode\s*\d+/i.test(idLower)) continue;
    if (seenMovieIds.has(idLower)) continue;

    const fileProp = m.fileName || m.filename;
    const filename = fileProp ? fileProp.replace(/^\/+/, '') : (m.id ? `${m.id}.html` : null);
    if (!filename) continue;
    const fnameLower = filename.toLowerCase();
    if (fnameLower === '30-feel-good-films-to-watch-during-lockdown.html') continue;
    if (fnameLower === 'tags.html' || fnameLower.startsWith('tags/')) continue;

    seenMovieIds.add(idLower);
    const yr = parseInt(m.year, 10) || 0;
    const isUpcoming = (m.status || '').toLowerCase().trim() === 'upcoming';
    validMovies.push({ m, filename, yr, isUpcoming });
  }

  validMovies.sort((a, b) => {
    if (b.yr !== a.yr) return b.yr - a.yr;
    return (b.isUpcoming ? 1 : 0) - (a.isUpcoming ? 1 : 0);
  });

  for (const { m, filename, yr, isUpcoming } of validMovies) {
    const boxOfficeDate = parseToIsoDate(m.boxOffice?.lastUpdated, todayIso);
    const relDate = parseToIsoDate(m.releaseDate, todayIso);
    const yrDate = yr >= 1950 ? (yr >= 2026 ? todayIso : `${yr}-01-01`) : null;

    let lastmod = todayIso;
    if (boxOfficeDate) {
      lastmod = boxOfficeDate;
    } else if (yr >= 2026 || isUpcoming) {
      lastmod = todayIso;
    } else if (relDate) {
      lastmod = relDate;
    } else if (yrDate) {
      lastmod = yrDate > todayIso ? todayIso : yrDate;
    }

    const priority = (yr >= 2026 || isUpcoming) ? '0.9' : (yr >= 2024 ? '0.8' : '0.7');
    const changefreq = (yr >= 2026 || isUpcoming) ? 'weekly' : 'monthly';
    addUrl(filename, lastmod, changefreq, priority);
  }

  // 4. Web Series, Seasons & Episodes
  for (const s of allSeries || []) {
    if (!s) continue;
    const filename = s.filename ? s.filename.replace(/^\/+/, '') : (s.id ? `${s.id}.html` : null);
    if (!filename) continue;
    const yr = parseInt(s.year, 10) || 0;
    const lastmod = (yr >= 2025) ? todayIso : (parseToIsoDate(s.releaseDate || s.year, todayIso) || todayIso);
    addUrl(filename, lastmod, yr >= 2025 ? 'weekly' : 'monthly', yr >= 2025 ? '0.85' : '0.8');

    if (Array.isArray(s.seasonsData)) {
      for (const sd of s.seasonsData) {
        if (!sd?.filename) continue;
        addUrl(sd.filename, lastmod, 'monthly', '0.7');
      }
    }
    if (Array.isArray(s.episodes)) {
      for (const ep of s.episodes) {
        if (!ep?.filename) continue;
        const epDate = parseToIsoDate(ep.airDate, todayIso) || lastmod;
        addUrl(ep.filename, epDate, 'yearly', '0.6');
      }
    }
  }

  // 5. Editorial Blog Articles
  for (const b of allBlogs || []) {
    if (!b?.link) continue;
    const cleanFilename = b.link.replace(/^\/+/, '');
    const blogDate = parseToIsoDate(b.updatedDate || b.date, todayIso) || todayIso;
    addUrl(cleanFilename, blogDate, 'monthly', '0.85');
  }

  // 6. Critic Reviews (canonical root URLs)
  for (const rev of allReviews || []) {
    if (!rev || (!rev.id && !rev.link)) continue;
    const rawName = rev.link ? rev.link.replace(/^\/+/, '') : `${rev.id}.html`;
    const cleanFilename = rawName.endsWith('.html') ? rawName : `${rawName}.html`;
    const revDate = parseToIsoDate(rev.date, todayIso) || todayIso;
    addUrl(cleanFilename, revDate, 'monthly', '0.75');
  }

  // 7. Critic Profiles
  for (const c of allCritics || []) {
    addUrl(`Profiles/CriticProfiles/${c.folder}/index.html`, todayIso, 'monthly', '0.7');
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  ];
  for (const e of entries) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(e.loc)}</loc>`);
    lines.push(`    <lastmod>${e.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${e.changefreq}</changefreq>`);
    lines.push(`    <priority>${e.priority}</priority>`);
    lines.push('  </url>');
  }
  lines.push('</urlset>');
  lines.push('');

  return { xml: lines.join('\n'), totalUrls: entries.length };
}

function getShareImage(item, folderPrefix = 'Films') {
  if (!item) return `${DOMAIN}/favicon.png`;
  
  if (item.poster && /(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(item.poster)) {
    const clean = item.poster.replace(/^[/\\]+/, '');
    return `${DOMAIN}/${clean}`;
  }
  if (Array.isArray(item.gallery)) {
    const found = item.gallery.find(g => g.src && /(?:^|[/\\])2\.(?:jpg|jpeg|png)$/i.test(g.src));
    if (found) {
      const clean = found.src.replace(/^[/\\]+/, '');
      return `${DOMAIN}/${clean}`;
    }
  }
  if (item.id) {
    return `${DOMAIN}/pics/${folderPrefix}/${item.id}/2.jpg`;
  }
  if (item.poster) {
    const clean = item.poster.replace(/^[/\\]+/, '');
    return `${DOMAIN}/${clean}`;
  }
  return `${DOMAIN}/favicon.png`;
}

function generatePrerenderHtml(baseHtml, {
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = 'website',
  schemaJson = null,
  bodyContent = ''
}) {
  const finalTitle = escapeHtml(title || 'OakShow-The One Destination For Everything On Entertainment');
  const finalDesc = escapeHtml(description || 'Unified movie ratings, critic reviews, showtimes, trailers, and ticket bookings across Indian Cinema, Hollywood, and World Entertainment.');
  const finalUrl = canonicalUrl || DOMAIN;
  const finalImage = ogImage || `${DOMAIN}/favicon.png`;

  let html = baseHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${finalTitle}</title>`);

  // Replace Meta Description
  if (html.includes('<meta name="description"')) {
    html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${finalDesc}" />`);
  }

  // Replace Canonical Link
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${finalUrl}" />`);
  }

  // Replace OpenGraph Tags
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${finalTitle}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${finalDesc}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${finalUrl}" />`);
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${ogType}" />`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${finalImage}" />`);

  // Replace Twitter Card Tags
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${finalTitle}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${finalDesc}" />`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${finalImage}" />`);

  // Replace Schema.org JSON-LD if provided
  if (schemaJson) {
    const schemaScript = `<script type="application/ld+json">\n${JSON.stringify(schemaJson, null, 2)}\n</script>`;
    if (html.includes('<script type="application/ld+json">')) {
      html = html.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, schemaScript);
    } else {
      html = html.replace('</head>', `  ${schemaScript}\n</head>`);
    }
  }

  // Inject crawler-friendly semantic fallback into root if present
  if (bodyContent) {
    const noscriptContent = `<noscript>\n<div class="oakshow-crawler-fallback" style="padding:24px;font-family:sans-serif;color:#fff;background:#0d1117;">\n${bodyContent}\n</div>\n</noscript>`;
    if (html.includes('<div id="root"></div>')) {
      html = html.replace('<div id="root"></div>', `<div id="root"></div>\n${noscriptContent}`);
    } else {
      html = html.replace('</body>', `${noscriptContent}\n</body>`);
    }
  }

  return html;
}

function loadJson(filename) {
  const p = path.join(dataDir, filename);
  if (!fs.existsSync(p)) return [];
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (err) {
    console.warn(`[WARN] Could not parse ${filename}:`, err.message);
    return [];
  }
}

async function run() {
  const targetArg = process.argv.find(arg => arg.startsWith('--target=') || arg.startsWith('--movie=') || arg.startsWith('--only='));
  const target = targetArg ? targetArg.split('=')[1].trim().toLowerCase().replace(/\.html$/, '') : null;

  if (target) {
    console.log(`🎯 TARGETED SSG MODE: Prerendering ONLY files matching "${target}". All other movie, series, and hub pages will NOT be touched.`);
  } else {
    console.log('🚀 Starting OakShow Multi-Page Static Site Generator (SSG)...');
  }

  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    console.error('❌ Error: dist/index.html not found! Run "vite build" first.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  let count = 0;

  // 1. Process Movies
  const allMovies = loadJson('movies.json');
  const movies = target
    ? allMovies.filter(m => {
        const fileProp = (m.fileName || m.filename || '').toLowerCase().replace(/\.html$/, '');
        const idProp = (m.id || '').toLowerCase();
        const titleProp = (m.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanTarget = target.replace(/[^a-z0-9]/g, '');
        return idProp === target || fileProp === target || titleProp === cleanTarget;
      })
    : allMovies;

  if (movies.length > 0) {
    console.log(`📦 Prerendering ${movies.length} movie(s)...`);

    for (const m of movies) {
      const fileProp = m.fileName || m.filename;
      const filename = fileProp ? fileProp.replace(/^\/+/, '') : (m.id ? `${m.id}.html` : null);
      if (!filename) continue;
      // Skip blog editorial articles that should be prerendered as editorial articles, not movies
      if (filename.toLowerCase() === '30-feel-good-films-to-watch-during-lockdown.html') continue;

    const outPath = path.join(distDir, filename);
    const outDir = path.dirname(outPath);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    const title = m.metaTitle || `${m.title}${m.year ? ` (${m.year})` : ''} — OakShow`;
    const desc = m.description || m.plot || `Checkout verified ratings, reviews, streaming links, and tickets for ${m.title} on OakShow.`;
    const canonical = `${DOMAIN}/${filename}`;
    const ogImage = getShareImage(m, 'Films');

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Movie',
      'name': m.title,
      'description': desc,
      'image': ogImage,
      'url': canonical,
      'datePublished': m.releaseDate || m.year,
      ...(m.director ? { 'director': { '@type': 'Person', 'name': m.director } } : {}),
      ...(m.ratings && m.ratings.length > 0 ? {
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': m.ratings[0].score,
          'bestRating': '10',
          'ratingCount': '100'
        }
      } : {})
    };

    let watchOnlineLinks = '';
    if (Array.isArray(m.watchOnline) && m.watchOnline.length > 0) {
      watchOnlineLinks = `<p><strong>Watch Online:</strong> ` + m.watchOnline.map(w => `<a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(w.label || w.provider || 'Watch Online')}</a>`).join(' | ') + `</p>`;
    }

    let bookingLinks = '';
    if (Array.isArray(m.bookings) && m.bookings.length > 0) {
      bookingLinks = `<p><strong>Book Tickets:</strong> ` + m.bookings.map(b => `<a href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(b.label || b.provider || 'Book Tickets')}</a>`).join(' | ') + `</p>`;
    }

    const bodyContent = `
      <h1>${escapeHtml(m.title)} ${m.year ? `(${escapeHtml(m.year)})` : ''}</h1>
      <p>${m.director ? `<strong>Director:</strong> ${escapeHtml(m.director)} | ` : ''}${m.releaseDate ? `<strong>Release Date:</strong> ${escapeHtml(m.releaseDate)} | ` : ''}<strong>Genre:</strong> ${escapeHtml(m.genre || 'Cinema')} | <strong>Language:</strong> ${escapeHtml(m.language || 'All')}</p>
      <p>${escapeHtml(desc)}</p>
      ${watchOnlineLinks}
      ${bookingLinks}
      <p><a href="${DOMAIN}/">Explore OakShow Entertainment</a></p>
    `;

    const html = generatePrerenderHtml(baseHtml, {
      title,
      description: desc,
      canonicalUrl: canonical,
      ogImage,
      ogType: 'video.movie',
      schemaJson: schema,
      bodyContent
    });

    fs.writeFileSync(outPath, html, 'utf8');
    count++;

    if (m.aliases && Array.isArray(m.aliases)) {
      for (const alias of m.aliases) {
        const aliasFilename = alias.endsWith('.html') ? alias : `${alias}.html`;
        const aliasOutPath = path.join(distDir, aliasFilename);
        fs.writeFileSync(aliasOutPath, html, 'utf8');
      }
    }
  }
  }

  // 2. Process Web Series
  const allSeries = loadJson('series.json');
  const series = target
    ? allSeries.filter(s => {
        const fileProp = (s.filename || '').toLowerCase().replace(/\.html$/, '');
        const idProp = (s.id || '').toLowerCase();
        return idProp === target || fileProp === target;
      })
    : allSeries;

  if (series.length > 0) {
    console.log(`📦 Prerendering ${series.length} web series...`);

    for (const s of series) {
      const filename = s.filename ? s.filename.replace(/^\/+/, '') : (s.id ? `${s.id}.html` : null);
      if (!filename) continue;

      const outPath = path.join(distDir, filename);
      const outDir = path.dirname(outPath);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    const title = s.metaTitle || `${s.title}${s.year ? ` (${s.year})` : ''} — OakShow`;
    const desc = s.description || s.plot || `Stream and check verified episode ratings for ${s.title} on OakShow.`;
    const canonical = `${DOMAIN}/${filename}`;
    const ogImage = getShareImage(s, 'Serieses');

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'TVSeries',
      'name': s.title,
      'description': desc,
      'image': ogImage,
      'url': canonical,
      'datePublished': s.year || s.releaseDate,
      ...(s.director ? { 'director': { '@type': 'Person', 'name': s.director } } : {})
    };

    let watchOnlineLinks = '';
    if (Array.isArray(s.watchOnline) && s.watchOnline.length > 0) {
      watchOnlineLinks = `<p><strong>Watch Online:</strong> ` + s.watchOnline.map(w => `<a href="${escapeHtml(w.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(w.label || w.provider || 'Watch Online')}</a>`).join(' | ') + `</p>`;
    }

    const bodyContent = `
      <h1>${escapeHtml(s.title)}</h1>
      <p><strong>Genre:</strong> ${escapeHtml(s.genre || 'Web Series')} | <strong>Language:</strong> ${escapeHtml(s.language || 'All')}</p>
      <p>${escapeHtml(desc)}</p>
      ${watchOnlineLinks}
      <p><a href="${DOMAIN}/#/series-hub">Back to Web Series Vault</a></p>
    `;

    const html = generatePrerenderHtml(baseHtml, {
      title,
      description: desc,
      canonicalUrl: canonical,
      ogImage,
      ogType: 'video.tv_show',
      schemaJson: schema,
      bodyContent
    });

    fs.writeFileSync(outPath, html, 'utf8');
    count++;

    // Prerender season pages if present
    if (Array.isArray(s.seasonsData)) {
      for (const sd of s.seasonsData) {
        if (!sd.filename) continue;
        const sOutPath = path.join(distDir, sd.filename);
        const sTitle = `${sd.title || `${s.title} Season ${sd.seasonNumber}`} All Episode Ratings, Reviews and Watch Online — OakShow`;
        const sDesc = `Stream and check verified ratings for ${sd.title || `${s.title} Season ${sd.seasonNumber}`} on OakShow.`;
        const sCanonical = `${DOMAIN}/${sd.filename}`;
        const sHtml = generatePrerenderHtml(baseHtml, {
          title: sTitle,
          description: sDesc,
          canonicalUrl: sCanonical,
          ogImage: sd.poster ? `${DOMAIN}/${sd.poster}` : ogImage,
          ogType: 'video.tv_show',
          bodyContent: `<h1>${escapeHtml(sTitle)}</h1><p>${escapeHtml(sDesc)}</p><p><a href="${DOMAIN}/${filename}">Back to ${escapeHtml(s.title)} Main Page</a></p>`
        });
        fs.writeFileSync(sOutPath, sHtml, 'utf8');
        count++;
      }
    }

    // Prerender individual episodes if present
    if (Array.isArray(s.episodes)) {
      for (const ep of s.episodes) {
        if (!ep.filename) continue;
        const epOutPath = path.join(distDir, ep.filename);
        const epTitle = `${s.title} Episode ${ep.episodeNumber}: ${ep.title} All Ratings, Reviews & Synopsis — OakShow`;
        const epDesc = ep.plot || `Checkout episode ${ep.episodeNumber} of ${s.title} on OakShow.`;
        const epCanonical = `${DOMAIN}/${ep.filename}`;
        const epHtml = generatePrerenderHtml(baseHtml, {
          title: epTitle,
          description: epDesc,
          canonicalUrl: epCanonical,
          ogImage: ep.thumbnail ? `${DOMAIN}/${ep.thumbnail}` : ogImage,
          ogType: 'video.episode',
          bodyContent: `<h1>${escapeHtml(epTitle)}</h1><p>${escapeHtml(epDesc)}</p><p><a href="${DOMAIN}/${filename}">Back to ${escapeHtml(s.title)} Main Page</a></p>`
        });
        fs.writeFileSync(epOutPath, epHtml, 'utf8');
        count++;
      }
    }
  }
  }

  // 3. Process Category Hubs & Specialty Portals
  const allHubs = [
    { filename: 'indian.html', title: 'Indian Cinema (Bollywood, Tollywood, Kollywood & Mollywood) — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Indian movies.' },
    { filename: 'hollywood.html', title: 'Hollywood Studio Blockbusters & Classics — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Hollywood blockbusters.' },
    { filename: 'international.html', title: 'International Cinema, Anime & World Movies — OakShow', desc: 'Explore global cinema, Japanese anime, and European releases on OakShow.' },
    { filename: 'ott.html', title: 'Movies on OTT & Online Streaming Platforms — OakShow', desc: 'Browse movies streaming on Netflix, Amazon Prime Video, Sun NXT, Disney+ Hotstar, SonyLIV, ZEE5, Apple TV, and more.' },
    { filename: 'series-hub.html', title: 'Web Series & Television Shows Vault — OakShow', desc: 'Binge-worthy web series, episode guides, ratings, and streaming platforms.' },
    { filename: 'releases.html', title: 'Cinema Release Matrix & Monthly Calendars — OakShow', desc: 'Complete month-by-month release schedules for Indian and Hollywood films.' },
    { filename: 'upcoming.html', title: 'Upcoming Movies & Premiere Countdown — OakShow', desc: 'Discover anticipated theatrical releases, upcoming blockbusters, exclusive trailers, and advance ticket booking alerts.' },
    { filename: 'Upcoming.html', title: 'Upcoming Movies & Premiere Countdown — OakShow', desc: 'Discover anticipated theatrical releases, upcoming blockbusters, exclusive trailers, and advance ticket booking alerts.' },
    { filename: 'Upcoming2.html', title: 'Upcoming Movies & Premiere Countdown — OakShow', desc: 'Discover anticipated theatrical releases, upcoming blockbusters, exclusive trailers, and advance ticket booking alerts.' },
    { filename: 'Upcoming3.html', title: 'Upcoming Movies & Premiere Countdown — OakShow', desc: 'Discover anticipated theatrical releases, upcoming blockbusters, exclusive trailers, and advance ticket booking alerts.' },
    { filename: 'reviews.html', title: 'OakShow Editorial & Critic Reviews — Certified Ratings & Remarks', desc: 'Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.' },
    { filename: 'reciews.html', title: 'OakShow Editorial & Critic Reviews — Certified Ratings & Remarks', desc: 'Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.' },
    { filename: 'remarks.html', title: 'OakShow Remarks & Meaning Guide — 4 Certified Verdicts', desc: 'Understanding OakShow official verdict remarks: Must Watch, Safe to Watch, Above Average, and Warning.' },
    { filename: 'sports-hub.html', title: 'Sports Tournaments & World Cup Archives — OakShow', desc: '2018 FIFA World Cup, Women\'s Hockey World Cup, and football schedules.' },
    { filename: 'games-books.html', title: 'Video Games & Recommended Literature Shortlists — OakShow', desc: 'Shortlisted top video games and must-read books.' },
    { filename: 'news.html', title: 'OakShow News & Current Affairs Reports — Verified Bulletins', desc: 'Verified cinema headlines, box office milestones, and current affairs reports.' },
    { filename: 'galleries.html', title: 'OakShow Movie Galleries & Character Posters Vault — HD Wallpapers', desc: 'High-definition official movie wallpapers, photoshoot stills, and character posters.' },
    { filename: 'emergencies.html', title: 'Public Emergencies, Helplines & Disaster Relief — OakShow', desc: 'Official helplines, relief funds, and emergency response portals.' },
    { filename: 'music.html', title: 'Soundtracks, Scores & Audio Launches — OakShow', desc: 'Explore official movie soundtracks, audio jukeboxes, and background scores.' },
    { filename: 'trailers.html', title: 'Trailers, Teasers & Video Vault — OakShow', desc: 'High-definition official teasers, promos, and first look trailers.' },
    { filename: 'events.html', title: 'Film Festivals, Award Galas & Cinema Events — OakShow', desc: 'Coverage of film awards, galas, and industry festivals.' },
    { filename: 'copyright-policy.html', title: 'Privacy & Copyright Policy — OakShow', desc: 'Official privacy policy, copyright guidelines, and terms of service for OakShow.' },
    { filename: 'OakShowNews.html', title: 'OakShow News — Verified Cinema & Box Office Bulletins', desc: 'Verified cinema headlines, box office milestones, and current affairs reports.' },
    { filename: 'OakShowGalleries.html', title: 'OakShow Galleries — HD Posters, Wallpapers & Stills', desc: 'High-definition official movie wallpapers, photoshoot stills, character posters.' },
    { filename: 'OakShowReviews.html', title: 'OakShow Reviews — Certified Critic Ratings & Remarks', desc: 'Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.' },
    { filename: 'OakShowRevirews.html', title: 'OakShow Reviews — Certified Critic Ratings & Remarks', desc: 'Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.' },
    { filename: 'OakShowBlog.html', title: 'OakShow Cinema Perspectives & Editorial Essays', desc: 'In-depth cinema features, retrospectives, and cultural commentary.' },
    { filename: 'OakShowBlogs.html', title: 'OakShow Cinema Perspectives & Editorial Essays', desc: 'In-depth cinema features, retrospectives, and cultural commentary.' },
    { filename: 'blogs.html', title: 'OakShow Cinema Perspectives & Editorial Essays', desc: 'In-depth cinema features, retrospectives, and cultural commentary.' },
    { filename: 'OakShowEmergency.html', title: 'Public Emergencies, Helplines & Relief Portals — OakShow', desc: 'Official helplines, relief funds, and disaster management portals.' },
    { filename: 'Careers.html', title: 'Careers at OakShow | Now Become a Critic', desc: 'Be a critic with OakShow. Join the OakForce and publish your movie, series, and video game reviews with full credits.', ogImage: `${DOMAIN}/images/become-a-movie-critic.jpg` },
    { filename: 'careers.html', title: 'Careers at OakShow | Now Become a Critic', desc: 'Be a critic with OakShow. Join the OakForce and publish your movie, series, and video game reviews with full credits.', ogImage: `${DOMAIN}/images/become-a-movie-critic.jpg` },
    { filename: 'HollywoodReleases2022May.html', title: 'Hollywood Movies Released On May 2022 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Hollywood movies released in May 2022 including Top Gun: Maverick.' },
    { filename: 'Releases2022May.html', title: 'Movies Released On May 2022 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for all movies released in May 2022 including Top Gun: Maverick.' },
    { filename: 'HollywoodReleases2026March.html', title: 'Hollywood Movies Released On March 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Hollywood movies released in March 2026 including Project Hail Mary.' },
    { filename: 'Releases2026March.html', title: 'Movies Released On March 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for all movies released in March 2026 including Project Hail Mary.' },
    { filename: 'HollywoodReleases2026April.html', title: 'Hollywood Movies Released On April 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Hollywood movies released in April 2026 including Michael.' },
    { filename: 'Releases2026April.html', title: 'Movies Released On April 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for all movies released in April 2026 including Michael.' },
    { filename: 'HollywoodReleases2026October.html', title: 'Hollywood Movies Released On October 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for Hollywood movies released in October 2026 including Clayface, Love of Your Life, Animals, Whalefall, The Social Reckoning, Matchbox: The Movie, and Verity.' },
    { filename: 'Releases2026October.html', title: 'Movies Released On October 2026 — OakShow', desc: 'Browse verified ratings, reviews, streaming providers and bookings for all movies released in October 2026 including Clayface, Love of Your Life, Udta Teer, Titans, Animals, Whalefall, Hope, The Social Reckoning, Matchbox: The Movie, and Verity.' }
  ];

  const hubs = target
    ? allHubs.filter(h => h.filename.toLowerCase().replace(/\.html$/, '') === target)
    : allHubs;

  if (hubs.length > 0) {
    console.log(`📦 Prerendering ${hubs.length} category hub(s)...`);

    for (const h of hubs) {
      const outPath = path.join(distDir, h.filename);
      const canonical = `${DOMAIN}/${h.filename}`;
      let bodyContent = `
        <h1>${escapeHtml(h.title)}</h1>
        <p>${escapeHtml(h.desc)}</p>
        <p><a href="${DOMAIN}/">Explore OakShow Homepage</a></p>
      `;

      if (h.filename.toLowerCase().startsWith('careers')) {
        bodyContent = `
          <div class="careers-prerender-container" style="max-width:900px;margin:0 auto;padding:24px;font-family:sans-serif;">
            <h1>Careers at OakShow | Now Become a Critic</h1>
            <p>Have you ever dreamed to be a movie/series/game critic? With OakShow, we provide the platform for each and every movie, series, and game buff to explore the world of becoming a critic.</p>
            <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:20px 0;background:#000;">
              <iframe src="https://player.vimeo.com/video/318354607" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="autoplay; fullscreen" allowfullscreen></iframe>
            </div>
            <h3>Submit Your Critic Application</h3>
            <form action="https://formspree.io/oakshow0@gmail.com" method="post" style="display:flex;flex-direction:column;gap:12px;max-width:500px;">
              <input type="text" name="Your Name" placeholder="Your Name" required style="padding:10px;" />
              <input type="email" name="Your Email" placeholder="Your Email" required style="padding:10px;" />
              <input type="tel" name="Phone Number" placeholder="Phone Number" required style="padding:10px;" />
              <textarea name="Message" placeholder="Message & Sample Review" required rows="4" style="padding:10px;"></textarea>
              <input type="submit" value="Submit Application" style="padding:12px;background:#0284c7;color:#fff;border:none;cursor:pointer;font-weight:bold;" />
            </form>
            <div style="margin-top:30px;">
              <p><strong>The OakForce:</strong> "Just For the record, our force is 'Gender Neutral', 'Race Neutral', 'Religious Neutral' and 'Political Neutral', We are the OakForce. PS: Thanks Deadpool 2"</p>
            </div>
          </div>
        `;
      }

      const html = generatePrerenderHtml(baseHtml, {
        title: h.title,
        description: h.desc,
        canonicalUrl: canonical,
        ogImage: h.ogImage || `${DOMAIN}/favicon.png`,
        ogType: 'website',
        bodyContent
      });

      fs.writeFileSync(outPath, html, 'utf8');
      count++;
    }
  }

  // 4. Specific Emergencies
  const allEmergencies = [
    { filename: 'keralafloods.html', title: '2018 Kerala Floods Relief, Helplines & Rescue Portals — OakShow Emergency', desc: 'Official relief funds, district control rooms, emergency helplines and rescue contacts for Kerala Floods 2018.' },
    { filename: 'keralafloods2019.html', title: '2019 Kerala Floods Relief, District Helplines & CMDRF — OakShow Emergency', desc: 'Official relief funds, district control rooms, and emergency helplines for Kerala Floods 2019.' },
    { filename: 'coronavirusoutbreak.html', title: 'COVID-19 Coronavirus Outbreak Helplines, Relief Funds & Advisories — OakShow Emergency', desc: 'Official emergency helplines, testing centers, PM CARES fund and verified medical advisories.' }
  ];

  const emergencies = target
    ? allEmergencies.filter(em => em.filename.toLowerCase().replace(/\.html$/, '') === target)
    : allEmergencies;

  if (emergencies.length > 0) {
    for (const em of emergencies) {
      const outPath = path.join(distDir, em.filename);
      const canonical = `${DOMAIN}/${em.filename}`;
      const html = generatePrerenderHtml(baseHtml, {
        title: em.title,
        description: em.desc,
        canonicalUrl: canonical,
        ogImage: `${DOMAIN}/favicon.png`,
        ogType: 'website'
      });
      fs.writeFileSync(outPath, html, 'utf8');
      count++;
    }
  }

  // 5. Process Critic Reviews
  const allReviews = loadJson('reviews.json');
  const reviews = target
    ? allReviews.filter(rev => {
        const targetClean = target.replace(/[^a-z0-9]/g, '');
        const movieIdMatch = rev.movieId && rev.movieId.toLowerCase().replace(/[^a-z0-9]/g, '') === targetClean;
        const linkMatch = rev.link && rev.link.toLowerCase().replace(/[^a-z0-9]/g, '').includes(targetClean);
        const titleMatch = rev.title && rev.title.toLowerCase().replace(/[^a-z0-9]/g, '').includes(targetClean);
        const idMatch = rev.id && rev.id.toLowerCase().replace(/[^a-z0-9]/g, '').includes(targetClean);
        return movieIdMatch || linkMatch || titleMatch || idMatch;
      })
    : allReviews;

  if (reviews.length > 0) {
    console.log(`📦 Prerendering ${reviews.length} critic review(s)...`);

    for (const rev of reviews) {
      if (!rev.id && !rev.link) continue;
      const filename = rev.link ? rev.link.replace(/^\/+/, '') : `${rev.id}.html`;
      const cleanFilename = filename.endsWith('.html') ? filename : `${filename}.html`;

      const outPath = path.join(distDir, cleanFilename);
      const outDir = path.dirname(outPath);
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }

      const title = `${rev.title || 'OakShow Critic Review'} — Certified Rating & Remarks`;
      const desc = rev.excerpt || rev.fullReview?.slice(0, 160) || `Check verified movie review by ${rev.author} on OakShow.`;
      const canonical = `${DOMAIN}/${cleanFilename}`;
      const ogImage = rev.banner ? `${DOMAIN}/${rev.banner.replace(/^\/+/, '')}` : `${DOMAIN}/favicon.png`;

      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Review',
        'name': rev.title,
        'description': desc,
        'image': ogImage,
        'url': canonical,
        'author': {
          '@type': 'Person',
          'name': rev.author || 'OakShow Critic'
        },
        'reviewRating': {
          '@type': 'Rating',
          'ratingValue': rev.score || 4,
          'bestRating': '5'
        }
      };

      const bodyContent = `
        <h1>${escapeHtml(rev.title)}</h1>
        <p><strong>Reviewer:</strong> ${escapeHtml(rev.author)} | <strong>Verdict:</strong> ${escapeHtml(rev.remark || 'Certified Review')}</p>
        <p>${escapeHtml(desc)}</p>
        <p><a href="${DOMAIN}/OakShowReviews.html">Back to All OakShow Reviews</a></p>
      `;

      const html = generatePrerenderHtml(baseHtml, {
        title,
        description: desc,
        canonicalUrl: canonical,
        ogImage,
        ogType: 'article',
        schemaJson: schema,
        bodyContent
      });

      fs.writeFileSync(outPath, html, 'utf8');
      count++;

      // Also prerender legacy paths in dist/Profiles/CriticProfiles/... so direct visits or crawler hits get the new version
      if (rev.author) {
        const a = rev.author.toLowerCase();
        let authorFolder = 'JithinJPrasad';
        if (a.includes('abhijith')) authorFolder = 'AbhijithAG';
        else if (a.includes('manoj')) authorFolder = 'ManojAswin';
        else if (a.includes('vishnu')) authorFolder = 'VishnuPc';
        else if (a.includes('oakshow')) authorFolder = 'MsMrOakShow';
        else if (a.includes('achuthan')) authorFolder = 'AchuthanKarnnan';

        const legacyRelPath = path.join('Profiles', 'CriticProfiles', authorFolder, cleanFilename);
        const legacyOutPath = path.join(distDir, legacyRelPath);
        const legacyOutDir = path.dirname(legacyOutPath);
        if (!fs.existsSync(legacyOutDir)) {
          fs.mkdirSync(legacyOutDir, { recursive: true });
        }
        fs.writeFileSync(legacyOutPath, html, 'utf8');
        count++;
      }
    }
  }

  // 6. Prerender Critic Profiles
  const allCritics = [
    { id: 'abhijithag', folder: 'AbhijithAG', name: 'Abhijith A G' },
    { id: 'jithinjprasad', folder: 'JithinJPrasad', name: 'Jithin J Prasad' },
    { id: 'achuthankarnnan', folder: 'AchuthanKarnnan', name: 'Achuthan Karnnan' },
    { id: 'manojaswin', folder: 'ManojAswin', name: 'Manoj Aswin' },
    { id: 'vishnupc', folder: 'VishnuPc', name: 'Vishnu P.C' },
    { id: 'msmroakshow', folder: 'MsMrOakShow', name: 'OakShow (Ms. & Mr. OakShow)' }
  ];

  const criticsList = target
    ? allCritics.filter(c => c.id.toLowerCase() === target || c.folder.toLowerCase() === target)
    : allCritics;

  if (criticsList.length > 0) {
    for (const c of criticsList) {
      const profilePath = path.join(distDir, 'Profiles', 'CriticProfiles', c.folder, 'index.html');
      const profileDir = path.dirname(profilePath);
      if (!fs.existsSync(profileDir)) {
        fs.mkdirSync(profileDir, { recursive: true });
      }

      const title = `${c.name} — OakShow Critic Profile`;
      const desc = `Read all certified movie and series reviews by ${c.name} on OakShow.`;
      const canonical = `${DOMAIN}/Profiles/CriticProfiles/${c.folder}/index.html`;
      const ogImage = `${DOMAIN}/favicon.png`;

      const html = generatePrerenderHtml(baseHtml, {
        title,
        description: desc,
        canonicalUrl: canonical,
        ogImage,
        ogType: 'profile',
        bodyContent: `<h1>${escapeHtml(c.name)}</h1><p>${escapeHtml(desc)}</p><p><a href="${DOMAIN}/OakShowReviews.html">Back to All Reviews</a></p>`
      });

      fs.writeFileSync(profilePath, html, 'utf8');
      count++;
    }
  }

  // 7. Prerender Full Editorial Blog Articles (e.g. 30-feel-good-films-to-watch-during-lockdown.html)
  const allBlogs = loadJson('blogs.json');
  const fullBlogs = allBlogs.filter(b => Array.isArray(b.movies) && b.movies.length > 0 && b.link);
  const blogsToRender = target
    ? fullBlogs.filter(b =>
        (b.id || '').toLowerCase() === target ||
        (b.link || '').toLowerCase().replace(/\.html$/, '') === target
      )
    : fullBlogs;

  if (blogsToRender.length > 0) {
    console.log(`📦 Prerendering ${blogsToRender.length} editorial blog article(s)...`);

    for (const b of blogsToRender) {
      const cleanFilename = b.link.replace(/^\/+/, '');
      const canonical = `${DOMAIN}/${cleanFilename}`;
      const title = `${b.title} — OakShow Editorial`;
      const desc = b.excerpt || `Read ${b.title} by ${b.author || 'OakShow Editorial'} on OakShow.`;
      const ogImage = b.image ? `${DOMAIN}/${b.image.replace(/^\/+/, '')}` : `${DOMAIN}/favicon.png`;

      // Copy blog cover image to dist/ so dist is self-contained
      if (b.image) {
        const srcImg = path.join(rootDir, b.image.replace(/^\/+/, ''));
        const dstImg = path.join(distDir, b.image.replace(/^\/+/, ''));
        if (fs.existsSync(srcImg)) {
          fs.mkdirSync(path.dirname(dstImg), { recursive: true });
          fs.copyFileSync(srcImg, dstImg);
        }
      }

      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': b.title,
        'description': desc,
        'image': ogImage,
        'url': canonical,
        'datePublished': '2020-04-03',
        'author': {
          '@type': 'Person',
          'name': b.author || 'Jithin J Prasad'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'OakShow',
          'logo': {
            '@type': 'ImageObject',
            'url': `${DOMAIN}/favicon.png`
          }
        }
      };

      const movieListHtml = b.movies.map(m => {
        const href = m.primaryLink ? `${DOMAIN}/${m.primaryLink.replace(/^\/+/, '')}` : DOMAIN;
        return `<li><strong>#${escapeHtml(String(m.rank))} <a href="${href}">${escapeHtml(m.title)}</a></strong> (${escapeHtml(m.language)} • ${escapeHtml(m.genre)}) — OakShow Rating: ${escapeHtml(m.rating)}<br/>${escapeHtml(m.inShort)}</li>`;
      }).join('\n');

      const bodyContent = `
        <article>
          <h1>${escapeHtml(b.title)}</h1>
          <p><strong>By ${escapeHtml(b.author || 'Jithin J Prasad')}</strong> • Published ${escapeHtml(b.date || '03-04-2020')}</p>
          <p>${escapeHtml(desc)}</p>
          <ol>${movieListHtml}</ol>
          <p><a href="${DOMAIN}/OakShowBlog.html">Back to OakShow Editorial Blogs</a></p>
        </article>
      `;

      const html = generatePrerenderHtml(baseHtml, {
        title,
        description: desc,
        canonicalUrl: canonical,
        ogImage,
        ogType: 'article',
        schemaJson: schema,
        bodyContent
      });

      const outPath = path.join(distDir, cleanFilename);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, html, 'utf8');
      count++;

      // Also prerender under dist/blog/<filename> for legacy /blog/... backlinks
      const legacyBlogPath = path.join(distDir, 'blog', cleanFilename);
      fs.mkdirSync(path.dirname(legacyBlogPath), { recursive: true });
      fs.writeFileSync(legacyBlogPath, html, 'utf8');
      count++;
    }
  }

  // 8. Auto-generate fresh sitemap.xml in both dist/sitemap.xml and public/sitemap.xml
  const { xml: sitemapXml, totalUrls: sitemapCount } = buildSitemapXml({
    allMovies,
    allSeries,
    allReviews,
    allCritics,
    allBlogs: fullBlogs
  });
  const distSitemapPath = path.join(distDir, 'sitemap.xml');
  const publicSitemapPath = path.join(rootDir, 'public', 'sitemap.xml');
  fs.writeFileSync(distSitemapPath, sitemapXml, 'utf8');
  if (fs.existsSync(path.join(rootDir, 'public'))) {
    fs.writeFileSync(publicSitemapPath, sitemapXml, 'utf8');
  }
  console.log(`🗺️  Auto-generated sitemap.xml with ${sitemapCount} canonical URLs -> dist/sitemap.xml & public/sitemap.xml`);

  console.log(`✅ Successfully generated ${count} static prerendered HTML pages in dist/!`);
}

run().catch((err) => {
  console.error('❌ Build failed:', err);
  process.exit(1);
});
