import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronDown,
  Frown,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Ticket,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Dummy Data ────────────────────────────────────────────────────
const EVENTS_DATA = [
  {
    id: 1,
    slug: 'coke-studio-live-karachi',
    title: 'Coke Studio Live Karachi',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&q=80',
    date: '12 Jun 2026',
    time: '7:00 PM',
    venue: 'National Stadium',
    city: 'Karachi',
    category: 'Concerts',
    priceFrom: 2500,
    featured: true,
  },
  {
    id: 2,
    slug: 'lahore-food-festival',
    title: 'Lahore Food Festival 2026',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    date: '15 Jun 2026',
    time: '4:00 PM',
    venue: 'Gulberg Arena',
    city: 'Lahore',
    category: 'Concerts',
    priceFrom: 800,
    featured: false,
  },
  {
    id: 3,
    slug: 'stand-up-comedy-night',
    title: 'Stand-Up Comedy Night',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&q=80',
    date: '18 Jun 2026',
    time: '9:00 PM',
    venue: 'The Comedy Club',
    city: 'Karachi',
    category: 'Comedy',
    priceFrom: 1500,
    featured: true,
  },
  {
    id: 4,
    slug: 'islamabad-tech-summit',
    title: 'Islamabad Tech Summit',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    date: '22 Jun 2026',
    time: '10:00 AM',
    venue: 'Convention Center',
    city: 'Islamabad',
    category: 'Workshops',
    priceFrom: 3000,
    featured: false,
  },
  {
    id: 5,
    slug: 'sufi-night-abida',
    title: 'Sufi Night with Abida Parveen',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80',
    date: '25 Jun 2026',
    time: '8:30 PM',
    venue: 'Expo Center',
    city: 'Lahore',
    category: 'Concerts',
    priceFrom: 3500,
    featured: true,
  },
  {
    id: 6,
    slug: 'psl-final-2026',
    title: 'PSL Final 2026',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
    date: '28 Jun 2026',
    time: '7:00 PM',
    venue: 'Gaddafi Stadium',
    city: 'Lahore',
    category: 'Sports',
    priceFrom: 1500,
    featured: true,
  },
  {
    id: 7,
    slug: 'romeo-juliet-theater',
    title: 'Theater: Romeo & Juliet',
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80',
    date: '02 Jul 2026',
    time: '6:00 PM',
    venue: 'Arts Council',
    city: 'Karachi',
    category: 'Theatre',
    priceFrom: 1200,
    featured: false,
  },
  {
    id: 8,
    slug: 'art-exhibition-pakistan',
    title: 'Art Exhibition: Colors of Pakistan',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80',
    date: '05 Jul 2026',
    time: '11:00 AM',
    venue: 'VM Art Gallery',
    city: 'Karachi',
    category: 'Arts',
    priceFrom: 500,
    featured: false,
  },
  {
    id: 9,
    slug: 'digital-marketing-masterclass',
    title: 'Digital Marketing Masterclass',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    date: '08 Jul 2026',
    time: '2:00 PM',
    venue: 'NIC Karachi',
    city: 'Karachi',
    category: 'Workshops',
    priceFrom: 5000,
    featured: true,
  },
  {
    id: 10,
    slug: 'pottery-clay-workshop',
    title: 'Pottery & Clay Art Workshop',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
    date: '12 Jul 2026',
    time: '11:00 AM',
    venue: 'TDF MagnifiScience',
    city: 'Karachi',
    category: 'Workshops',
    priceFrom: 2500,
    featured: false,
  },
  {
    id: 11,
    slug: 'photography-essentials',
    title: 'Photography Essentials Course',
    image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&q=80',
    date: '15 Jul 2026',
    time: '10:00 AM',
    venue: 'LUMS Campus',
    city: 'Lahore',
    category: 'Workshops',
    priceFrom: 4000,
    featured: true,
  },
  {
    id: 12,
    slug: 'calligraphy-arabic',
    title: 'Calligraphy & Arabic Script',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80',
    date: '18 Jul 2026',
    time: '3:00 PM',
    venue: 'Lok Virsa Museum',
    city: 'Islamabad',
    category: 'Arts',
    priceFrom: 2000,
    featured: false,
  },
];

