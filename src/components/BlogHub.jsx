import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen, User, Calendar, ArrowRight, ArrowLeft, X, Sparkles,
  ExternalLink, Search, Film, Play, Award, ChevronRight, Home, Tv
} from 'lucide-react';
import ShareBar from './ShareBar';
import { handlePosterError } from '../utils/mediaUtils';
import { updatePageMeta } from '../utils/router';

export default function BlogHub({ blogsData = [], onNavigate, initialBlogId = null }) {
  const findBlogById = (id) => {
    if (!id) return null;
    const clean = String(id).toLowerCase().replace(/\.html$/, '');
    return (blogsData || []).find(b =>
      b.id?.toLowerCase() === clean ||
      b.link?.toLowerCase().replace(/\.html$/, '').includes(clean)
    ) || null;
  };

  // Full-page editorial article (e.g. 30-feel-good-films-to-watch-during-lockdown)
  const activeArticle = useMemo(() => {
    const matched = findBlogById(initialBlogId);
    if (matched && Array.isArray(matched.movies) && matched.movies.length > 0) {
      return matched;
    }
    return null;
  }, [blogsData, initialBlogId]);

  const [selectedBlog, setSelectedBlog] = useState(() => {
    const matched = findBlogById(initialBlogId);
    if (matched && (!Array.isArray(matched.movies) || matched.movies.length === 0)) {
      return matched;
    }
    return null;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Article-specific filter state
  const [movieLangFilter, setMovieLangFilter] = useState('All');
  const [movieSearch, setMovieSearch] = useState('');
  const [movieSort, setMovieSort] = useState('rank');

  useEffect(() => {
    const matched = findBlogById(initialBlogId);
    if (matched && Array.isArray(matched.movies) && matched.movies.length > 0) {
      setSelectedBlog(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const canonical = `${window.location.origin}/${matched.link || `${matched.id}.html`}`;
      const ogImg = matched.image
        ? `${window.location.origin}/${matched.image.replace(/^\/+/, '')}`
        : `${window.location.origin}/favicon.png`;
      updatePageMeta(
        `${matched.title} — OakShow Editorial`,
        matched.excerpt,
        ogImg,
        canonical,
        'article',
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          'headline': matched.title,
          'description': matched.excerpt,
          'image': ogImg,
          'url': canonical,
          'datePublished': '2020-04-03',
          'author': {
            '@type': 'Person',
            'name': matched.author || 'Jithin J Prasad'
          },
          'publisher': {
            '@type': 'Organization',
            'name': 'OakShow',
            'logo': {
              '@type': 'ImageObject',
              'url': `${window.location.origin}/favicon.png`
            }
          }
        }
      );
    } else if (matched) {
      setSelectedBlog(matched);
    } else {
      setSelectedBlog(null);
    }
  }, [initialBlogId, blogsData]);

  // Language filter chips for curated movie list article
  const articleLanguages = useMemo(() => {
    if (!activeArticle?.movies) return [];
    const baseLangs = ['English', 'Hindi', 'Malayalam', 'Tamil', 'Telugu'];
    return [
      { key: 'All', label: 'All Languages', count: activeArticle.movies.length },
      ...baseLangs.map(lang => ({
        key: lang,
        label: lang,
        count: activeArticle.movies.filter(m =>
          (m.language || '').toLowerCase().includes(lang.toLowerCase())
        ).length
      })).filter(l => l.count > 0)
    ];
  }, [activeArticle]);

  const filteredArticleMovies = useMemo(() => {
    if (!activeArticle?.movies) return [];
    const q = movieSearch.trim().toLowerCase();
    const list = activeArticle.movies.filter(m => {
      const matchesLang =
        movieLangFilter === 'All' ||
        (m.language || '').toLowerCase().includes(movieLangFilter.toLowerCase());
      const matchesQuery =
        !q ||
        (m.title || '').toLowerCase().includes(q) ||
        (m.genre || '').toLowerCase().includes(q) ||
        (m.language || '').toLowerCase().includes(q) ||
        (m.inShort || '').toLowerCase().includes(q);
      return matchesLang && matchesQuery;
    });

    if (movieSort === 'rating') {
      return [...list].sort((a, b) => {
        const ra = parseFloat(String(a.rating || '0').split('/')[0]) || 0;
        const rb = parseFloat(String(b.rating || '0').split('/')[0]) || 0;
        return rb - ra || (a.rank - b.rank);
      });
    }
    return list;
  }, [activeArticle, movieLangFilter, movieSearch, movieSort]);

  const handleInternalNav = (e, target) => {
    if (!target || target === '#') return;
    if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1)) {
      return; // allow normal open-in-new-tab
    }
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (onNavigate) {
      onNavigate(target.replace(/^\/+/, '').replace(/^#\//, ''));
    } else {
      window.location.href = target.startsWith('/') ? target : `/${target}`;
    }
  };

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(['All']);
    (blogsData || []).forEach(b => {
      if (b.category) cats.add(b.category);
    });
    return Array.from(cats);
  }, [blogsData]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return (blogsData || []).filter(b => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q ||
        b.title?.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q) ||
        b.author?.toLowerCase().includes(q) ||
        b.content?.toLowerCase().includes(q);

      const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [blogsData, searchQuery, selectedCategory]);

  // FULL-PAGE EDITORIAL ARTICLE VIEW (e.g. 30-feel-good-films-to-watch-during-lockdown.html)
  if (activeArticle) {
    const coverImg = activeArticle.image
      ? (activeArticle.image.startsWith('/') ? activeArticle.image : `/${activeArticle.image}`)
      : '/favicon.png';

    return (
      <div className="fg-article-root tab-view animate-fade-in">
        {/* Top Breadcrumb & Back Bar */}
        <div className="fg-top-nav-row">
          <nav className="fg-breadcrumbs" aria-label="Breadcrumb">
            <a href="/" onClick={(e) => handleInternalNav(e, '')} className="fg-crumb-link">
              <Home size={14} />
              <span>Home</span>
            </a>
            <ChevronRight size={14} className="fg-crumb-sep" />
            <a href="/OakShowBlog.html" onClick={(e) => handleInternalNav(e, 'blog')} className="fg-crumb-link">
              <span>Editorial Blog</span>
            </a>
            <ChevronRight size={14} className="fg-crumb-sep" />
            <span className="fg-crumb-current">30 Feel Good Movies</span>
          </nav>

          <button
            type="button"
            className="fg-back-btn"
            onClick={(e) => handleInternalNav(e, 'blog')}
          >
            <ArrowLeft size={15} />
            <span>All Blogs</span>
          </button>
        </div>

        {/* Hero Banner Card */}
        <header className="fg-hero-card">
          <div className="fg-hero-cover-wrap">
            <img
              src={coverImg}
              alt={activeArticle.title}
              className="fg-hero-cover-img"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <div className="fg-hero-cover-scrim" />
            <div className="fg-hero-badges-overlay">
              <span className="fg-hero-kicker">
                <Sparkles size={13} />
                <span>{activeArticle.category || 'OakShow Editorial Special'}</span>
              </span>
              <span className="fg-hero-count-badge">
                <Film size={13} />
                <span>{activeArticle.movies.length} Curated Films</span>
              </span>
            </div>
          </div>

          <div className="fg-hero-body">
            <h1 className="fg-hero-title">{activeArticle.title}</h1>

            <div className="fg-hero-byline">
              <a
                href="/Profiles/CriticProfiles/JithinJPrasad/index.html"
                onClick={(e) => handleInternalNav(e, 'critic/jithinjprasad')}
                className="fg-byline-author"
              >
                <User size={15} />
                <span>By <strong>{activeArticle.author || 'Jithin J Prasad'}</strong></span>
              </a>
              <span className="fg-byline-dot">•</span>
              <span className="fg-byline-item">
                <Calendar size={14} />
                <span>Published {activeArticle.date || '03-04-2020'}</span>
              </span>
              <span className="fg-byline-dot">•</span>
              <span className="fg-byline-item">
                <Award size={14} />
                <span>Verified OakShow Ratings & Streaming Links</span>
              </span>
            </div>

            <div className="fg-hero-intro">
              {(activeArticle.content || activeArticle.excerpt || '').split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </header>

        {/* Interactive Filter, Search & Sort Controls */}
        <section className="fg-toolbar" aria-label="Filter Feel Good Movies">
          <div className="fg-toolbar-top">
            <div className="fg-search-wrap">
              <Search size={16} className="fg-search-icon" />
              <input
                type="text"
                value={movieSearch}
                onChange={(e) => setMovieSearch(e.target.value)}
                placeholder="Search any film, genre, language, or keyword..."
                className="fg-search-input"
              />
              {movieSearch && (
                <button
                  type="button"
                  className="fg-search-clear"
                  onClick={() => setMovieSearch('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="fg-sort-wrap">
              <button
                type="button"
                className={`fg-sort-btn ${movieSort === 'rank' ? 'active' : ''}`}
                onClick={() => setMovieSort('rank')}
              >
                Editorial Order
              </button>
              <button
                type="button"
                className={`fg-sort-btn ${movieSort === 'rating' ? 'active' : ''}`}
                onClick={() => setMovieSort('rating')}
              >
                Highest Rated
              </button>
            </div>
          </div>

          <div className="fg-lang-chips">
            {articleLanguages.map(lang => (
              <button
                key={lang.key}
                type="button"
                className={`fg-lang-chip ${movieLangFilter === lang.key ? 'active' : ''}`}
                onClick={() => setMovieLangFilter(lang.key)}
              >
                <span>{lang.label}</span>
                <span className="fg-lang-chip-count">{lang.count}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Movies Feed */}
        <section className="fg-movies-list" aria-label="Feel Good Movies List">
          {filteredArticleMovies.map((movie) => {
            const posterSrc = movie.image
              ? (movie.image.startsWith('/') ? movie.image : `/${movie.image}`)
              : '/favicon.png';
            const certSrc = movie.certIcon
              ? (movie.certIcon.startsWith('/') ? movie.certIcon : `/${movie.certIcon}`)
              : null;
            const targetHref = movie.primaryLink
              ? (movie.primaryLink.startsWith('/') ? movie.primaryLink : `/${movie.primaryLink}`)
              : '#';
            const isMustWatch = (movie.certTitle || '').toLowerCase().includes('must');

            return (
              <article key={movie.rank} id={`film-${movie.rank}`} className="fg-movie-card">
                <a
                  href={targetHref}
                  onClick={(e) => handleInternalNav(e, movie.primaryLink)}
                  className="fg-movie-media"
                  aria-label={`View ${movie.title} on OakShow`}
                >
                  <span className="fg-rank-badge">#{movie.rank}</span>
                  <img
                    src={posterSrc}
                    alt={`${movie.title} — OakShow Ratings and Reviews`}
                    className="fg-movie-img"
                    loading="lazy"
                    onError={(e) => handlePosterError(e)}
                  />
                  <div className="fg-movie-media-hover">
                    <span>View Full Ratings & Reviews</span>
                    <ArrowRight size={15} />
                  </div>
                </a>

                <div className="fg-movie-body">
                  <div className="fg-movie-meta-row">
                    <div className="fg-movie-tags">
                      {movie.language && (
                        <span className="fg-pill fg-pill-lang">{movie.language}</span>
                      )}
                      {movie.genre && (
                        <span className="fg-pill fg-pill-genre">{movie.genre}</span>
                      )}
                    </div>

                    {movie.rating && (
                      <a
                        href={targetHref}
                        onClick={(e) => handleInternalNav(e, movie.primaryLink)}
                        className={`fg-rating-badge ${isMustWatch ? 'must-watch' : 'safe-watch'}`}
                        title={`OakShow ${movie.certTitle || 'Remark'}: ${movie.rating}`}
                      >
                        {certSrc && (
                          <img
                            src={certSrc}
                            alt={movie.certTitle || 'OakShow Remark'}
                            className="fg-cert-icon"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        )}
                        <div className="fg-rating-text">
                          <span className="fg-rating-score">{movie.rating}</span>
                          <span className="fg-rating-label">{movie.certTitle || 'OakShow'}</span>
                        </div>
                      </a>
                    )}
                  </div>

                  <h2 className="fg-movie-title">
                    <a
                      href={targetHref}
                      onClick={(e) => handleInternalNav(e, movie.primaryLink)}
                    >
                      {movie.title}
                    </a>
                  </h2>

                  <div className="fg-movie-short">
                    <span className="fg-short-label">In Short:</span>{' '}
                    {movie.inShort}
                  </div>

                  {/* Watch Online & Movie Hub Actions */}
                  <div className="fg-movie-footer">
                    <div className="fg-ott-section">
                      <div className="fg-ott-heading">
                        <Tv size={14} />
                        <span>Watch It Online</span>
                      </div>
                      {Array.isArray(movie.watchOnline) && movie.watchOnline.length > 0 ? (
                        <div className="fg-ott-pills">
                          {movie.watchOnline.map((ott, oIdx) => {
                            const iconSrc = ott.icon
                              ? (ott.icon.startsWith('/') ? ott.icon : `/${ott.icon}`)
                              : null;
                            return (
                              <a
                                key={`${movie.rank}-ott-${oIdx}`}
                                href={ott.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fg-ott-btn"
                                title={`Watch ${movie.title} on ${ott.provider}`}
                              >
                                {iconSrc && (
                                  <img
                                    src={iconSrc}
                                    alt={ott.provider}
                                    className="fg-ott-icon"
                                    loading="lazy"
                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                  />
                                )}
                                <span>{ott.provider}</span>
                                <ExternalLink size={12} className="fg-ott-ext" />
                              </a>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="fg-ott-na">
                          Check latest OTT availability on the movie&apos;s OakShow hub
                        </span>
                      )}
                    </div>

                    <a
                      href={targetHref}
                      onClick={(e) => handleInternalNav(e, movie.primaryLink)}
                      className="fg-hub-cta"
                    >
                      <Play size={14} />
                      <span>All Ratings, Trailers & Reviews</span>
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}

          {filteredArticleMovies.length === 0 && (
            <div className="fg-empty-box">
              <Film size={38} />
              <h3>No matching feel-good films</h3>
              <p>Try clearing your search or switching back to All Languages.</p>
              <button
                type="button"
                className="fg-reset-btn"
                onClick={() => { setMovieSearch(''); setMovieLangFilter('All'); }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Native OakShow Share Bar */}
        <div className="fg-share-wrap">
          <ShareBar
            title={activeArticle.title}
            type="article"
            poster={coverImg}
            description={activeArticle.excerpt}
            customUrl={`${window.location.origin}/30-feel-good-films-to-watch-during-lockdown.html`}
            year="2020"
          />
        </div>

        {/* Bottom Editorial Navigation Box */}
        <footer className="fg-article-endcap">
          <div className="fg-endcap-text">
            <h3>Explore More on OakShow</h3>
            <p>Discover verified critic ratings, upcoming releases, and curated cinema essays.</p>
          </div>
          <div className="fg-endcap-actions">
            <a
              href="/OakShowBlog.html"
              onClick={(e) => handleInternalNav(e, 'blog')}
              className="fg-endcap-btn primary"
            >
              <BookOpen size={15} />
              <span>All Editorial Blogs</span>
            </a>
            <a
              href="/OakShowReviews.html"
              onClick={(e) => handleInternalNav(e, 'reviews')}
              className="fg-endcap-btn secondary"
            >
              <Award size={15} />
              <span>Critic Reviews</span>
            </a>
            <a
              href="/"
              onClick={(e) => handleInternalNav(e, '')}
              className="fg-endcap-btn secondary"
            >
              <Home size={15} />
              <span>Discover Home</span>
            </a>
          </div>
        </footer>

        <style>{`
          .fg-article-root {
            max-width: 1120px;
            margin: 0 auto;
            padding: 12px 0 72px;
          }

          /* Top Navigation Row */
          .fg-top-nav-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 18px;
          }
          .fg-breadcrumbs {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 6px;
            font-size: 0.85rem;
            color: var(--text-muted);
          }
          .fg-crumb-link {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            color: var(--text-muted);
            text-decoration: none;
            font-weight: 500;
            transition: color 0.18s ease;
          }
          .fg-crumb-link:hover {
            color: var(--accent-primary);
          }
          .fg-crumb-sep {
            opacity: 0.5;
          }
          .fg-crumb-current {
            color: var(--text-heading);
            font-weight: 600;
          }
          .fg-back-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 8px 14px;
            border-radius: 10px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            font-size: 0.84rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .fg-back-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateX(-2px);
          }

          /* Hero Banner Card */
          .fg-hero-card {
            border-radius: 20px;
            overflow: hidden;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-lg);
            margin-bottom: 24px;
          }
          .fg-hero-cover-wrap {
            position: relative;
            width: 100%;
            height: clamp(220px, 34vw, 390px);
            background: #061224;
            overflow: hidden;
          }
          .fg-hero-cover-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }
          .fg-hero-cover-scrim {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(6, 18, 36, 0.25) 0%, rgba(6, 18, 36, 0.72) 100%);
            pointer-events: none;
          }
          .fg-hero-badges-overlay {
            position: absolute;
            bottom: 18px;
            left: 24px;
            right: 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-hero-kicker {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(6, 18, 36, 0.82);
            border: 1px solid rgba(255, 184, 0, 0.45);
            color: #fbbf24;
            font-size: 0.76rem;
            font-weight: 700;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            backdrop-filter: blur(8px);
          }
          .fg-hero-count-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 13px;
            border-radius: 999px;
            background: rgba(2, 132, 199, 0.88);
            color: #ffffff;
            font-size: 0.78rem;
            font-weight: 700;
            backdrop-filter: blur(8px);
          }
          .fg-hero-body {
            padding: 28px 32px 30px;
          }
          .fg-hero-title {
            font-family: var(--font-display);
            font-size: clamp(1.65rem, 3.2vw, 2.55rem);
            font-weight: 800;
            color: var(--text-heading);
            line-height: 1.2;
            letter-spacing: -0.02em;
            margin: 0 0 14px;
          }
          .fg-hero-byline {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            font-size: 0.88rem;
            color: var(--text-muted);
            padding-bottom: 18px;
            margin-bottom: 18px;
            border-bottom: 1px solid var(--border-subtle);
          }
          .fg-byline-author {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            color: var(--accent-primary);
            text-decoration: none;
          }
          .fg-byline-author:hover {
            text-decoration: underline;
          }
          .fg-byline-item {
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .fg-byline-dot {
            opacity: 0.45;
          }
          .fg-hero-intro p {
            font-size: 1rem;
            line-height: 1.75;
            color: var(--text-main);
            margin: 0 0 12px;
          }
          .fg-hero-intro p:last-child {
            margin-bottom: 0;
          }

          /* Toolbar */
          .fg-toolbar {
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            border-radius: 16px;
            padding: 16px 20px;
            margin-bottom: 24px;
            box-shadow: var(--shadow-sm);
            display: flex;
            flex-direction: column;
            gap: 14px;
          }
          .fg-toolbar-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
          }
          .fg-search-wrap {
            position: relative;
            display: flex;
            align-items: center;
            flex: 1 1 280px;
            max-width: 480px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            border-radius: 11px;
            padding: 0 12px;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
          }
          .fg-search-wrap:focus-within {
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px var(--accent-primary-glow);
          }
          .fg-search-icon {
            color: var(--text-muted);
            margin-right: 8px;
            flex-shrink: 0;
          }
          .fg-search-input {
            width: 100%;
            background: transparent;
            border: none;
            outline: none;
            color: var(--text-main);
            font-size: 0.9rem;
            padding: 10px 0;
          }
          .fg-search-input::placeholder {
            color: var(--text-dim);
          }
          .fg-search-clear {
            background: none;
            border: none;
            color: var(--text-muted);
            cursor: pointer;
            padding: 4px;
            display: inline-flex;
          }
          .fg-sort-wrap {
            display: inline-flex;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            border-radius: 10px;
            padding: 3px;
            gap: 4px;
          }
          .fg-sort-btn {
            border: none;
            background: transparent;
            color: var(--text-muted);
            padding: 6px 12px;
            border-radius: 8px;
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.18s ease;
          }
          .fg-sort-btn.active {
            background: var(--accent-primary);
            color: #ffffff;
          }
          .fg-lang-chips {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-lang-chip {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 14px;
            border-radius: 999px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            font-size: 0.83rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .fg-lang-chip:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
          }
          .fg-lang-chip.active {
            background: var(--accent-gold);
            border-color: var(--accent-gold);
            color: #09121e;
            font-weight: 700;
          }
          .fg-lang-chip-count {
            font-size: 0.74rem;
            padding: 1px 7px;
            border-radius: 999px;
            background: rgba(128, 128, 128, 0.18);
          }
          .fg-lang-chip.active .fg-lang-chip-count {
            background: rgba(0, 0, 0, 0.18);
          }

          /* Movie Cards Feed */
          .fg-movies-list {
            display: flex;
            flex-direction: column;
            gap: 22px;
          }
          .fg-movie-card {
            display: grid;
            grid-template-columns: 340px 1fr;
            border-radius: 18px;
            overflow: hidden;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-md);
            transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease;
          }
          .fg-movie-card:hover {
            transform: translateY(-2px);
            border-color: var(--border-focus);
            box-shadow: var(--shadow-lg);
          }
          .fg-movie-media {
            position: relative;
            display: block;
            min-height: 245px;
            background: #061224;
            overflow: hidden;
            text-decoration: none;
          }
          .fg-movie-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s ease;
          }
          .fg-movie-card:hover .fg-movie-img {
            transform: scale(1.04);
          }
          .fg-rank-badge {
            position: absolute;
            top: 14px;
            left: 14px;
            z-index: 3;
            padding: 5px 12px;
            border-radius: 10px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            color: #09121e;
            font-family: var(--font-display);
            font-size: 0.95rem;
            font-weight: 800;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
          }
          .fg-movie-media-hover {
            position: absolute;
            inset: auto 0 0 0;
            padding: 12px 16px;
            background: linear-gradient(180deg, rgba(6, 18, 36, 0) 0%, rgba(6, 18, 36, 0.92) 100%);
            color: #ffffff;
            font-size: 0.8rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-between;
            opacity: 0.92;
          }

          .fg-movie-body {
            padding: 22px 26px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .fg-movie-meta-row {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-movie-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-pill {
            display: inline-flex;
            align-items: center;
            padding: 4px 11px;
            border-radius: 999px;
            font-size: 0.76rem;
            font-weight: 600;
          }
          .fg-pill-lang {
            background: rgba(2, 132, 199, 0.14);
            color: var(--accent-primary);
            border: 1px solid rgba(2, 132, 199, 0.28);
          }
          .fg-pill-genre {
            background: var(--bg-surface-elevated);
            color: var(--text-muted);
            border: 1px solid var(--border-subtle);
          }
          .fg-rating-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 5px 12px 5px 7px;
            border-radius: 12px;
            text-decoration: none;
            border: 1px solid rgba(217, 119, 6, 0.35);
            background: rgba(245, 158, 11, 0.12);
            transition: transform 0.18s ease, box-shadow 0.18s ease;
          }
          .fg-rating-badge.safe-watch {
            border-color: rgba(16, 185, 129, 0.35);
            background: rgba(16, 185, 129, 0.12);
          }
          .fg-rating-badge:hover {
            transform: translateY(-1px);
          }
          .fg-cert-icon {
            width: 32px;
            height: 32px;
            object-fit: contain;
            flex-shrink: 0;
          }
          .fg-rating-text {
            display: flex;
            flex-direction: column;
            line-height: 1.15;
          }
          .fg-rating-score {
            font-size: 0.92rem;
            font-weight: 800;
            color: var(--text-heading);
          }
          .fg-rating-label {
            font-size: 0.68rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.3px;
            color: var(--accent-gold);
          }
          .fg-rating-badge.safe-watch .fg-rating-label {
            color: var(--accent-emerald);
          }

          .fg-movie-title {
            font-family: var(--font-display);
            font-size: clamp(1.25rem, 2.2vw, 1.6rem);
            font-weight: 800;
            margin: 0;
            line-height: 1.25;
          }
          .fg-movie-title a {
            color: var(--text-heading);
            text-decoration: none;
            transition: color 0.18s ease;
          }
          .fg-movie-title a:hover {
            color: var(--accent-primary);
          }
          .fg-movie-short {
            font-size: 0.94rem;
            line-height: 1.68;
            color: var(--text-main);
          }
          .fg-short-label {
            font-weight: 700;
            color: var(--accent-gold);
          }

          .fg-movie-footer {
            margin-top: auto;
            padding-top: 14px;
            border-top: 1px solid var(--border-subtle);
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .fg-ott-section {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }
          .fg-ott-heading {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 0.78rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.45px;
            color: var(--text-muted);
          }
          .fg-ott-pills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }
          .fg-ott-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 6px 12px;
            border-radius: 10px;
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
            text-decoration: none;
            font-size: 0.8rem;
            font-weight: 600;
            transition: all 0.18s ease;
          }
          .fg-ott-btn:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
            transform: translateY(-1px);
          }
          .fg-ott-icon {
            height: 20px;
            width: auto;
            max-width: 54px;
            object-fit: contain;
            border-radius: 4px;
            background: #ffffff;
            padding: 1px 4px;
          }
          .fg-ott-ext {
            opacity: 0.6;
          }
          .fg-ott-na {
            font-size: 0.82rem;
            color: var(--text-dim);
            font-style: italic;
          }

          .fg-hub-cta {
            align-self: flex-start;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 9px 16px;
            border-radius: 10px;
            background: var(--accent-primary);
            color: #ffffff;
            text-decoration: none;
            font-size: 0.84rem;
            font-weight: 700;
            transition: all 0.2s ease;
          }
          .fg-hub-cta:hover {
            background: var(--accent-primary-hover);
            transform: translateY(-1px);
            box-shadow: var(--shadow-brand);
          }

          .fg-empty-box {
            text-align: center;
            padding: 52px 20px;
            border-radius: 16px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            color: var(--text-muted);
          }
          .fg-empty-box h3 {
            color: var(--text-heading);
            margin: 12px 0 6px;
          }
          .fg-reset-btn {
            margin-top: 14px;
            padding: 9px 18px;
            border-radius: 10px;
            border: none;
            background: var(--accent-primary);
            color: #ffffff;
            font-weight: 600;
            cursor: pointer;
          }

          .fg-share-wrap {
            margin-top: 32px;
          }

          /* Bottom Endcap */
          .fg-article-endcap {
            margin-top: 28px;
            padding: 24px 28px;
            border-radius: 18px;
            background: var(--bg-surface);
            border: 1px solid var(--border-subtle);
            box-shadow: var(--shadow-md);
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 18px;
          }
          .fg-endcap-text h3 {
            margin: 0 0 4px;
            font-size: 1.15rem;
            color: var(--text-heading);
          }
          .fg-endcap-text p {
            margin: 0;
            font-size: 0.88rem;
            color: var(--text-muted);
          }
          .fg-endcap-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }
          .fg-endcap-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 9px 16px;
            border-radius: 10px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            transition: all 0.2s ease;
          }
          .fg-endcap-btn.primary {
            background: var(--accent-gold);
            color: #09121e;
          }
          .fg-endcap-btn.primary:hover {
            filter: brightness(1.06);
          }
          .fg-endcap-btn.secondary {
            background: var(--bg-surface-elevated);
            border: 1px solid var(--border-subtle);
            color: var(--text-main);
          }
          .fg-endcap-btn.secondary:hover {
            border-color: var(--accent-primary);
            color: var(--accent-primary);
          }

          /* Responsive */
          @media (max-width: 860px) {
            .fg-movie-card {
              grid-template-columns: 1fr;
            }
            .fg-movie-media {
              aspect-ratio: 16 / 9;
              min-height: 200px;
            }
          }
          @media (max-width: 640px) {
            .fg-hero-body {
              padding: 20px 18px 22px;
            }
            .fg-hero-badges-overlay {
              left: 14px;
              right: 14px;
              bottom: 12px;
            }
            .fg-movie-body {
              padding: 18px 16px;
            }
            .fg-hub-cta {
              width: 100%;
              justify-content: center;
            }
            .fg-lang-chips {
              flex-wrap: nowrap;
              overflow-x: auto;
              padding-bottom: 4px;
              scrollbar-width: none;
            }
            .fg-lang-chips::-webkit-scrollbar {
              display: none;
            }
            .fg-lang-chip {
              flex-shrink: 0;
            }
            .fg-article-endcap {
              padding: 20px 18px;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="blog-hub-root tab-view animate-fade-in">
      {/* Hero Header Banner */}
      <div className="blog-hero-banner glass-panel">
        <div className="blog-hero-badge-row">
          <div className="badge badge-gold">
            <Sparkles size={14} />
            <span>OAKSHOW EDITORIAL BLOG & SPECIAL ESSAYS</span>
          </div>
          <span className="blog-count-pill">{blogsData?.length || 0} Curated Articles</span>
        </div>
        <h1 className="blog-main-heading">Cinema Perspectives & Editorial Blogs</h1>
        <p className="blog-subtext">
          In-depth cinema features, director retrospectives, movie recommendations, and reflections on entertainment culture.
        </p>

        {/* Search & Category Filter Row */}
        <div className="blog-controls-row">
          <div className="blog-search-box">
            <Search size={16} className="blog-search-icon" />
            <input 
              type="text"
              placeholder="Search essays by title, topic, director or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="blog-search-input"
            />
            {searchQuery && (
              <button className="blog-search-clear" onClick={() => setSearchQuery('')} aria-label="Clear Search">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="blog-category-chips">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`blog-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blogs Cards Grid */}
      <div className="blogs-grid">
        {filteredBlogs.map((blog) => {
          const imgSrc = blog.image ? (blog.image.startsWith('/') ? blog.image : `/${blog.image}`) : '/favicon.png';
          const targetUrl = blog.link || blog.url || '#';

          const handleBlogClick = (e) => {
            if (Array.isArray(blog.movies) && blog.movies.length > 0 && targetUrl && targetUrl !== '#') {
              handleInternalNav(e, targetUrl);
            } else if (targetUrl && targetUrl !== '#') {
              if (e) e.stopPropagation();
              window.location.href = targetUrl;
            } else {
              setSelectedBlog(blog);
            }
          };

          return (
            <article 
              key={blog.id} 
              className="blog-card glass-card clickable"
              onClick={handleBlogClick}
            >
              <div className="blog-cover-wrap">
                <a href={targetUrl} onClick={handleBlogClick} style={{ display: 'block' }}>
                  <img 
                    src={imgSrc} 
                    alt={blog.title} 
                    className="blog-cover-img"
                    loading="lazy"
                    onError={(e) => { e.target.src = '/favicon.png'; }}
                  />
                </a>
                <div className="blog-cover-gradient" />
                {blog.category && <span className="blog-category-badge">{blog.category}</span>}
              </div>

              <div className="blog-card-content">
                <div className="blog-meta-line">
                  <span className="blog-author"><User size={13} className="inline-icon" /> {blog.author}</span>
                  <span className="blog-date"><Calendar size={13} className="inline-icon" /> {blog.date}</span>
                </div>

                <a 
                  href={targetUrl} 
                  onClick={handleBlogClick}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <h3 className="blog-card-title">{blog.title}</h3>
                </a>
                <p className="blog-excerpt">{blog.excerpt}</p>

                <div className="blog-card-footer">
                  <a 
                    href={targetUrl} 
                    className="blog-read-btn"
                    onClick={handleBlogClick}
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredBlogs.length === 0 && (
        <div className="blog-empty-state glass-panel">
          <BookOpen size={42} className="blog-empty-icon" />
          <h3>No essays found</h3>
          <p>Try resetting your search query or selecting a different category.</p>
          <button 
            className="btn btn-secondary" 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Full Article Reader Modal */}
      {selectedBlog && (
        <div className="reader-modal-backdrop animate-fade-in" onClick={() => setSelectedBlog(null)}>
          <div className="reader-modal-dialog glass-panel" onClick={e => e.stopPropagation()}>
            <button className="reader-close-btn" onClick={() => setSelectedBlog(null)} aria-label="Close">
              <X size={20} />
            </button>

            <div className="reader-header">
              <span className="badge badge-gold">{selectedBlog.category}</span>
              <h2 className="reader-title">{selectedBlog.title}</h2>
              <div className="reader-byline">
                <span>By <strong>{selectedBlog.author}</strong></span>
                <span className="reader-dot">•</span>
                <span><Calendar size={13} className="inline-icon" /> {selectedBlog.date}</span>
              </div>
            </div>

            {selectedBlog.image && (
              <div className="reader-banner-wrap">
                <img 
                  src={selectedBlog.image.startsWith('/') ? selectedBlog.image : `/${selectedBlog.image}`} 
                  alt={selectedBlog.title} 
                  className="reader-banner-img"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            )}

            <div className="reader-body">
              {selectedBlog.excerpt && <p className="reader-lead">{selectedBlog.excerpt}</p>}
              <div className="reader-text">
                {(selectedBlog.content || '').split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="reader-footer">
              {selectedBlog.link && (
                <a 
                  href={selectedBlog.link.startsWith('/') ? selectedBlog.link : `/${selectedBlog.link}`}
                  className="btn btn-gold"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <ExternalLink size={14} />
                  <span>Open Full Legacy Article</span>
                </a>
              )}
              {selectedBlog.authorLink && onNavigate && (
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    const cleanNav = selectedBlog.authorLink.replace('#/', '');
                    setSelectedBlog(null);
                    onNavigate(cleanNav);
                  }}
                >
                  <User size={14} />
                  <span>View Author / Hub</span>
                </button>
              )}
              <button className="btn btn-primary" onClick={() => setSelectedBlog(null)}>
                Close Essay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dedicated Scoped Styles for Desktop and Mobile */}
      <style>{`
        .blog-hub-root {
          padding-top: 10px;
          padding-bottom: 70px;
        }
        .blog-hero-banner {
          padding: 28px 32px;
          margin: 16px 0 28px;
          border-radius: var(--radius-lg, 16px);
          background: linear-gradient(135deg, rgba(20, 24, 39, 0.85) 0%, rgba(15, 23, 42, 0.8) 100%);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .blog-hero-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }
        .blog-count-pill {
          font-size: 0.78rem;
          font-weight: 700;
          color: #f59e0b;
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.3);
          padding: 4px 12px;
          border-radius: 9999px;
          letter-spacing: 0.3px;
        }
        .blog-main-heading {
          font-size: clamp(1.5rem, 3vw, 2.2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 10px;
          letter-spacing: -0.02em;
          line-height: 1.25;
        }
        .blog-subtext {
          font-size: 0.95rem;
          color: var(--text-muted, #94a3b8);
          line-height: 1.6;
          max-width: 820px;
          margin-bottom: 20px;
        }
        .blog-controls-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .blog-search-box {
          position: relative;
          display: flex;
          align-items: center;
          flex: 1 1 260px;
          max-width: 420px;
          background: rgba(10, 14, 26, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0 12px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .blog-search-box:focus-within {
          border-color: #f59e0b;
          box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.2);
        }
        .blog-search-icon {
          color: #94a3b8;
          margin-right: 8px;
          flex-shrink: 0;
        }
        .blog-search-input {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.9rem;
          padding: 10px 0;
        }
        .blog-search-input::placeholder {
          color: #64748b;
        }
        .blog-search-clear {
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .blog-category-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          align-items: center;
        }
        .blog-cat-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          padding: 7px 14px;
          border-radius: 8px;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .blog-cat-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }
        .blog-cat-btn.active {
          background: #f59e0b;
          color: #000000;
          border-color: #f59e0b;
          font-weight: 700;
        }

        /* 2. Grid & Cards */
        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 22px;
          margin-top: 10px;
        }
        .blog-card {
          display: flex;
          flex-direction: column;
          border-radius: 16px;
          overflow: hidden;
          background: rgba(18, 24, 38, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
        }
        .blog-card:hover {
          transform: translateY(-4px);
          border-color: rgba(245, 158, 11, 0.4);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(245, 158, 11, 0.15);
        }
        .blog-cover-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #0b0f19;
        }
        .blog-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }
        .blog-card:hover .blog-cover-img {
          transform: scale(1.04);
        }
        .blog-cover-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0) 50%, rgba(18, 24, 38, 0.95) 100%);
          pointer-events: none;
        }
        .blog-category-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(10, 14, 26, 0.85);
          color: #fbbf24;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          backdrop-filter: blur(8px);
          border: 1px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
        }
        .blog-card-content {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .blog-meta-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #94a3b8;
          margin-bottom: 10px;
        }
        .blog-author, .blog-date {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .blog-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #f1f5f9;
          line-height: 1.4;
          margin: 0 0 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-excerpt {
          font-size: 0.88rem;
          color: #94a3b8;
          line-height: 1.55;
          margin-bottom: 16px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .blog-card-footer {
          margin-top: auto;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }
        .blog-read-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #f59e0b;
          transition: gap 0.2s ease, color 0.2s ease;
        }
        .blog-card:hover .blog-read-btn {
          color: #fbbf24;
          gap: 12px;
        }
        .blog-empty-state {
          text-align: center;
          padding: 60px 20px;
          border-radius: 16px;
          margin-top: 20px;
        }
        .blog-empty-icon {
          color: #64748b;
          margin-bottom: 14px;
        }

        /* 3. Reader Modal */
        .reader-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .reader-modal-dialog {
          position: relative;
          width: 100%;
          max-width: 820px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 20px;
          background: #0e1320;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(245, 158, 11, 0.1);
          padding: 32px;
          color: #e2e8f0;
          -webkit-overflow-scrolling: touch;
        }
        .reader-close-btn {
          position: sticky;
          top: 0;
          float: right;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .reader-close-btn:hover {
          background: rgba(239, 68, 68, 0.8);
          transform: rotate(90deg);
        }
        .reader-header {
          margin-bottom: 20px;
          padding-right: 48px;
        }
        .reader-title {
          font-size: clamp(1.4rem, 2.5vw, 2rem);
          font-weight: 800;
          color: #ffffff;
          margin: 12px 0 8px;
          line-height: 1.3;
        }
        .reader-byline {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
          color: #94a3b8;
          flex-wrap: wrap;
        }
        .reader-dot {
          color: #64748b;
        }
        .reader-banner-wrap {
          margin: 16px 0 24px;
          border-radius: 12px;
          overflow: hidden;
          background: #000;
          max-height: 360px;
        }
        .reader-banner-img {
          width: 100%;
          height: 100%;
          max-height: 360px;
          object-fit: cover;
          display: block;
        }
        .reader-body {
          margin-bottom: 28px;
        }
        .reader-lead {
          font-size: 1.05rem;
          font-weight: 500;
          line-height: 1.65;
          color: #f8fafc;
          margin-bottom: 18px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .reader-text p {
          font-size: 0.98rem;
          line-height: 1.75;
          color: #cbd5e1;
          margin-bottom: 16px;
        }
        .reader-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          padding-top: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          flex-wrap: wrap;
        }

        /* Responsive Mobile Breakpoint */
        @media (max-width: 640px) {
          .blog-hero-banner {
            padding: 20px 16px;
            margin: 10px 0 18px;
          }
          .blog-controls-row {
            flex-direction: column;
            align-items: stretch;
          }
          .blog-search-box {
            max-width: 100%;
          }
          .blog-category-chips {
            overflow-x: auto;
            padding-bottom: 6px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            flex-wrap: nowrap;
          }
          .blog-category-chips::-webkit-scrollbar {
            display: none;
          }
          .blogs-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .reader-modal-dialog {
            padding: 20px 16px;
            max-height: 94vh;
            border-radius: 16px;
          }
          .reader-header {
            padding-right: 36px;
          }
          .reader-footer {
            flex-direction: column;
            align-items: stretch;
          }
          .reader-footer .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

