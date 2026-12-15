import React, { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import Navbar from '../components/Navbar';
import HeroSpotlight from '../components/HeroSpotlight';
import MovieCard from '../components/MovieCard';
import Footer from '../components/Footer';

import { useRouter, updatePageMeta } from '../utils/router';
import { getShareImage, getItemCanonicalUrl } from '../utils/mediaUtils';
import {
  getCachedData,
  getCachedFullMovie,
  loadHomeBootstrap,
  loadMoviesLite,
  loadSeriesLite,
  loadSeriesFull,
  loadFullMovieById,
  loadReleasesData,
  loadReviewsData,
  loadCriticsData,
  loadGamesData,
  loadBooksData,
  loadSportsData,
  loadNewsData,
  loadBlogsData,
  loadGalleriesData,
  loadEmergenciesData,
  loadMusicData,
  loadEventsData,
  loadTrailersData,
  loadSearchIndex
} from '../utils/dataLoader';

import {
  Sparkles,
  TrendingUp,
  Clapperboard,
  Globe,
  Star,
  Calendar,
  ChevronDown,
  ArrowRight,
  Tv,
  MonitorPlay,
  Gamepad2,
  Trophy,
  ShieldAlert,
  Clock
} from 'lucide-react';

// Code-split route views and modals (loaded on demand)
const MovieDetailPage = lazy(() => import('../components/MovieDetailPage'));
const SeriesDetailPage = lazy(() => import('../components/SeriesDetailPage'));
const EpisodeDetailPage = lazy(() => import('../components/EpisodeDetailPage'));
const GameDetailPage = lazy(() => import('../components/GameDetailPage'));
const BookDetailPage = lazy(() => import('../components/BookDetailPage'));
const SportsDetailPage = lazy(() => import('../components/SportsDetailPage'));
const ReleaseMonthDetailPage = lazy(() => import('../components/ReleaseMonthDetailPage'));
const VideoPlayerModal = lazy(() => import('../components/VideoPlayerModal'));
const SearchModal = lazy(() => import('../components/SearchModal'));
const ReleaseCalendarView = lazy(() => import('../components/ReleaseCalendarView'));
const UpcomingMoviesView = lazy(() => import('../components/UpcomingMoviesView'));
const CriticReviewsHub = lazy(() => import('../components/CriticReviewsHub'));
const RemarksGuidePage = lazy(() => import('../components/RemarksGuidePage'));
const CriticProfilePage = lazy(() => import('../components/CriticProfilePage'));
const CriticReviewDetailPage = lazy(() => import('../components/CriticReviewDetailPage'));
const SeriesHub = lazy(() => import('../components/SeriesHub'));
const SportsHub = lazy(() => import('../components/SportsHub'));
const GamesAndBooksHub = lazy(() => import('../components/GamesAndBooksHub'));
const NewsHub = lazy(() => import('../components/NewsHub'));
const EmergencyHub = lazy(() => import('../components/EmergencyHub'));
const EmergencyDetailPage = lazy(() => import('../components/EmergencyDetailPage'));
const MusicHub = lazy(() => import('../components/MusicHub'));
const TrailersHub = lazy(() => import('../components/TrailersHub'));
const EventsHub = lazy(() => import('../components/EventsHub'));
const BlogHub = lazy(() => import('../components/BlogHub'));
const GalleriesHub = lazy(() => import('../components/GalleriesHub'));
const BookmarksDrawer = lazy(() => import('../components/BookmarksDrawer'));
const CareersPage = lazy(() => import('../components/CareersPage'));
const AuthModal = lazy(() => import('../components/AuthModal'));

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '14px',
        padding: '48px 16px',
        color: 'var(--text-muted, #94a3b8)'
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '3px solid rgba(255, 184, 0, 0.2)',
          borderTopColor: '#ffb800',
          animation: 'oakshow-spin 0.75s linear infinite'
        }}
      />
      <style>{`@keyframes oakshow-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function createFallbackPlaceholderMovie(rawId) {
  const formattedTitle = (rawId || 'Movie Title').replace(/([A-Z])/g, ' $1').trim();
  return {
    id: rawId,
    title: formattedTitle,
    year: '2018',
    language: 'Hindi / English',
    genre: 'Drama, Action',
    poster: '',
    ratings: [
      { source: 'OakShow', score: '8.0/10' },
      { source: 'IMDb', score: '7.5/10' }
    ],
    bookings: [
      { provider: 'BookMyShow', url: 'https://in.bookmyshow.com', label: 'Book Tickets' }
    ],
    cast: [],
    videos: [],
    gallery: []
  };
}

export default function App() {
  const { route, navigate } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(null);
  const [bookmarksDrawerOpen, setBookmarksDrawerOpen] = useState(false);

  // Lazy-loaded datasets (only populated when needed for the active route)
  const [homeBootstrap, setHomeBootstrap] = useState(() => getCachedData('homeBootstrap') || null);
  const [moviesLite, setMoviesLite] = useState(() => getCachedData('moviesLite') || []);
  const [seriesLite, setSeriesLite] = useState(() => getCachedData('seriesLite') || []);
  const [seriesFull, setSeriesFull] = useState(() => getCachedData('seriesFull') || []);
  const [releasesData, setReleasesData] = useState(() => getCachedData('releases') || []);
  const [reviewsData, setReviewsData] = useState(() => getCachedData('reviews') || []);
  const [criticsData, setCriticsData] = useState(() => getCachedData('critics') || []);
  const [gamesData, setGamesData] = useState(() => getCachedData('games') || []);
  const [booksData, setBooksData] = useState(() => getCachedData('books') || []);
  const [sportsData, setSportsData] = useState(() => getCachedData('sports') || []);
  const [newsData, setNewsData] = useState(() => getCachedData('news') || []);
  const [blogsData, setBlogsData] = useState(() => getCachedData('blogs') || []);
  const [galleriesData, setGalleriesData] = useState(() => getCachedData('galleries') || []);
  const [emergenciesData, setEmergenciesData] = useState(() => getCachedData('emergencies') || []);
  const [musicData, setMusicData] = useState(() => getCachedData('music') || []);
  const [eventsData, setEventsData] = useState(() => getCachedData('events') || []);
  const [trailersData, setTrailersData] = useState(() => getCachedData('trailers') || []);
  const [searchIndexData, setSearchIndexData] = useState(() => getCachedData('searchIndex') || []);

  // Resolved state for movie / legacy dynamic routes
  const [legacyResolution, setLegacyResolution] = useState(() => {
    if ((route.type === 'movie' || route.type === 'legacy') && route.id) {
      const cached = getCachedFullMovie(route.id);
      if (cached) return { routeId: route.id, kind: 'movie', data: cached };
    }
    return { routeId: null, kind: null, data: null };
  });

  const [routeDataLoading, setRouteDataLoading] = useState(false);

  // Filter States for movies in catalog
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [sortBy, setSortBy] = useState('latest-high');
  const [visibleCount, setVisibleCount] = useState(24);

  // Watchlist Local Storage & Cloud Sync
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('oakshow_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // User Auth State
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('signin');
  const firebaseModRef = useRef(null);

  // Lazy-load Firebase Auth/Firestore after mount so initial paint is never blocked
  useEffect(() => {
    let active = true;
    let unsubscribe = null;

    const timer = setTimeout(() => {
      import('../utils/firebase')
        .then((fb) => {
          if (!active) return;
          firebaseModRef.current = fb;
          unsubscribe = fb.onAuthChange(async (user) => {
            if (!active) return;
            setCurrentUser(user);
            if (user) {
              try {
                const cloudItems = await fb.fetchWatchlistFromCloud(user.uid);
                if (cloudItems && cloudItems.length > 0) {
                  setBookmarks((prev) => {
                    const map = new Map();
                    cloudItems.forEach((item) => map.set(item.id, item));
                    prev.forEach((item) => map.set(item.id, item));
                    const merged = Array.from(map.values());
                    fb.saveWatchlistToCloud(user.uid, merged);
                    return merged;
                  });
                } else {
                  const savedLocal = localStorage.getItem('oakshow_watchlist');
                  if (savedLocal) {
                    const parsed = JSON.parse(savedLocal);
                    if (parsed.length > 0) {
                      fb.saveWatchlistToCloud(user.uid, parsed);
                    }
                  }
                }
              } catch (err) {
                console.warn('Watchlist sync error:', err);
              }
            }
          });
        })
        .catch(() => {});
    }, 300);

    return () => {
      active = false;
      clearTimeout(timer);
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const handleOpenAuth = (mode = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = async () => {
    try {
      const fb = firebaseModRef.current || (await import('../utils/firebase'));
      firebaseModRef.current = fb;
      await fb.logoutUser();
    } catch (e) {}
    setCurrentUser(null);
  };

  // Load search index ONLY when the user opens SearchModal
  useEffect(() => {
    if (!searchOpen || searchIndexData.length > 0) return;
    let active = true;
    loadSearchIndex()
      .then((d) => {
        if (active) setSearchIndexData(d || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [searchOpen, searchIndexData.length]);

  // Route-driven lazy data loading
  useEffect(() => {
    let active = true;
    const rType = route.type;
    const rId = route.id;

    async function loadForRoute() {
      if (rType === 'discover') {
        if (!getCachedData('homeBootstrap')) {
          setRouteDataLoading(true);
          const hb = await loadHomeBootstrap();
          if (active) {
            setHomeBootstrap(hb);
            setRouteDataLoading(false);
          }
        }
        return;
      }

      if (['indian', 'hollywood', 'international', 'ott', 'upcoming'].includes(rType)) {
        if (!getCachedData('moviesLite')) {
          setRouteDataLoading(true);
          const ml = await loadMoviesLite();
          if (active) {
            setMoviesLite(ml || []);
            setRouteDataLoading(false);
          }
        }
        return;
      }

      if (rType === 'series-hub' || (rType === 'series' && !rId)) {
        if (!getCachedData('seriesLite')) {
          setRouteDataLoading(true);
          const sl = await loadSeriesLite();
          if (active) {
            setSeriesLite(sl || []);
            setRouteDataLoading(false);
          }
        }
        return;
      }

      if ((rType === 'series' && rId) || rType === 'episode') {
        const needSeries = !getCachedData('seriesFull');
        if (needSeries) setRouteDataLoading(true);
        const sf = await loadSeriesFull();
        if (active) {
          setSeriesFull(sf || []);
          setRouteDataLoading(false);
        }
        // Background load moviesLite for cross-recommendations
        if (!getCachedData('moviesLite')) {
          loadMoviesLite()
            .then((ml) => {
              if (active) setMoviesLite(ml || []);
            })
            .catch(() => {});
        }
        return;
      }

      if (rType === 'releases') {
        if (!getCachedData('releases') || !getCachedData('moviesLite')) {
          setRouteDataLoading(true);
        }
        const [rel, ml] = await Promise.all([loadReleasesData(), loadMoviesLite()]);
        if (active) {
          setReleasesData(rel || []);
          setMoviesLite(ml || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'reviews') {
        if (!getCachedData('reviews')) setRouteDataLoading(true);
        const rev = await loadReviewsData();
        if (active) {
          setReviewsData(rev || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'critic' || rType === 'critic-review' || rType === 'review-detail') {
        if (!getCachedData('reviews') || !getCachedData('critics')) setRouteDataLoading(true);
        const [rev, crit] = await Promise.all([loadReviewsData(), loadCriticsData()]);
        if (active) {
          setReviewsData(rev || []);
          setCriticsData(crit || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'sports-hub' || rType === 'sports') {
        if (!getCachedData('sports')) setRouteDataLoading(true);
        const sp = await loadSportsData();
        if (active) {
          setSportsData(sp || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (['games-books', 'game', 'book', 'games', 'books'].includes(rType)) {
        if (!getCachedData('games') || !getCachedData('books')) setRouteDataLoading(true);
        const [gm, bk] = await Promise.all([loadGamesData(), loadBooksData()]);
        if (active) {
          setGamesData(gm || []);
          setBooksData(bk || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'news') {
        if (!getCachedData('news')) setRouteDataLoading(true);
        const nw = await loadNewsData();
        if (active) {
          setNewsData(nw || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'blog') {
        if (!getCachedData('blogs')) setRouteDataLoading(true);
        const bl = await loadBlogsData();
        if (active) {
          setBlogsData(bl || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'galleries' || rType === 'gallery') {
        if (!getCachedData('galleries')) setRouteDataLoading(true);
        const gl = await loadGalleriesData();
        if (active) {
          setGalleriesData(gl || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'emergencies' || rType === 'emergency' || rType === 'emergency-detail') {
        if (!getCachedData('emergencies')) setRouteDataLoading(true);
        const em = await loadEmergenciesData();
        if (active) {
          setEmergenciesData(em || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'music') {
        if (!getCachedData('music')) setRouteDataLoading(true);
        const mu = await loadMusicData();
        if (active) {
          setMusicData(mu || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'trailers') {
        if (!getCachedData('trailers')) setRouteDataLoading(true);
        const tr = await loadTrailersData();
        if (active) {
          setTrailersData(tr || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'events') {
        if (!getCachedData('events')) setRouteDataLoading(true);
        const ev = await loadEventsData();
        if (active) {
          setEventsData(ev || []);
          setRouteDataLoading(false);
        }
        return;
      }

      if (rType === 'movie' || rType === 'legacy') {
        const cleanId = (rId || '').toLowerCase().replace(/\.html$/, '');
        if (cleanId === 'careers') return;

        // Fast sync hit if shard already cached
        const cachedMovie = getCachedFullMovie(cleanId);
        const looksLikeGalleryOrBlog =
          cleanId.includes('posters') ||
          cleanId.includes('wallpapers') ||
          cleanId.includes('stills') ||
          cleanId.startsWith('galleries-') ||
          cleanId === '30-feel-good-films-to-watch-during-lockdown';

        if (cachedMovie && !looksLikeGalleryOrBlog) {
          setLegacyResolution({ routeId: rId, kind: 'movie', data: cachedMovie });
          setRouteDataLoading(false);
          // Background-load lite catalogs for Similar Recommendations & Recently Released
          if (!getCachedData('moviesLite')) {
            loadMoviesLite().then((ml) => { if (active) setMoviesLite(ml || []); }).catch(() => {});
          }
          if (!getCachedData('seriesLite')) {
            loadSeriesLite().then((sl) => { if (active) setSeriesLite(sl || []); }).catch(() => {});
          }
          return;
        }

        setRouteDataLoading(true);

        // 1. Primary fast path: resolve movie via 1 tiny shard (~30KB gzipped)
        if (!looksLikeGalleryOrBlog) {
          const foundMovie = await loadFullMovieById(cleanId);
          if (!active) return;
          if (foundMovie) {
            setLegacyResolution({ routeId: rId, kind: 'movie', data: foundMovie });
            setRouteDataLoading(false);
            // Non-blocking background fetch for below-the-fold recommendations
            if (!getCachedData('moviesLite')) {
              loadMoviesLite().then((ml) => { if (active) setMoviesLite(ml || []); }).catch(() => {});
            }
            if (!getCachedData('seriesLite')) {
              loadSeriesLite().then((sl) => { if (active) setSeriesLite(sl || []); }).catch(() => {});
            }
            return;
          }
        }

        // 2. Fallback resolution for non-movie legacy URLs (emergencies, galleries, blogs, reviews, releases, sports, games, books, series/episodes)
        const [emList, galList, blogList, revList, relList, sportList, gameList, bookList, serList] = await Promise.all([
          loadEmergenciesData(),
          loadGalleriesData(),
          loadBlogsData(),
          loadReviewsData(),
          loadReleasesData(),
          loadSportsData(),
          loadGamesData(),
          loadBooksData(),
          loadSeriesFull()
        ]);
        if (!active) return;

        setEmergenciesData(emList || []);
        setGalleriesData(galList || []);
        setBlogsData(blogList || []);
        setReviewsData(revList || []);
        setReleasesData(relList || []);
        setSportsData(sportList || []);
        setGamesData(gameList || []);
        setBooksData(bookList || []);
        setSeriesFull(serList || []);

        const cleanAlpha = cleanId.replace(/[^a-z0-9]/g, '');

        const targetEmergency = (emList || []).find((e) => {
          const legacyBase = (e.legacyFilename || '').toLowerCase().replace(/^.*\//, '').replace(/\.html$/, '');
          return (
            e.id?.toLowerCase() === cleanId ||
            e.slug?.toLowerCase() === cleanId ||
            (legacyBase && legacyBase === cleanId)
          );
        });
        if (targetEmergency) {
          setLegacyResolution({ routeId: rId, kind: 'emergency', data: targetEmergency });
          setRouteDataLoading(false);
          return;
        }

        const targetGallery = (galList || []).find(
          (g) =>
            g.id?.toLowerCase() === cleanId ||
            g.filename?.toLowerCase().replace('.html', '') === cleanId ||
            g.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha
        );
        if (targetGallery || cleanId.includes('posters') || cleanId.includes('wallpapers') || cleanId.includes('stills')) {
          setLegacyResolution({ routeId: rId, kind: 'gallery', data: targetGallery || (galList || [])[0] });
          setRouteDataLoading(false);
          return;
        }

        const targetBlog = (blogList || []).find(
          (b) =>
            b.id?.toLowerCase() === cleanId ||
            b.link?.toLowerCase().replace('.html', '').endsWith(cleanId)
        );
        if (targetBlog) {
          setLegacyResolution({ routeId: rId, kind: 'blog', data: targetBlog });
          setRouteDataLoading(false);
          return;
        }

        const targetReview = (revList || []).find(
          (r) =>
            r.id?.toLowerCase() === cleanId ||
            r.file?.toLowerCase().replace('.html', '') === cleanId ||
            r.link?.toLowerCase().replace('.html', '') === cleanId ||
            (cleanId.endsWith('-review') && r.id?.toLowerCase().includes(cleanId)) ||
            (r.link && cleanId.includes(r.link.toLowerCase().replace('.html', '')))
        );
        if (targetReview) {
          setLegacyResolution({ routeId: rId, kind: 'review', data: targetReview });
          setRouteDataLoading(false);
          return;
        }

        const targetRelease = (relList || []).find(
          (r) =>
            r.id?.toLowerCase() === cleanId ||
            r.filename?.toLowerCase().replace('.html', '') === cleanId
        );
        if (targetRelease) {
          setLegacyResolution({ routeId: rId, kind: 'release', data: targetRelease });
          setRouteDataLoading(false);
          return;
        }

        const targetSport = (sportList || []).find(
          (s) =>
            s.id?.toLowerCase() === cleanId ||
            s.filename?.toLowerCase().replace('.html', '') === cleanId
        );
        if (targetSport) {
          setLegacyResolution({ routeId: rId, kind: 'sport', data: targetSport });
          setRouteDataLoading(false);
          return;
        }

        const targetGame = (gameList || []).find(
          (g) =>
            g.moreLink?.toLowerCase().replace('.html', '') === cleanId ||
            g.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha
        );
        if (targetGame) {
          setLegacyResolution({ routeId: rId, kind: 'game', data: targetGame });
          setRouteDataLoading(false);
          return;
        }

        const targetBook = (bookList || []).find(
          (b) =>
            b.id?.toLowerCase() === cleanId ||
            b.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha
        );
        if (targetBook) {
          setLegacyResolution({ routeId: rId, kind: 'book', data: targetBook });
          setRouteDataLoading(false);
          return;
        }

        // Check series, episodes, and multi-seasons
        let targetSeries = (serList || []).find(
          (s) =>
            s.id?.toLowerCase() === cleanId ||
            s.slug?.toLowerCase() === cleanId ||
            s.filename?.toLowerCase() === `${cleanId}.html` ||
            s.filename?.toLowerCase().replace(/\.html$/, '') === cleanId ||
            s.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha ||
            (cleanId === 'scam1992' && (s.id === 'Scam1992S1' || s.id === 'Scam1992'))
        );
        let targetSeasonNum = 1;

        if (!targetSeries) {
          for (const s of serList || []) {
            if (s.episodes && s.episodes.length > 0) {
              const targetEp = s.episodes.find(
                (ep) =>
                  ep.id?.toLowerCase() === cleanId ||
                  ep.filename?.toLowerCase().replace(/\.html$/, '') === cleanId ||
                  `dbsepisode${ep.episodeNumber}` === cleanId
              );
              if (targetEp) {
                setLegacyResolution({ routeId: rId, kind: 'episode', data: { episode: targetEp, series: s } });
                setRouteDataLoading(false);
                return;
              }
            }
            if (s.seasonsData && s.seasonsData.length > 0) {
              const sIdx = s.seasonsData.findIndex(
                (sd) =>
                  sd.filename?.toLowerCase().replace(/\.html$/, '') === cleanId ||
                  sd.seasonId?.toLowerCase() === cleanId ||
                  sd.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanAlpha
              );
              if (sIdx !== -1) {
                targetSeries = s;
                targetSeasonNum = sIdx + 1;
                break;
              }
            }
          }
        }

        if (targetSeries) {
          setLegacyResolution({ routeId: rId, kind: 'series', data: { series: targetSeries, seasonNum: targetSeasonNum } });
          setRouteDataLoading(false);
          if (!getCachedData('moviesLite')) {
            loadMoviesLite().then((ml) => { if (active) setMoviesLite(ml || []); }).catch(() => {});
          }
          return;
        }

        // Last resort: check movie shard even if it matched the gallery/blog heuristic
        if (looksLikeGalleryOrBlog) {
          const fallbackMovie = await loadFullMovieById(cleanId);
          if (!active) return;
          if (fallbackMovie) {
            setLegacyResolution({ routeId: rId, kind: 'movie', data: fallbackMovie });
            setRouteDataLoading(false);
            return;
          }
        }

        // Clean placeholder movie entry
        setLegacyResolution({ routeId: rId, kind: 'movie', data: createFallbackPlaceholderMovie(rId) });
        setRouteDataLoading(false);
      }
    }

    loadForRoute().catch((err) => {
      console.warn('Route data load error:', err);
      if (active) setRouteDataLoading(false);
    });

    return () => {
      active = false;
    };
  }, [route.type, route.id]);

  // Theme State: defaults to 'dark' on mobile, 'light' on desktop, switchable anytime
  const [theme, setTheme] = useState(() => {
    try {
      if (typeof document !== 'undefined') {
        const docTheme = document.documentElement.getAttribute('data-theme');
        if (docTheme === 'dark' || docTheme === 'light') return docTheme;
      }
      const isMobile =
        typeof window !== 'undefined' &&
        (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
          window.innerWidth <= 768);
      if (!localStorage.getItem('oakshow_theme_v3')) {
        const initial = isMobile ? 'dark' : 'light';
        localStorage.setItem('oakshow_theme_v3', initial);
        return initial;
      }
      const saved =
        localStorage.getItem('oakshow_theme_v3') ||
        localStorage.getItem('oakshow_theme_v2') ||
        localStorage.getItem('oakshow_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return isMobile ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.style.colorScheme = theme;
      localStorage.setItem('oakshow_theme_v3', theme);
      localStorage.setItem('oakshow_theme_v2', theme);
      localStorage.setItem('oakshow_theme', theme);
      const themeColor = theme === 'dark' ? '#030813' : '#ffffff';
      const metaTheme =
        document.getElementById('theme-color-meta') || document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', themeColor);
      }
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    try {
      localStorage.setItem('oakshow_watchlist', JSON.stringify(bookmarks));
      if (currentUser?.uid && firebaseModRef.current) {
        firebaseModRef.current.saveWatchlistToCloud(currentUser.uid, bookmarks);
      }
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks, currentUser]);

  // Global Keyboard Shortcuts (Ctrl+K for search)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const prevRouteTypeRef = useRef(route.type);

  const isListingRoute = (r) => {
    if (!r) return true;
    if (
      ['movie', 'legacy', 'episode', 'series'].includes(r.type) &&
      (r.id || r.type === 'movie' || r.type === 'legacy' || r.type === 'episode')
    ) {
      return false;
    }
    if (r.id && ['game', 'book', 'sports', 'critic', 'emergency-detail', 'releases'].includes(r.type)) {
      return false;
    }
    return true;
  };

  const getRouteKey = (r) => {
    if (!r || !r.type) return 'discover';
    return r.type;
  };

  const handleNavigateWithSave = (target) => {
    if (isListingRoute(route)) {
      const routeKey = getRouteKey(route);
      try {
        sessionStorage.setItem(
          `oakshow_scroll_${routeKey}`,
          JSON.stringify({
            scrollY: window.scrollY || window.pageYOffset || 0,
            visibleCount
          })
        );
      } catch (e) {}
    }
    navigate(target);
  };

  useEffect(() => {
    if (isListingRoute(route)) {
      const routeKey = getRouteKey(route);
      let saved = null;
      try {
        const raw = sessionStorage.getItem(`oakshow_scroll_${routeKey}`);
        if (raw) saved = JSON.parse(raw);
      } catch (e) {}

      if (saved && saved.scrollY > 0) {
        if (saved.visibleCount && saved.visibleCount > 24) {
          setVisibleCount(saved.visibleCount);
        }
        requestAnimationFrame(() => {
          window.scrollTo({ top: saved.scrollY, behavior: 'instant' });
        });
        setTimeout(() => {
          window.scrollTo({ top: saved.scrollY, behavior: 'instant' });
        }, 60);
      } else {
        setVisibleCount(24);
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [route.type, route.id]);

  useEffect(() => {
    if (!isListingRoute(route)) return;
    const routeKey = getRouteKey(route);
    let timer = null;
    const handleScroll = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          const y = window.scrollY || window.pageYOffset || 0;
          if (y > 0) {
            sessionStorage.setItem(
              `oakshow_scroll_${routeKey}`,
              JSON.stringify({
                scrollY: y,
                visibleCount
              })
            );
          }
        } catch (e) {}
      }, 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [route.type, visibleCount]);

  useEffect(() => {
    setVisibleCount(24);
    const routeKey = getRouteKey(route);
    try {
      sessionStorage.removeItem(`oakshow_scroll_${routeKey}`);
    } catch (e) {}
  }, [selectedGenre, selectedLanguage, selectedYear, selectedPlatform, sortBy]);

  useEffect(() => {
    if (prevRouteTypeRef.current !== route.type) {
      const prevIsList = isListingRoute({ type: prevRouteTypeRef.current });
      const nextIsList = isListingRoute(route);
      if (prevIsList && nextIsList && prevRouteTypeRef.current !== route.type) {
        setSelectedGenre('All');
        setSelectedLanguage('All');
        setSelectedYear('All');
        setSelectedPlatform('All');
      }
      prevRouteTypeRef.current = route.type;
    }
  }, [route.type]);

  const toggleBookmark = (item) => {
    setBookmarks((prev) => {
      const exists = prev.some((m) => m.id === item.id);
      if (exists) {
        return prev.filter((m) => m.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const removeBookmark = (id) => {
    setBookmarks((prev) => prev.filter((m) => m.id !== id));
  };

  const clearAllBookmarks = () => {
    setBookmarks([]);
  };

  const totalMoviesCount = homeBootstrap?.totalMovies || moviesLite.length || 1118;

  // Extract all distinct genres, languages, and years based on active category
  const { allGenres, allLanguages, allYears, allPlatforms } = useMemo(() => {
    const genreSet = new Set();
    const langSet = new Set();
    const yearSet = new Set();
    const platformSet = new Set();

    let pool = moviesLite;
    if (route.type === 'indian') pool = moviesLite.filter((m) => m.category === 'Indian');
    else if (route.type === 'hollywood') pool = moviesLite.filter((m) => m.category === 'Hollywood');
    else if (route.type === 'international') pool = moviesLite.filter((m) => m.category === 'International');
    else if (route.type === 'ott')
      pool = moviesLite.filter(
        (m) => m.watchOnline && Array.isArray(m.watchOnline) && m.watchOnline.some((w) => w.url && w.url.trim() && w.url !== '#')
      );

    pool.forEach((m) => {
      if (m.genre) {
        if (/time\s*loop/i.test(m.genre)) genreSet.add('Time Loop');
        if (/time\s*travel/i.test(m.genre)) genreSet.add('Time Travel');
        m.genre
          .replace(/time\s*loop/gi, '')
          .replace(/time\s*travel/gi, '')
          .split(/[\/, ]+/)
          .forEach((g) => {
            if (g.trim() && g.length > 2) genreSet.add(g.trim());
          });
      }
      if (m.language)
        m.language.split(/[\/, ]+/).forEach((l) => {
          if (l.trim() && l.length > 2) langSet.add(l.trim());
        });
      if (m.year) yearSet.add(m.year);
      if (m.watchOnline && Array.isArray(m.watchOnline)) {
        m.watchOnline.forEach((w) => {
          if (w.platform && w.platform.trim() && w.url && w.url.trim() && w.url !== '#') {
            platformSet.add(w.platform.trim());
          }
        });
      }
    });

    return {
      allGenres: ['All', ...Array.from(genreSet).sort()],
      allLanguages: ['All', ...Array.from(langSet).sort()],
      allYears: ['All', ...Array.from(yearSet).sort((a, b) => b.localeCompare(a))],
      allPlatforms: ['All', ...Array.from(platformSet).sort()]
    };
  }, [route.type, moviesLite]);

  // Main movie catalog filtering
  const filteredMovies = useMemo(() => {
    if (!moviesLite.length) return [];
    let list = [...moviesLite];

    if (route.type === 'indian') {
      list = list.filter((m) => m.category === 'Indian');
    } else if (route.type === 'hollywood') {
      list = list.filter((m) => m.category === 'Hollywood');
    } else if (route.type === 'international') {
      list = list.filter((m) => m.category === 'International');
    } else if (route.type === 'ott') {
      list = list.filter(
        (m) => m.watchOnline && Array.isArray(m.watchOnline) && m.watchOnline.some((w) => w.url && w.url.trim() && w.url !== '#')
      );
    }

    if (selectedPlatform !== 'All') {
      list = list.filter(
        (m) =>
          m.watchOnline &&
          Array.isArray(m.watchOnline) &&
          m.watchOnline.some(
            (w) =>
              w.platform &&
              w.platform.trim().toLowerCase() === selectedPlatform.toLowerCase() &&
              w.url &&
              w.url.trim() &&
              w.url !== '#'
          )
      );
    }

    if (selectedGenre !== 'All') {
      list = list.filter((m) => m.genre && m.genre.toLowerCase().includes(selectedGenre.toLowerCase()));
    }

    if (selectedLanguage !== 'All') {
      list = list.filter((m) => m.language && m.language.toLowerCase().includes(selectedLanguage.toLowerCase()));
    }

    if (selectedYear !== 'All') {
      list = list.filter((m) => m.year === selectedYear);
    }

    list.sort((a, b) => {
      if (sortBy === 'latest-high') {
        const yrA = parseInt(a.year, 10) || 0;
        const yrB = parseInt(b.year, 10) || 0;
        if (yrB !== yrA) return yrB - yrA;
        return (b.score || 0) - (a.score || 0);
      } else if (sortBy === 'newest') {
        const yrA = parseInt(a.year, 10) || 0;
        const yrB = parseInt(b.year, 10) || 0;
        if (yrB !== yrA) return yrB - yrA;
        return (a.title || '').localeCompare(b.title || '');
      } else if (sortBy === 'oldest') {
        const yrA = parseInt(a.year, 10) || 9999;
        const yrB = parseInt(b.year, 10) || 9999;
        if (yrA !== yrB) return yrA - yrB;
        return (a.title || '').localeCompare(b.title || '');
      } else if (sortBy === 'rating-high' || sortBy === 'rating') {
        const scoreA = typeof a.score === 'number' ? a.score : parseFloat(a.ratings?.[0]?.score) || 0;
        const scoreB = typeof b.score === 'number' ? b.score : parseFloat(b.ratings?.[0]?.score) || 0;
        if (scoreB !== scoreA) return scoreB - scoreA;
        const yrA = parseInt(a.year, 10) || 0;
        const yrB = parseInt(b.year, 10) || 0;
        return yrB - yrA;
      } else if (sortBy === 'rating-low') {
        const scoreA = typeof a.score === 'number' ? a.score : parseFloat(a.ratings?.[0]?.score) || 0;
        const scoreB = typeof b.score === 'number' ? b.score : parseFloat(b.ratings?.[0]?.score) || 0;
        if (scoreA !== scoreB) return scoreA - scoreB;
        const yrA = parseInt(a.year, 10) || 0;
        const yrB = parseInt(b.year, 10) || 0;
        return yrB - yrA;
      } else if (sortBy === 'title-desc') {
        return (b.title || '').localeCompare(a.title || '');
      } else {
        return (a.title || '').localeCompare(b.title || '');
      }
    });

    return list;
  }, [moviesLite, route.type, selectedGenre, selectedLanguage, selectedYear, selectedPlatform, sortBy]);

  // Handle item select from SearchModal
  const handleSelectItem = (item) => {
    setSearchOpen(false);
    if (!item) return;
    const itemType = (item.type || '').toLowerCase();
    const rawFile = item.filename || item.fileName || (item.cleanUrl ? item.cleanUrl.replace(/^\/+/, '') : '');
    const resolvedId =
      item.id ||
      (rawFile ? rawFile.replace(/\.html$/i, '') : '') ||
      (item.title ? item.title.replace(/[^a-zA-Z0-9]/g, '') : '');

    if (!resolvedId && !item.title) return;

    if (itemType === 'careers' || resolvedId?.toLowerCase() === 'careers') {
      navigate('careers');
      return;
    }

    if (itemType === 'emergency' || itemType === 'emergencies') {
      navigate(`emergency/${resolvedId}`);
    } else if (itemType === 'music') {
      navigate('music');
    } else if (itemType === 'trailer' || itemType === 'trailers') {
      navigate('trailers');
    } else if (itemType === 'event' || itemType === 'events') {
      navigate('events');
    } else if (itemType === 'movie') {
      const found = moviesLite.find(
        (m) =>
          (resolvedId && m.id?.toLowerCase() === resolvedId.toLowerCase()) ||
          (item.title && m.title?.toLowerCase() === item.title.toLowerCase()) ||
          (m.aliases && resolvedId && m.aliases.some((a) => a.toLowerCase().replace(/\.html$/i, '') === resolvedId.toLowerCase()))
      );
      const slug = found ? found.id : resolvedId || rawFile.replace(/\.html$/i, '');
      if (slug) {
        navigate(`movie/${slug}`);
      }
    } else if (itemType === 'episode' || (resolvedId && resolvedId.toLowerCase().startsWith('dbsepisode'))) {
      navigate(rawFile ? rawFile.replace(/\.html$/i, '') : `episode/${resolvedId}`);
    } else if (itemType === 'series') {
      navigate(`series/${resolvedId}`);
    } else if (itemType === 'game') {
      navigate(`game/${resolvedId}`);
    } else if (itemType === 'book') {
      navigate(`book/${resolvedId}`);
    } else if (itemType === 'sports') {
      navigate(`sports/${resolvedId}`);
    } else if (itemType === 'review') {
      navigate('reviews');
    } else {
      const found = moviesLite.find(
        (m) =>
          (resolvedId && m.id?.toLowerCase() === resolvedId.toLowerCase()) ||
          (item.title && m.title?.toLowerCase() === item.title.toLowerCase())
      );
      const slug = found ? found.id : resolvedId;
      if (slug) {
        navigate(`movie/${slug}`);
      }
    }
  };

  // Map route.type to activeTab name for navbar highlighting
  const currentNavTab = useMemo(() => {
    if (
      [
        'discover',
        'indian',
        'hollywood',
        'international',
        'ott',
        'releases',
        'upcoming',
        'reviews',
        'sports-hub',
        'games-books',
        'news',
        'blog',
        'galleries',
        'emergencies',
        'music',
        'trailers',
        'events'
      ].includes(route.type)
    ) {
      return route.type;
    }
    if (route.type === 'emergency' || route.type === 'emergency-detail') return 'emergencies';
    if (route.type === 'gallery') return 'galleries';
    if (route.type === 'series' || route.type === 'series-hub' || route.type === 'episode') return 'series';
    if (route.type === 'sports') return 'sports';
    if (route.type === 'game' || route.type === 'book' || route.type === 'games' || route.type === 'books') return 'games-books';
    if (route.type === 'movie') return 'discover';
    return 'discover';
  }, [route.type]);

  const sharedNavbarProps = {
    setActiveTab: navigate,
    openSearch: () => setSearchOpen(true),
    bookmarkCount: bookmarks.length,
    onOpenBookmarks: () => setBookmarksDrawerOpen(true),
    totalMoviesCount,
    currentUser,
    onOpenAuth: handleOpenAuth,
    onLogout: handleLogout,
    theme,
    onToggleTheme: toggleTheme
  };

  const renderGlobalModals = () => (
    <>
      {activeVideo && (
        <Suspense fallback={null}>
          <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
        </Suspense>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            searchIndex={searchIndexData}
            onSelectItem={handleSelectItem}
          />
        </Suspense>
      )}
      {bookmarksDrawerOpen && (
        <Suspense fallback={null}>
          <BookmarksDrawer
            isOpen={bookmarksDrawerOpen}
            onClose={() => setBookmarksDrawerOpen(false)}
            bookmarks={bookmarks}
            onRemoveBookmark={removeBookmark}
            onClearAll={clearAllBookmarks}
            onSelectMovie={(m) => {
              setBookmarksDrawerOpen(false);
              navigate(`movie/${m.id}`);
            }}
            currentUser={currentUser}
            onOpenAuth={handleOpenAuth}
          />
        </Suspense>
      )}
      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            initialMode={authModalMode}
            onSuccess={(u) => setCurrentUser(u)}
          />
        </Suspense>
      )}
    </>
  );

  // =========================================================================
  // ROUTE RENDERING DISPATCHER
  // =========================================================================

  // 0. Standalone CAREERS & BECOME A CRITIC PAGE
  if (
    route.type === 'careers' ||
    ((route.type === 'legacy' || route.type === 'movie') && (route.id || '').toLowerCase().replace(/\.html$/, '') === 'careers')
  ) {
    updatePageMeta(
      'Careers at OakShow | Now Become a Critic',
      'Have you ever dreamed to be a movie, series, or game critic? Make that dream a reality with OakShow. Join the OakForce, publish verified reviews, and become a critic on OakShow.',
      '/images/become-a-movie-critic.jpg',
      'https://oakshow.in/Careers.html'
    );
    return (
      <div className="app-root">
        <Navbar activeTab="reviews" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <CareersPage onNavigate={navigate} onBack={() => navigate('reviews')} />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 1. Standalone MOVIE / LEGACY PAGE
  if (route.type === 'movie' || route.type === 'legacy') {
    const isResolvedForCurrentRoute = legacyResolution.routeId === route.id && legacyResolution.kind;

    if (!isResolvedForCurrentRoute || routeDataLoading) {
      return (
        <div className="app-root">
          <Navbar activeTab={currentNavTab} {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'emergency') {
      const targetEmergency = legacyResolution.data;
      updatePageMeta(
        `${targetEmergency.title} — OakShow Emergency & Disaster Relief Dispatch`,
        targetEmergency.summary,
        targetEmergency.banner || targetEmergency.poster
      );
      return (
        <div className="app-root">
          <Navbar activeTab="emergencies" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <EmergencyDetailPage
              emergency={targetEmergency}
              onNavigate={navigate}
              onBack={() => navigate('emergencies')}
            />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'gallery') {
      const gToDisplay = legacyResolution.data;
      if (gToDisplay) {
        updatePageMeta(
          `${gToDisplay.title} — OakShow HD Wallpapers & Photo Vault`,
          gToDisplay.description,
          gToDisplay.coverImage
        );
      }
      return (
        <div className="app-root">
          <Navbar activeTab="galleries" {...sharedNavbarProps} />
          <div className="container tab-view">
            <Suspense fallback={<PageLoader />}>
              <GalleriesHub
                galleriesData={galleriesData}
                onNavigate={navigate}
                onSelectMovie={(slug) => navigate(`movie/${slug}`)}
              />
            </Suspense>
          </div>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'blog') {
      const targetBlog = legacyResolution.data;
      const modernBlogUrl = targetBlog.link.startsWith('/') ? targetBlog.link : `/${targetBlog.link}`;
      if (typeof window !== 'undefined' && !window.location.pathname.endsWith(targetBlog.link)) {
        window.location.href = modernBlogUrl;
        return null;
      }
    }

    if (legacyResolution.kind === 'review') {
      const targetReview = legacyResolution.data;
      updatePageMeta(
        `${targetReview.title} — OakShow Critic Review`,
        targetReview.excerpt || targetReview.plot || 'Read verified film critic reviews on OakShow.',
        targetReview.banner
      );
      return (
        <div className="app-root">
          <Navbar activeTab="reviews" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <CriticReviewDetailPage
              review={targetReview}
              allReviews={reviewsData}
              onNavigate={navigate}
              bookmarks={bookmarks}
              onToggleBookmark={toggleBookmark}
            />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'release') {
      const targetRelease = legacyResolution.data;
      updatePageMeta(
        targetRelease.title
          ? `${targetRelease.title} — OakShow Release Matrix`
          : `Cinema Releases ${targetRelease.month} ${targetRelease.year} — OakShow`,
        `Explore all movies released in ${targetRelease.month} ${targetRelease.year} on OakShow`
      );
      return (
        <div className="app-root">
          <Navbar activeTab="releases" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <ReleaseMonthDetailPage releaseItem={targetRelease} movies={moviesLite} onNavigate={navigate} />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'sport') {
      const targetSport = legacyResolution.data;
      updatePageMeta(
        targetSport.metaTitle || `${targetSport.title} Schedule & Results — OakShow Sports`,
        targetSport.meta?.description,
        targetSport.meta?.ogImage
      );
      return (
        <div className="app-root">
          <Navbar activeTab="sports" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <SportsDetailPage tournament={targetSport} onNavigate={navigate} />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'game') {
      const targetGame = legacyResolution.data;
      updatePageMeta(
        targetGame.metaTitle || `${targetGame.title} Game Ratings & Reviews — OakShow`,
        targetGame.description,
        targetGame.poster
      );
      return (
        <div className="app-root">
          <Navbar activeTab="games-books" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <GameDetailPage game={targetGame} onNavigate={navigate} />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'book') {
      const targetBook = legacyResolution.data;
      updatePageMeta(
        targetBook.metaTitle || `${targetBook.title} Book Review & Overview — OakShow`,
        targetBook.description,
        targetBook.poster
      );
      return (
        <div className="app-root">
          <Navbar activeTab="games-books" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <BookDetailPage book={targetBook} onNavigate={navigate} />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'episode') {
      const { episode: targetEp, series: s } = legacyResolution.data;
      const epTitle = `${s.title} Episode ${targetEp.episodeNumber}: ${targetEp.title} — OakShow`;
      const epThumb = targetEp.thumbnail
        ? targetEp.thumbnail.startsWith('/')
          ? targetEp.thumbnail
          : `/${targetEp.thumbnail}`
        : getShareImage(s);
      const epCanonical = `https://oakshow.in/${targetEp.filename || `${targetEp.id}.html`}`;

      updatePageMeta(epTitle, targetEp.plot || s.description, epThumb, epCanonical, 'video.episode');
      return (
        <div className="app-root">
          <Navbar activeTab="series" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <EpisodeDetailPage
              episode={targetEp}
              series={s}
              allEpisodes={s.episodes || []}
              onNavigate={navigate}
              isBookmarked={bookmarks.some((b) => b.id === targetEp.id || b.id === s.id)}
              onToggleBookmark={toggleBookmark}
            />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    if (legacyResolution.kind === 'series') {
      const { series: targetSeries, seasonNum: targetSeasonNum } = legacyResolution.data;
      const seriesPageTitle = targetSeries.metaTitle || `${targetSeries.title} All Ratings, Episodes & Reviews — OakShow`;
      const seriesCanonical = getItemCanonicalUrl(targetSeries);
      const seriesShareImg = getShareImage(targetSeries);
      const seriesSchema = {
        '@context': 'https://schema.org',
        '@type': 'TVSeries',
        name: targetSeries.title,
        description: targetSeries.description,
        image: seriesShareImg,
        url: seriesCanonical
      };
      updatePageMeta(seriesPageTitle, targetSeries.description, seriesShareImg, seriesCanonical, 'video.tv_show', seriesSchema);
      return (
        <div className="app-root">
          <Navbar activeTab="series" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <SeriesDetailPage
              series={targetSeries}
              allSeries={seriesFull}
              allMovies={moviesLite}
              initialEpisodeId={route.episodeId}
              initialSeason={targetSeasonNum}
              onNavigate={navigate}
              isBookmarked={bookmarks.some((b) => b.id === targetSeries.id)}
              onToggleBookmark={toggleBookmark}
            />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    // Movie Detail Page
    const targetMovie = legacyResolution.data || createFallbackPlaceholderMovie(route.id);
    const moviePageTitle =
      targetMovie.metaTitle ||
      `${targetMovie.title}${targetMovie.year ? ` (${targetMovie.year})` : ''} All Ratings, Reviews, Tickets & Stills — OakShow`;
    const movieCanonical = getItemCanonicalUrl(targetMovie);
    const movieShareImg = getShareImage(targetMovie);
    const movieSchema = {
      '@context': 'https://schema.org',
      '@type': 'Movie',
      name: targetMovie.title,
      description: targetMovie.description || targetMovie.plot,
      image: movieShareImg,
      url: movieCanonical,
      datePublished: targetMovie.year || targetMovie.releaseDate,
      director: targetMovie.director ? { '@type': 'Person', name: targetMovie.director } : undefined,
      aggregateRating:
        targetMovie.ratings && targetMovie.ratings.length > 0
          ? {
              '@type': 'AggregateRating',
              ratingValue: targetMovie.ratings[0].score,
              bestRating: '10',
              ratingCount: '100'
            }
          : undefined
    };
    updatePageMeta(moviePageTitle, targetMovie.description, movieShareImg, movieCanonical, 'video.movie', movieSchema);

    return (
      <div className="app-root">
        <Navbar activeTab={currentNavTab} {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <MovieDetailPage
            movie={targetMovie}
            allMovies={moviesLite}
            allSeries={seriesLite}
            onNavigate={navigate}
            isBookmarked={bookmarks.some((b) => b.id === targetMovie.id)}
            onToggleBookmark={toggleBookmark}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 2. Standalone TV SERIES PAGE
  if (route.type === 'series' && route.id) {
    if (!seriesFull.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="series" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase().replace(/\.html$/, '');
    let targetSeasonNum = 1;
    let targetSeries = seriesFull.find(
      (s) =>
        s.id?.toLowerCase() === cleanId ||
        s.slug?.toLowerCase() === cleanId ||
        s.filename?.toLowerCase() === `${cleanId}.html` ||
        s.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
    );

    if (!targetSeries) {
      for (const s of seriesFull) {
        if (s.seasonsData && s.seasonsData.length > 0) {
          const sIdx = s.seasonsData.findIndex(
            (sd) =>
              sd.filename?.toLowerCase().replace(/\.html$/, '') === cleanId ||
              sd.seasonId?.toLowerCase() === cleanId ||
              sd.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
          );
          if (sIdx !== -1) {
            targetSeries = s;
            targetSeasonNum = sIdx + 1;
            break;
          }
        }
      }
    }

    if (!targetSeries && moviesLite.length) {
      targetSeries = moviesLite.find(
        (m) =>
          m.id?.toLowerCase() === cleanId ||
          m.slug?.toLowerCase() === cleanId ||
          m.filename?.toLowerCase() === `${cleanId}.html` ||
          m.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
      );
    }

    if (!targetSeries) {
      targetSeries = seriesFull[0];
    }

    const seriesPageTitle = targetSeries?.metaTitle || `${targetSeries?.title} All Ratings, Episodes & Reviews — OakShow`;
    const seriesCanonical = getItemCanonicalUrl(targetSeries);
    const seriesShareImg = getShareImage(targetSeries);
    const seriesSchema = {
      '@context': 'https://schema.org',
      '@type': 'TVSeries',
      name: targetSeries?.title,
      description: targetSeries?.description,
      image: seriesShareImg,
      url: seriesCanonical
    };
    updatePageMeta(seriesPageTitle, targetSeries?.description, seriesShareImg, seriesCanonical, 'video.tv_show', seriesSchema);

    return (
      <div className="app-root">
        <Navbar activeTab="series" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <SeriesDetailPage
            series={targetSeries}
            allSeries={seriesFull}
            allMovies={moviesLite}
            initialEpisodeId={route.episodeId}
            initialSeason={targetSeasonNum}
            onNavigate={navigate}
            isBookmarked={bookmarks.some((b) => b.id === targetSeries.id)}
            onToggleBookmark={toggleBookmark}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 2.1 Standalone TV EPISODE PAGE
  if (route.type === 'episode' && route.id) {
    if (!seriesFull.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="series" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase().replace(/\.html$/, '');
    let targetSeries = null;
    let targetEpisode = null;

    for (const s of seriesFull) {
      if (s.episodes && s.episodes.length > 0) {
        const found = s.episodes.find(
          (ep) =>
            ep.id?.toLowerCase() === cleanId ||
            ep.filename?.toLowerCase().replace(/\.html$/, '') === cleanId ||
            `dbsepisode${ep.episodeNumber}` === cleanId
        );
        if (found) {
          targetSeries = s;
          targetEpisode = found;
          break;
        }
      }
    }

    if (!targetSeries) {
      targetSeries = seriesFull.find((s) => s.id === 'DragonBallSuperTvSeries') || seriesFull[0];
      const eps = targetSeries?.episodes || [];
      targetEpisode =
        eps.find(
          (ep) =>
            ep.id?.toLowerCase() === cleanId ||
            ep.filename?.toLowerCase() === `${cleanId}.html` ||
            ep.filename?.toLowerCase() === cleanId ||
            ep.episodeNumber === parseInt(cleanId.replace(/\D/g, ''), 10)
        ) ||
        eps[eps.length - 1] ||
        eps[0];
    }

    const allEps = targetSeries?.episodes || [];
    const epTitle = targetEpisode?.title || 'Episode';
    const epNum = targetEpisode?.episodeNumber || '';
    const seriesTitle = targetSeries?.title || 'Web Series';
    const pageTitle = `${seriesTitle} Episode ${epNum}: ${epTitle} — All Ratings, Air Dates & Plot — OakShow`;
    const canonical = getItemCanonicalUrl(targetEpisode);
    const shareImg = getShareImage(targetSeries);
    const epSchema = {
      '@context': 'https://schema.org',
      '@type': 'TVEpisode',
      name: epTitle,
      episodeNumber: epNum,
      partOfSeries: {
        '@type': 'TVSeries',
        name: seriesTitle
      },
      description: targetEpisode?.plot,
      image: targetEpisode?.thumbnail
        ? targetEpisode.thumbnail.startsWith('/')
          ? targetEpisode.thumbnail
          : `/${targetEpisode.thumbnail}`
        : shareImg,
      url: canonical
    };
    updatePageMeta(pageTitle, targetEpisode?.plot, shareImg, canonical, 'video.tv_show', epSchema);

    return (
      <div className="app-root">
        <Navbar activeTab="series" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <EpisodeDetailPage
            episode={targetEpisode}
            series={targetSeries}
            allEpisodes={allEps}
            onNavigate={navigate}
            isBookmarked={bookmarks.some((b) => b.id === targetSeries.id)}
            onToggleBookmark={toggleBookmark}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 3. Standalone VIDEO GAME PAGE
  if (route.type === 'game' && route.id) {
    if (!gamesData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="games-books" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase();
    const targetGame =
      gamesData.find(
        (g) =>
          g.moreLink?.toLowerCase().replace('.html', '') === cleanId ||
          g.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
      ) || gamesData[0];

    updatePageMeta(
      targetGame?.metaTitle || `${targetGame?.title} Game Ratings & Reviews — OakShow`,
      targetGame?.description,
      targetGame?.poster
    );

    return (
      <div className="app-root">
        <Navbar activeTab="games-books" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <GameDetailPage game={targetGame} onNavigate={navigate} />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 4. Standalone BOOK PAGE
  if (route.type === 'book' && route.id) {
    if (!booksData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="games-books" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase();
    const targetBook =
      booksData.find(
        (b) =>
          b.id?.toLowerCase() === cleanId ||
          b.title?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
      ) || booksData[0];

    updatePageMeta(
      targetBook?.metaTitle || `${targetBook?.title} Book Review & Overview — OakShow`,
      targetBook?.description,
      targetBook?.poster
    );

    return (
      <div className="app-root">
        <Navbar activeTab="games-books" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <BookDetailPage book={targetBook} onNavigate={navigate} />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 5. Standalone SPORTS PAGE
  if (route.type === 'sports' && route.id) {
    if (!sportsData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="sports" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase();
    const targetTournament =
      sportsData.find(
        (s) => s.id?.toLowerCase() === cleanId || s.filename?.toLowerCase().replace('.html', '') === cleanId
      ) || sportsData[0];

    updatePageMeta(
      targetTournament?.metaTitle || `${targetTournament?.title} Schedule & Results — OakShow Sports`,
      targetTournament?.meta?.description,
      targetTournament?.meta?.ogImage
    );

    return (
      <div className="app-root">
        <Navbar activeTab="sports" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <SportsDetailPage tournament={targetTournament} onNavigate={navigate} />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 6. Standalone RELEASE CALENDAR MONTH PAGE
  if (route.type === 'releases' && route.id) {
    if (!releasesData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="releases" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase();
    const targetRelease = releasesData.find(
      (r) => r.id?.toLowerCase() === cleanId || r.filename?.toLowerCase().replace('.html', '') === cleanId
    );

    if (targetRelease) {
      updatePageMeta(
        targetRelease.title
          ? `${targetRelease.title} — OakShow Release Matrix`
          : `Cinema Releases ${targetRelease.month} ${targetRelease.year} — OakShow`,
        `Explore all movies released in ${targetRelease.month} ${targetRelease.year} on OakShow`
      );
      return (
        <div className="app-root">
          <Navbar activeTab="releases" {...sharedNavbarProps} />
          <Suspense fallback={<PageLoader />}>
            <ReleaseMonthDetailPage
              releaseItem={targetRelease}
              movies={moviesLite}
              onNavigate={navigate}
              onPlayTrailer={setActiveVideo}
              bookmarks={bookmarks}
              onToggleBookmark={toggleBookmark}
            />
          </Suspense>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }
  }

  // 7. Standalone CRITIC PROFILE PAGE
  if (route.type === 'critic' && route.id) {
    if (!criticsData.length && !reviewsData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="reviews" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase();
    let targetCritic = criticsData.find(
      (c) =>
        c.id.toLowerCase() === cleanId ||
        c.slug?.toLowerCase() === cleanId ||
        c.name?.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, '')
    );

    if (!targetCritic) {
      const matchingRev = reviewsData.find(
        (r) =>
          (r.criticId && r.criticId.toLowerCase() === cleanId) ||
          (r.author && r.author.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId.replace(/[^a-z0-9]/g, ''))
      );
      if (matchingRev) {
        targetCritic = {
          id: matchingRev.criticId || cleanId,
          slug: matchingRev.criticId || cleanId,
          name: matchingRev.criticName || matchingRev.author,
          designation: `${matchingRev.outlet || matchingRev.author} Verified Critic`,
          location: 'National & Global Cinema Editorial',
          joiningDate: 'August 2023',
          avatar: matchingRev.criticAvatar || '/favicon.png',
          coverImage: matchingRev.banner || 'pics/Films/Jailer/2.jpeg',
          bio: `Verified film critic and editorial coverage by ${matchingRev.author}. Published across OakShow Certified Reviews.`,
          hobbies: 'Film Criticism, Indian Cinema, Mass Entertainers',
          socials: matchingRev.url ? [{ platform: 'Website', url: matchingRev.url }] : [],
          featuredPosters: [matchingRev.banner || 'pics/Films/Jailer/1.jpeg'],
          totalReviews: reviewsData.filter((r) => r.criticId === matchingRev.criticId || r.author === matchingRev.author).length,
          avgRating: matchingRev.score ? String(matchingRev.score) : '3.5'
        };
      } else {
        targetCritic = criticsData[0];
      }
    }

    if (targetCritic) {
      updatePageMeta(`${targetCritic.name} — OakShow Certified Critic Profile`, targetCritic.bio, targetCritic.avatar);
    }

    return (
      <div className="app-root">
        <Navbar activeTab="reviews" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <CriticProfilePage
            critic={targetCritic}
            allReviews={reviewsData}
            onNavigate={navigate}
            onBack={() => navigate('reviews')}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 7.5. Standalone CRITIC REVIEW DETAIL PAGE
  if ((route.type === 'critic-review' || route.type === 'review-detail') && route.id) {
    if (!reviewsData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="reviews" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase().replace('.html', '').replace(/^\/+/, '');
    const targetReview =
      reviewsData.find(
        (r) =>
          r.id?.toLowerCase() === cleanId ||
          r.link?.toLowerCase().replace('.html', '') === cleanId ||
          r.file?.toLowerCase().replace('.html', '') === cleanId ||
          (cleanId.endsWith('-review') && r.id?.toLowerCase().includes(cleanId)) ||
          (r.link && cleanId.includes(r.link.toLowerCase().replace('.html', '')))
      ) || reviewsData[0];

    updatePageMeta(
      targetReview ? `${targetReview.title} — OakShow Critic Review` : 'OakShow Film Critic Review',
      targetReview?.excerpt || targetReview?.plot || 'Read verified film critic reviews on OakShow.',
      targetReview?.banner
    );

    return (
      <div className="app-root">
        <Navbar activeTab="reviews" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <CriticReviewDetailPage
            review={targetReview}
            allReviews={reviewsData}
            onNavigate={navigate}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 8. Standalone EMERGENCY DETAIL PAGE
  if ((route.type === 'emergency-detail' || route.type === 'emergency') && route.id) {
    if (!emergenciesData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="emergencies" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase().replace(/[^a-z0-9]/g, '');
    const targetEmergency =
      emergenciesData.find((e) => {
        const legacyBase = (e.legacyFilename || '').toLowerCase().replace(/^.*\//, '').replace(/\.html$/, '').replace(/[^a-z0-9]/g, '');
        return (
          e.id.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId ||
          e.slug.toLowerCase().replace(/[^a-z0-9]/g, '') === cleanId ||
          (legacyBase && legacyBase === cleanId)
        );
      }) || emergenciesData[0];

    updatePageMeta(
      `${targetEmergency.title} — OakShow Emergency & Disaster Relief Dispatch`,
      targetEmergency.summary,
      targetEmergency.banner || targetEmergency.poster
    );

    return (
      <div className="app-root">
        <Navbar activeTab="emergencies" {...sharedNavbarProps} />
        <Suspense fallback={<PageLoader />}>
          <EmergencyDetailPage
            emergency={targetEmergency}
            onNavigate={navigate}
            onBack={() => navigate('emergencies')}
          />
        </Suspense>
        <Footer onSelectCategory={navigate} />
        {renderGlobalModals()}
      </div>
    );
  }

  // 9. Standalone PHOTO GALLERY & STILLS PAGE
  if ((route.type === 'gallery' || route.type === 'galleries') && route.id) {
    if (!galleriesData.length) {
      return (
        <div className="app-root">
          <Navbar activeTab="galleries" {...sharedNavbarProps} />
          <PageLoader />
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }

    const cleanId = route.id.toLowerCase().replace(/\.html$/i, '');
    const targetGallery = galleriesData.find((g) => {
      const gId = (g.id || '').toLowerCase().replace(/\.html$/i, '');
      const gFilename = (g.filename || '').toLowerCase().replace(/\.html$/i, '').replace(/^galleries\//i, '');
      const gSlug = (g.movieSlug || '').toLowerCase();
      return (
        gId === cleanId ||
        gFilename === cleanId ||
        gSlug === cleanId ||
        cleanId.includes(gId) ||
        gId.includes(cleanId) ||
        (g.title && g.title.toLowerCase().includes(cleanId))
      );
    });

    if (targetGallery) {
      updatePageMeta(
        `${targetGallery.title} — OakShow HD Gallery & Posters Vault`,
        targetGallery.description || `Explore ${targetGallery.title} official HD posters, photoshoot stills, and wallpapers on OakShow`,
        targetGallery.coverImage
      );

      return (
        <div className="app-root">
          <Navbar activeTab="galleries" {...sharedNavbarProps} />
          <div className="container">
            <Suspense fallback={<PageLoader />}>
              <GalleriesHub
                galleriesData={galleriesData}
                initialGalleryId={targetGallery.id}
                onNavigate={navigate}
                onSelectMovie={(slug) => navigate(`movie/${slug}`)}
              />
            </Suspense>
          </div>
          <Footer onSelectCategory={navigate} />
          {renderGlobalModals()}
        </div>
      );
    }
  }

  // =========================================================================
  // CATEGORY HUBS & DISCOVER HOME DYNAMIC META TITLES
  // =========================================================================
  if (route.type === 'discover') {
    updatePageMeta(
      'OakShow-The One Destination For Everything On Entertainment',
      'Unified movie ratings, critic reviews, showtimes, trailers and bookings in one place.'
    );
  } else if (route.type === 'indian') {
    updatePageMeta(
      'Indian Cinema (Bollywood, Tollywood, Kollywood & Mollywood) — OakShow',
      'Browse verified ratings, reviews, streaming providers and bookings for Indian movies.'
    );
  } else if (route.type === 'hollywood') {
    updatePageMeta(
      'Hollywood Studio Blockbusters & Classics — OakShow',
      'Browse verified ratings, reviews, streaming providers and bookings for Hollywood blockbusters.'
    );
  } else if (route.type === 'international') {
    updatePageMeta(
      'International Cinema, Anime & World Movies — OakShow',
      'Explore global cinema, Japanese anime, and European releases on OakShow.'
    );
  } else if (route.type === 'ott') {
    updatePageMeta(
      'Movies on OTT & Online Streaming Platforms — OakShow',
      'Browse movies streaming on Netflix, Amazon Prime Video, Sun NXT, Disney+ Hotstar, SonyLIV, ZEE5, Apple TV, and more.'
    );
  } else if (route.type === 'series-hub' || route.type === 'series') {
    updatePageMeta(
      'Web Series & Television Shows Vault — OakShow',
      'Binge-worthy web series, episode guides, ratings, and streaming platforms.'
    );
  } else if (route.type === 'releases') {
    updatePageMeta(
      'Cinema Release Matrix & Monthly Calendars (2015–2022+) — OakShow',
      'Complete month-by-month release schedules for Indian and Hollywood films.'
    );
  } else if (route.type === 'upcoming') {
    updatePageMeta(
      'Upcoming Movies & Anticipated Premiere Countdown — OakShow',
      'Explore anticipated theatrical releases, upcoming blockbusters, trailers, and advance ticket booking alerts for Indian cinema and Hollywood.'
    );
  } else if (route.type === 'reviews') {
    updatePageMeta(
      'OakShow Editorial & Critic Reviews — Certified Ratings & Remarks',
      'Unbiased film criticism, certified reviewer profiles, and OakShow official remarks.'
    );
  } else if (route.type === 'remarks') {
    updatePageMeta(
      'OakShow Remarks & Meaning Guide — 4 Certified Verdicts',
      'Understanding OakShow official verdict remarks: Must Watch, Safe to Watch, Above Average, and Warning.'
    );
  } else if (route.type === 'sports-hub' || route.type === 'sports') {
    updatePageMeta(
      'Sports Tournaments & World Cup Archives — OakShow',
      "2018 FIFA World Cup, Women's Hockey World Cup, and football schedules."
    );
  } else if (route.type === 'games-books' || route.type === 'games' || route.type === 'books') {
    updatePageMeta('Video Games & Recommended Literature Shortlists — OakShow', 'Shortlisted top video games and must-read books.');
  } else if (route.type === 'news') {
    updatePageMeta(
      'OakShow News & Current Affairs Reports — Verified Cinema & Box Office Bulletins',
      'Verified cinema headlines, box office milestones, and current affairs reports.'
    );
  } else if (route.type === 'galleries' || route.type === 'gallery') {
    updatePageMeta(
      'OakShow Movie Galleries & Character Posters Vault — HD Wallpapers & Stills',
      'High-definition official movie wallpapers, photoshoot stills, character posters, and photo archives.'
    );
  } else if (route.type === 'blog') {
    updatePageMeta(
      'OakShow Cinema Perspectives & Editorial Essays',
      'In-depth cinema features, retrospectives, and cultural commentary.'
    );
  } else if (route.type === 'emergencies' || route.type === 'emergency') {
    updatePageMeta(
      'Public Emergencies, Helplines & Disaster Relief — OakShow',
      'Official helplines, relief funds, and emergency response portals.'
    );
  } else if (route.type === 'music') {
    updatePageMeta(
      'Soundtracks, Scores & Audio Launches — OakShow',
      'Explore official movie soundtracks, audio jukeboxes, and background scores.'
    );
  } else if (route.type === 'trailers') {
    updatePageMeta(
      'Trailers, Teasers & Video Vault — OakShow',
      'High-definition official teasers, promos, and first look trailers.'
    );
  } else if (route.type === 'events') {
    updatePageMeta('Film Festivals, Award Galas & Cinema Events — OakShow', 'Coverage of film awards, galas, and industry festivals.');
  }

  return (
    <div className="app-root">
      <Navbar activeTab={currentNavTab} {...sharedNavbarProps} />

      <main className="main-content">
        {/* DISCOVER (HOME) */}
        {route.type === 'discover' && (
          !homeBootstrap ? (
            <PageLoader />
          ) : (
            <div className="tab-view animate-fade-in">
              <HeroSpotlight
                movies={homeBootstrap.heroMovies}
                onSelectMovie={(m) => handleNavigateWithSave(m.filename ? m.filename.replace(/\.html$/, '') : `movie/${m.id}`)}
                onPlayTrailer={setActiveVideo}
              />

              <div className="container">
                <div className="home-quick-hubs glass-panel">
                  <button className="hub-chip" onClick={() => navigate('indian')}>
                    <Globe size={18} className="text-gold" />
                    <span>Indian Cinema</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('hollywood')}>
                    <Clapperboard size={18} className="text-red" />
                    <span>Hollywood</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('international')}>
                    <Sparkles size={18} className="text-cyan" />
                    <span>International</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('ott')}>
                    <MonitorPlay size={18} className="text-cyan" />
                    <span>OTT Releases</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('series-hub')}>
                    <Tv size={18} className="text-red" />
                    <span>Web Series</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('releases')}>
                    <Calendar size={18} className="text-cyan" />
                    <span>Movies Released</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('upcoming')}>
                    <Clock size={18} className="text-gold" />
                    <span>Upcoming Movies</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('reviews')}>
                    <Star size={18} className="text-gold" />
                    <span>Critic Reviews</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('sports-hub')}>
                    <Trophy size={18} className="text-gold" />
                    <span>Sports</span>
                  </button>
                  <button className="hub-chip" onClick={() => navigate('games-books')}>
                    <Gamepad2 size={18} className="text-cyan" />
                    <span>Games & Books</span>
                  </button>
                  <button className="hub-chip emergency-hub-chip" onClick={() => navigate('emergencies')}>
                    <ShieldAlert size={18} className="text-red" />
                    <span>🚨 Emergencies & Relief</span>
                  </button>
                </div>

                {/* Latest & High-Rated Blockbusters */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <TrendingUp size={22} className="text-red" />
                      <h2>Latest & Highest Rated Blockbusters</h2>
                    </div>
                    <span className="section-badge">{homeBootstrap.totalMovies}+ Available Titles</span>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.latestBlockbusters.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* Upcoming Releases Section */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <Clock size={22} className="text-gold" />
                      <h2>Upcoming Releases & Premieres</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('upcoming')}>
                      <span>View All Upcoming ({homeBootstrap.upcomingTotal})</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.upcomingTop12.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(m.filename ? m.filename.replace(/\.html$/, '') : `movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* Movies on OTT & Online Streaming */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <MonitorPlay size={22} className="text-cyan" />
                      <h2>Movies Streaming on OTT Platforms</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('ott')}>
                      <span>View All OTT Releases ({homeBootstrap.ottTotal})</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.ottTop12.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* Indian Cinema Showcase */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <Globe size={22} className="text-gold" />
                      <h2>Indian Cinema Blockbusters</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('indian')}>
                      <span>View All Indian Cinema</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.indianTop12.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* Hollywood Studio Hits */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <Clapperboard size={22} className="text-red" />
                      <h2>Hollywood Studio Blockbusters</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('hollywood')}>
                      <span>View All Hollywood</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.hollywoodTop12.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* International & Anime Showcase */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <Sparkles size={22} className="text-cyan" />
                      <h2>International Cinema, Anime & World Movies</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('international')}>
                      <span>View All International</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.internationalTop12.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>

                {/* Web Series & Television Showcase */}
                <section className="feed-section">
                  <div className="section-header">
                    <div className="section-title-group">
                      <Tv size={22} className="text-cyan" />
                      <h2>Binge-Worthy Web Series & Television</h2>
                    </div>
                    <button className="view-all-link" onClick={() => navigate('series-hub')}>
                      <span>Explore Series Hub</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="grid-movies">
                    {homeBootstrap.seriesTop12.map((show) => (
                      <MovieCard
                        key={show.id}
                        movie={show}
                        onSelect={(s) => handleNavigateWithSave(`series/${s.id}`)}
                        onPlayTrailer={setActiveVideo}
                        isBookmarked={bookmarks.some((b) => b.id === show.id)}
                        onToggleBookmark={toggleBookmark}
                      />
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )
        )}

        {/* INDIAN / HOLLYWOOD / INTERNATIONAL / OTT CATALOG */}
        {(route.type === 'indian' || route.type === 'hollywood' || route.type === 'international' || route.type === 'ott') && (
          !moviesLite.length ? (
            <PageLoader />
          ) : (
            <div className="tab-view animate-fade-in container">
              <div className="catalog-header-banner glass-panel">
                <div
                  className={`badge ${
                    route.type === 'hollywood'
                      ? 'badge-red'
                      : route.type === 'international'
                      ? 'badge-cyan'
                      : route.type === 'ott'
                      ? 'badge-cyan'
                      : 'badge-gold'
                  }`}
                >
                  {route.type === 'indian'
                    ? 'INDIAN CINEMA ARCHIVE'
                    : route.type === 'hollywood'
                    ? 'HOLLYWOOD PORTAL'
                    : route.type === 'ott'
                    ? 'OTT & ONLINE STREAMING'
                    : 'INTERNATIONAL CINEMA PORTAL'}
                </div>
                <h2 className="catalog-main-title">
                  {route.type === 'indian'
                    ? 'Bollywood, Tollywood, Kollywood & Mollywood'
                    : route.type === 'hollywood'
                    ? 'Hollywood Studio Blockbusters & Classics'
                    : route.type === 'ott'
                    ? 'Movies Streaming on OTT Platforms'
                    : 'World Cinema, Japanese Anime, K-Dramas & European Cinema'}
                </h2>
                <p className="catalog-subtitle">
                  {route.type === 'ott'
                    ? `Browse verified streaming providers, ratings, and direct watch links for ${filteredMovies.length} movies available on OTT.`
                    : `Showing verified ratings, reviews, streaming providers and ticket bookings for ${filteredMovies.length} titles.`}
                </p>
              </div>

              <div className="catalog-filters-bar glass-panel">
                {route.type === 'ott' && allPlatforms.length > 1 && (
                  <div className="filter-item">
                    <label>Streaming Platform</label>
                    <select value={selectedPlatform} onChange={(e) => setSelectedPlatform(e.target.value)}>
                      {allPlatforms.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="filter-item">
                  <label>Genre</label>
                  <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
                    {allGenres.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-item">
                  <label>Language</label>
                  <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)}>
                    {allLanguages.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-item">
                  <label>Release Year</label>
                  <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                    {allYears.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="filter-item">
                  <label>Sort By</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="latest-high">Latest & Highest Rated (Default)</option>
                    <option value="newest">Newest to Oldest (Release Year)</option>
                    <option value="oldest">Oldest to Newest (Earliest Releases)</option>
                    <option value="rating-high">Highest Rated to Lowest</option>
                    <option value="rating-low">Lowest Rated to Highest</option>
                    <option value="title-asc">Title (A to Z)</option>
                    <option value="title-desc">Title (Z to A)</option>
                  </select>
                </div>
              </div>

              <div className="grid-movies">
                {filteredMovies.slice(0, visibleCount).map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onSelect={(m) => handleNavigateWithSave(`movie/${m.id}`)}
                    onPlayTrailer={setActiveVideo}
                    isBookmarked={bookmarks.some((b) => b.id === movie.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>

              {visibleCount < filteredMovies.length && (
                <div className="load-more-wrap">
                  <button
                    className="btn btn-secondary load-more-btn"
                    onClick={() => setVisibleCount((prev) => prev + 24)}
                  >
                    <span>Load More Movies ({filteredMovies.length - visibleCount} remaining)</span>
                    <ChevronDown size={16} />
                  </button>
                </div>
              )}
            </div>
          )
        )}

        {/* SERIES HUB */}
        {(route.type === 'series-hub' || (route.type === 'series' && !route.id)) && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!seriesLite.length ? (
                <PageLoader />
              ) : (
                <SeriesHub
                  series={seriesLite}
                  onSelectSeries={(s) => handleNavigateWithSave(s.filename ? s.filename.replace(/\.html$/, '') : `series/${s.id}`)}
                  onNavigate={handleNavigateWithSave}
                  onPlayTrailer={setActiveVideo}
                  bookmarkedIds={bookmarks.map((b) => b.id)}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmark}
                />
              )}
            </Suspense>
          </div>
        )}

        {/* RELEASE CALENDARS */}
        {route.type === 'releases' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!releasesData.length ? (
                <PageLoader />
              ) : (
                <ReleaseCalendarView
                  releases={releasesData}
                  movies={moviesLite}
                  onSelectMovie={(m) => handleNavigateWithSave(m.filename ? m.filename.replace(/\.html$/, '') : `movie/${m.id || m.title}`)}
                  onPlayTrailer={setActiveVideo}
                  onNavigate={handleNavigateWithSave}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmark}
                />
              )}
            </Suspense>
          </div>
        )}

        {/* UPCOMING MOVIES VIEW */}
        {route.type === 'upcoming' && (
          <Suspense fallback={<PageLoader />}>
            {!moviesLite.length ? (
              <PageLoader />
            ) : (
              <UpcomingMoviesView
                movies={moviesLite}
                onSelectMovie={(slug) => handleNavigateWithSave(slug)}
                onPlayTrailer={setActiveVideo}
                onNavigate={handleNavigateWithSave}
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            )}
          </Suspense>
        )}

        {/* CRITIC REVIEWS */}
        {route.type === 'reviews' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!reviewsData.length ? (
                <PageLoader />
              ) : (
                <CriticReviewsHub reviews={reviewsData} onNavigate={navigate} />
              )}
            </Suspense>
          </div>
        )}

        {/* REMARKS GUIDE PAGE */}
        {route.type === 'remarks' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              <RemarksGuidePage onNavigate={navigate} />
            </Suspense>
          </div>
        )}

        {/* SPORTS HUB */}
        {(route.type === 'sports-hub' || route.type === 'sports') && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!sportsData.length ? (
                <PageLoader />
              ) : (
                <SportsHub sports={sportsData} onNavigate={navigate} />
              )}
            </Suspense>
          </div>
        )}

        {/* GAMES & BOOKS */}
        {(route.type === 'games-books' ||
          route.type === 'game' ||
          route.type === 'book' ||
          route.type === 'games' ||
          route.type === 'books') && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!gamesData.length && !booksData.length ? (
                <PageLoader />
              ) : (
                <GamesAndBooksHub
                  games={gamesData}
                  books={booksData}
                  onNavigate={navigate}
                  initialTab={route.subTab || (route.type === 'book' || route.type === 'books' ? 'books' : 'games')}
                />
              )}
            </Suspense>
          </div>
        )}

        {/* MUSIC HUB */}
        {route.type === 'music' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!musicData.length ? (
                <PageLoader />
              ) : (
                <MusicHub musicData={musicData} onPlayTrack={(ytId) => setActiveVideo(ytId)} />
              )}
            </Suspense>
          </div>
        )}

        {/* TRAILERS & VIDEO VAULT */}
        {route.type === 'trailers' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!trailersData.length ? (
                <PageLoader />
              ) : (
                <TrailersHub
                  trailersData={trailersData}
                  onPlayVideo={(ytId) => setActiveVideo(ytId)}
                  onSelectMovie={(mId) => navigate(`movie/${mId}`)}
                />
              )}
            </Suspense>
          </div>
        )}

        {/* EVENTS & GALAS HUB */}
        {route.type === 'events' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!eventsData.length ? (
                <PageLoader />
              ) : (
                <EventsHub eventsData={eventsData} onPlayTrailer={(ytId) => setActiveVideo(ytId)} />
              )}
            </Suspense>
          </div>
        )}

        {/* NEWS HUB */}
        {route.type === 'news' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!newsData.length ? <PageLoader /> : <NewsHub news={newsData} onNavigate={navigate} />}
            </Suspense>
          </div>
        )}

        {/* BLOG HUB */}
        {route.type === 'blog' && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!blogsData.length ? (
                <PageLoader />
              ) : (
                <BlogHub blogsData={blogsData} onNavigate={navigate} initialBlogId={route.id} />
              )}
            </Suspense>
          </div>
        )}

        {/* GALLERIES & STILLS HUB */}
        {(route.type === 'galleries' || route.type === 'gallery') && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              {!galleriesData.length ? (
                <PageLoader />
              ) : (
                <GalleriesHub
                  galleriesData={galleriesData}
                  initialGalleryId={route.id}
                  onNavigate={navigate}
                  onSelectMovie={(slug) => navigate(`movie/${slug}`)}
                />
              )}
            </Suspense>
          </div>
        )}

        {/* PUBLIC EMERGENCIES & DISASTER RELIEF HUB */}
        {(route.type === 'emergencies' || route.type === 'emergency') && (
          <div className="tab-view animate-fade-in container">
            <Suspense fallback={<PageLoader />}>
              <EmergencyHub
                onNavigate={navigate}
                onSelectEmergency={(e) => navigate(`emergency/${e.id || e.slug}`)}
              />
            </Suspense>
          </div>
        )}
      </main>

      <Footer onSelectCategory={navigate} />
      {renderGlobalModals()}
    </div>
  );
}