const CITIES = ['Select City', 'Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'];
const CATEGORIES = [
  'All Categories',
  'Concerts',
  'Workshops',
  'Comedy',
  'Sports',
  'Theatre',
  'Arts',
];
const ITEMS_PER_PAGE = 8;

// ─── Helper: Parse URL Params ──────────────────────────────────────
const parseSearchParams = () => {
  const params = new URLSearchParams(window.location.search);
  return {
    city: params.get('city') || '',
    category: params.get('category') || '',
    date: params.get('date') || '',
    priceMin: params.get('priceMin') || '',
    priceMax: params.get('priceMax') || '',
    search: params.get('search') || '',
  };
};

// ─── Skeleton Card ─────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-[#1a0e05]/40 border border-[#8B5E3C]/10 rounded-2xl overflow-hidden animate-pulse">
    <div className="aspect-[16/9] bg-[#1a0e05]" />
    <div className="p-5 space-y-3">
      <div className="h-4 w-24 bg-[#1a0e05] rounded" />
      <div className="h-6 w-full bg-[#1a0e05] rounded" />
      <div className="h-4 w-3/4 bg-[#1a0e05] rounded" />
      <div className="h-8 w-full bg-[#1a0e05] rounded-xl mt-2" />
    </div>
  </div>
);

// ─── Event Card ────────────────────────────────────────────────────
const EventCard = ({ event, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{
      duration: 0.5,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    }}
  >
    <Link to={`/event/${event.slug}`} className="group block">
      <div className="bg-[#1a0e05]/60 border border-[#8B5E3C]/20 rounded-2xl overflow-hidden hover:border-[#8B5E3C]/50 hover:shadow-[0_0_40px_rgba(139,94,60,0.2)] transition-all duration-500 cursor-pointer h-full flex flex-col">
        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e05]/60 via-transparent to-transparent" />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#8B5E3C]/90 backdrop-blur-sm text-white text-xs font-semibold">
            {event.category}
          </span>
          {event.featured && (
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#D4A574]/90 backdrop-blur-sm text-[#0a0503] text-xs font-bold">
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center gap-2 text-[#8B5E3C] text-sm font-bold mb-2">
            <Calendar className="w-4 h-4" />
            {event.date}
          </div>
          <h3 className="text-white text-xl font-bold line-clamp-2 group-hover:text-[#C4A882] transition-colors duration-300 mb-2">
            {event.title}
          </h3>
          <div className="flex items-center gap-2 text-[#C4A882]/80 text-sm mb-3">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </div>
          <div className="mt-auto pt-3 border-t border-[#8B5E3C]/10">
            <div className="flex items-center justify-between">
              <span className="text-[#D4A574] font-bold text-lg">
                From Rs {event.priceFrom.toLocaleString()}
              </span>
            </div>
            <button className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white text-sm font-bold transition-all duration-300 shadow-[0_4px_20px_rgba(139,94,60,0.3)] hover:shadow-[0_8px_30px_rgba(139,94,60,0.5)] flex items-center justify-center gap-2">
              <Ticket className="w-4 h-4" />
              Get Tickets
            </button>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

// ─── Filter Chip ────────────────────────────────────────────────────
const FilterChip = ({ label, onRemove }) => (
  <motion.span
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#C4A882] text-sm"
  >
    {label}
    <button onClick={onRemove} className="hover:text-white transition-colors">
      <X className="w-3.5 h-3.5" />
    </button>
  </motion.span>
);

// ─── Pagination ────────────────────────────────────────────────────
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-10 h-10 rounded-full border border-[#8B5E3C]/30 flex items-center justify-center text-[#C4A882] hover:bg-[#8B5E3C]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>
      {getPages().map((page, i) =>
        page === '...' ? (
          <span key={`dots-${i}`} className="text-[#C4A882]/50 px-2">
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-10 h-10 rounded-full text-sm font-bold transition-all ${
              currentPage === page
                ? 'bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white shadow-[0_4px_20px_rgba(139,94,60,0.4)]'
                : 'border border-[#8B5E3C]/30 text-[#C4A882] hover:bg-[#8B5E3C]/20'
            }`}
          >
            {page}
          </button>
        )
      )}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-10 h-10 rounded-full border border-[#8B5E3C]/30 flex items-center justify-center text-[#C4A882] hover:bg-[#8B5E3C]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────────────
export default function EventsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [filters, setFilters] = useState(parseSearchParams);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  // Update URL when filters change (Vite-compatible)
  const updateURL = useCallback(
    (newFilters) => {
      const params = new URLSearchParams();
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      const newUrl = `/events?${params.toString()}`;
      window.history.replaceState({}, '', newUrl);
      // Update location state for React Router compatibility
      navigate(newUrl, { replace: true, state: location.state });
    },
    [navigate, location.state]
  );

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters);
  };

  const clearFilter = (key) => {
    const newFilters = { ...filters, [key]: '' };
    setFilters(newFilters);
    setCurrentPage(1);
    updateURL(newFilters);
  };

  const resetAll = () => {
    const empty = {
      city: '',
      category: '',
      date: '',
      priceMin: '',
      priceMax: '',
      search: '',
    };
    setFilters(empty);
    setCurrentPage(1);
    window.history.replaceState({}, '', '/events');
    navigate('/events', { replace: true });
  };

  // Simulate loading on filter change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [filters]);

  // Listen for browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setFilters(parseSearchParams());
      setCurrentPage(1);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Filtered events
  const filteredEvents = useMemo(() => {
    return EVENTS_DATA.filter((event) => {
      if (filters.city && event.city !== filters.city) return false;
      if (filters.category && event.category !== filters.category) return false;
      if (filters.search && !event.title.toLowerCase().includes(filters.search.toLowerCase()))
        return false;
      if (filters.priceMin && event.priceFrom < parseInt(filters.priceMin)) return false;
      if (filters.priceMax && event.priceFrom > parseInt(filters.priceMax)) return false;
      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const paginatedEvents = filteredEvents.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Active filter chips
  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.city) chips.push({ key: 'city', label: filters.city });
    if (filters.category) chips.push({ key: 'category', label: filters.category });
    if (filters.date) chips.push({ key: 'date', label: filters.date });
    if (filters.priceMin) chips.push({ key: 'priceMin', label: `Min Rs ${filters.priceMin}` });
    if (filters.priceMax) chips.push({ key: 'priceMax', label: `Max Rs ${filters.priceMax}` });
    if (filters.search) chips.push({ key: 'search', label: `🔍 ${filters.search}` });
    return chips;
  }, [filters]);

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      {/* Particle Overlay - import from your components */}
      <ParticleOverlay />
      <Navbar />

      {/* ─── Hero Section ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0503]/80 via-[#0a0503]/60 to-[#0a0503] z-10" />
          <img
            src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&q=80"
            alt="Events background"
            className="w-full h-full object-cover opacity-40 blur-sm scale-105"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#C4A882]/60 mb-4">
            <Link to="/" className="hover:text-[#C4A882] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#C4A882]">Events</span>
          </nav>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-3">
            <span className="bg-gradient-to-r from-[#8B5E3C] via-[#C4A882] to-[#D4A574] bg-clip-text text-transparent">
              Upcoming Events
            </span>
          </h1>
          <p className="text-[#C4A882] text-base md:text-lg max-w-xl">
            Discover concerts, workshops, comedy shows in your city
          </p>
        </div>
      </section>

      {/* ─── Filters Bar ──────────────────────────────────────────── */}
      <div className="sticky top-20 z-40 mb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#1a0e05]/70 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-4">
            {/* Desktop Filters */}
            <div className="hidden lg:flex items-center gap-3 flex-wrap">
              {/* City */}
              <div className="relative">
                <select
                  value={filters.city}
                  onChange={(e) =>
                    handleFilterChange(
                      'city',
                      e.target.value === 'Select City' ? '' : e.target.value
                    )
                  }
                  className="appearance-none bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors min-w-[140px]"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c === 'Select City' ? '' : c} className="bg-[#1a0e05]">
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Category */}
              <div className="relative">
                <select
                  value={filters.category}
                  onChange={(e) =>
                    handleFilterChange(
                      'category',
                      e.target.value === 'All Categories' ? '' : e.target.value
                    )
                  }
                  className="appearance-none bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors min-w-[160px]"
                >
                  {CATEGORIES.map((c) => (
                    <option
                      key={c}
                      value={c === 'All Categories' ? '' : c}
                      className="bg-[#1a0e05]"
                    >
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Date */}
              <div className="relative">
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) => handleFilterChange('date', e.target.value)}
                  className="bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-4 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors [color-scheme:dark] min-w-[150px]"
                />
              </div>

              {/* Price Range */}
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min Rs"
                  value={filters.priceMin}
                  onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                  className="bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 w-28"
                />
                <span className="text-[#C4A882]/40">-</span>
                <input
                  type="number"
                  placeholder="Max Rs"
                  value={filters.priceMax}
                  onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  className="bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 w-28"
                />
              </div>

              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C]" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl pl-10 pr-4 py-2.5 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                />
              </div>

              {/* Reset */}
              {activeChips.length > 0 && (
                <button
                  onClick={resetAll}
                  className="px-4 py-2.5 rounded-xl border border-[#8B5E3C]/30 text-[#C4A882] text-sm hover:bg-[#8B5E3C]/20 transition-all flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden flex items-center justify-between">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/30 text-[#C4A882] text-sm font-medium"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
                {activeChips.length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#8B5E3C] text-white text-xs flex items-center justify-center">
                    {activeChips.length}
                  </span>
                )}
              </button>
              <span className="text-[#C4A882]/60 text-sm">{filteredEvents.length} events</span>
            </div>
          </div>

          {/* Active Filter Chips */}
          <AnimatePresence>
            {activeChips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-wrap gap-2 mt-3"
              >
                {activeChips.map((chip) => (
                  <FilterChip
                    key={chip.key}
                    label={chip.label}
                    onRemove={() => clearFilter(chip.key)}
                  />
                ))}
                <button
                  onClick={resetAll}
                  className="text-[#C4A882]/60 text-sm hover:text-[#C4A882] transition-colors underline"
                >
                  Clear all
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ─── Mobile Filter Drawer ─────────────────────────────────── */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#0a0503]/90 backdrop-blur-xl"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 bg-[#1a0e05] border-t border-[#8B5E3C]/30 rounded-t-3xl p-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-bold text-lg">Filters</h3>
                <button onClick={() => setMobileFiltersOpen(false)} className="p-2 text-[#C4A882]">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">City</label>
                  <select
                    value={filters.city}
                    onChange={(e) =>
                      handleFilterChange(
                        'city',
                        e.target.value === 'Select City' ? '' : e.target.value
                      )
                    }
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c === 'Select City' ? '' : c} className="bg-[#1a0e05]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">Category</label>
                  <select
                    value={filters.category}
                    onChange={(e) =>
                      handleFilterChange(
                        'category',
                        e.target.value === 'All Categories' ? '' : e.target.value
                      )
                    }
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option
                        key={c}
                        value={c === 'All Categories' ? '' : c}
                        className="bg-[#1a0e05]"
                      >
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">Date</label>
                  <input
                    type="date"
                    value={filters.date}
                    onChange={(e) => handleFilterChange('date', e.target.value)}
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">
                    Price Range
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceMin}
                      onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                      className="flex-1 bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] placeholder:text-[#C4A882]/40"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceMax}
                      onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                      className="flex-1 bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] placeholder:text-[#C4A882]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C]" />
                    <input
                      type="text"
                      placeholder="Search events..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl pl-10 pr-4 py-3 text-[#C4A882] placeholder:text-[#C4A882]/40"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    resetAll();
                    setMobileFiltersOpen(false);
                  }}
                  className="flex-1 py-3 rounded-xl border border-[#8B5E3C]/30 text-[#C4A882] font-medium"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold"
                >
                  Show {filteredEvents.length} Events
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Events Grid ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            All Events{' '}
            <span className="text-[#C4A882]/60 text-base font-normal">
              ({filteredEvents.length} found)
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : paginatedEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedEvents.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <Frown className="w-16 h-16 text-[#8B5E3C]/40 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No events found</h3>
            <p className="text-[#C4A882]/60 mb-6 max-w-md">
              Try changing your filters or search criteria to find what you&apos;re looking for.
            </p>
            <button
              onClick={resetAll}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_8px_30px_rgba(139,94,60,0.5)] transition-all"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </section>

      {/* ─── CTA Section ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl p-8 sm:p-12 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Can&apos;t find your event?
          </h3>
          <p className="text-[#C4A882]/70 mb-6 max-w-lg mx-auto">
            List your event with us and reach thousands of attendees across Pakistan.
          </p>
          <Link
            to="/list-event"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_10px_40px_rgba(139,94,60,0.5)] hover:scale-105 transition-all duration-300"
          >
            List Your Event
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
