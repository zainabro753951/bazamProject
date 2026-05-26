import { useQueryParams } from '@/hooks/useQueryParams';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Armchair,
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  ChevronDown,
  Frown,
  MapPin,
  MapPinned,
  RotateCcw,
  Search,
  Shield,
  SlidersHorizontal,
  Users,
  Volume2,
  Wifi,
  Wind,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Dummy Data ────────────────────────────────────────────────────
const VENUES_DATA = [
  {
    id: 1,
    slug: 'alhamra-cultural-complex',
    name: 'Alhamra Cultural Complex',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80',
    city: 'Lahore',
    address: 'Mall Road, Near GPO, Lahore, Punjab',
    type: 'Auditorium',
    capacity: 1200,
    features: ['Parking', 'AC', 'Sound System', 'Security'],
    upcomingEvents: 8,
    description: 'Premier cultural venue hosting theater, music, and art exhibitions since 1984.',
  },
  {
    id: 2,
    slug: 'dha-suffa-university',
    name: 'DHA Suffa University Auditorium',
    image: 'https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=800&q=80',
    city: 'Karachi',
    address: 'Phase VIII, DHA, Karachi, Sindh',
    type: 'Auditorium',
    capacity: 800,
    features: ['Parking', 'AC', 'Sound System', 'WiFi'],
    upcomingEvents: 5,
    description: 'Modern university auditorium with state-of-the-art AV facilities.',
  },
  {
    id: 3,
    slug: 'expo-centre-karachi',
    name: 'Expo Centre Karachi',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    city: 'Karachi',
    address: 'Main University Road, Gulshan-e-Iqbal, Karachi',
    type: 'Open Ground',
    capacity: 15000,
    features: ['Parking', 'Sound System', 'Security', 'Catering'],
    upcomingEvents: 18,
    description: 'Largest exhibition and convention center in Pakistan.',
  },
  {
    id: 4,
    slug: 'pnca-islamabad',
    name: 'PNCA Islamabad',
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=800&q=80',
    city: 'Islamabad',
    address: 'F-5/1, Shakarparian, Islamabad',
    type: 'Theater',
    capacity: 600,
    features: ['Parking', 'AC', 'Sound System', 'Seating'],
    upcomingEvents: 12,
    description: 'Pakistan National Council of the Arts — hub for cultural performances.',
  },
  {
    id: 5,
    slug: 'gaddafi-stadium',
    name: 'Gaddafi Stadium',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&q=80',
    city: 'Lahore',
    address: 'Ferozepur Road, Gulberg, Lahore',
    type: 'Stadium',
    capacity: 27000,
    features: ['Parking', 'Sound System', 'Security', 'Catering'],
    upcomingEvents: 6,
    description: 'Iconic cricket stadium also hosting concerts and large-scale events.',
  },
  {
    id: 6,
    slug: 'nic-karachi',
    name: 'NIC Karachi',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    city: 'Karachi',
    address: 'NIPA Chowrangi, Gulshan-e-Iqbal, Karachi',
    type: 'Conference Hall',
    capacity: 300,
    features: ['Parking', 'AC', 'WiFi', 'Projector'],
    upcomingEvents: 22,
    description: 'National Incubation Center — modern co-working and event space.',
  },
  {
    id: 7,
    slug: 'royal-palm-golf',
    name: 'Royal Palm Golf & Country Club',
    image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80',
    city: 'Lahore',
    address: 'Canal Bank Road, Gulberg, Lahore',
    type: 'Banquet Hall',
    capacity: 2000,
    features: ['Parking', 'AC', 'Catering', 'Security'],
    upcomingEvents: 9,
    description: 'Luxurious banquet halls and open lawns for premium events.',
  },
  {
    id: 8,
    slug: 'islamabad-convention-center',
    name: 'Islamabad Convention Centre',
    image: 'https://images.unsplash.com/photo-1587825140708-dfafb8c4f6e5?w=800&q=80',
    city: 'Islamabad',
    address: 'G-5/2, Constitution Avenue, Islamabad',
    type: 'Conference Hall',
    capacity: 5000,
    features: ['Parking', 'AC', 'Sound System', 'WiFi'],
    upcomingEvents: 14,
    description: 'State-of-the-art convention center for national and international events.',
  },
  {
    id: 9,
    slug: 'mohatta-palace',
    name: 'Mohatta Palace Museum',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    city: 'Karachi',
    address: 'Clifton, Block 5, Karachi',
    type: 'Open Ground',
    capacity: 400,
    features: ['Parking', 'AC', 'Security', 'Seating'],
    upcomingEvents: 4,
    description: 'Historic palace turned museum — stunning venue for intimate cultural events.',
  },
];

const CITIES = [
  'All Cities',
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Hyderabad',
];
const TYPES = [
  'All Types',
  'Auditorium',
  'Stadium',
  'Banquet Hall',
  'Open Ground',
  'Theater',
  'Conference Hall',
];
const CAPACITIES = [
  { label: 'Select Capacity', value: '' },
  { label: '0 - 500', value: '0-500' },
  { label: '500 - 1,000', value: '500-1000' },
  { label: '1,000 - 5,000', value: '1000-5000' },
  { label: '5,000+', value: '5000+' },
];

const FEATURE_ICONS = {
  Parking: Car,
  AC: Wind,
  'Sound System': Volume2,
  Security: Shield,
  WiFi: Wifi,
  Seating: Armchair,
  Catering: CalendarDays,
  Projector: Building2,
};

// ─── Skeleton Card ─────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-[#1a0e05]/40 border border-[#8B5E3C]/10 rounded-2xl overflow-hidden animate-pulse">
    <div className="h-56 bg-[#1a0e05]" />
    <div className="p-6 space-y-3">
      <div className="h-3 w-20 bg-[#1a0e05] rounded" />
      <div className="h-8 w-3/4 bg-[#1a0e05] rounded" />
      <div className="h-4 w-full bg-[#1a0e05] rounded" />
      <div className="h-4 w-2/3 bg-[#1a0e05] rounded" />
      <div className="flex gap-2 mt-3">
        <div className="h-8 w-8 rounded-full bg-[#1a0e05]" />
        <div className="h-8 w-8 rounded-full bg-[#1a0e05]" />
        <div className="h-8 w-8 rounded-full bg-[#1a0e05]" />
      </div>
    </div>
  </div>
);

// ─── Venue Card ────────────────────────────────────────────────────
const VenueCard = ({ venue, index }) => {
  const formatCapacity = (cap) => {
    if (cap >= 1000) return `${(cap / 1000).toFixed(cap % 1000 === 0 ? 0 : 1)}K`;
    return cap.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* ✅ Changed href to to */}
      <Link to={`/events?venue=${venue.slug}`} className="group block h-full">
        <div className="bg-[#1a0e05]/60 border border-[#8B5E3C]/20 rounded-2xl overflow-hidden hover:border-[#8B5E3C]/50 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(139,94,60,0.3)] transition-all duration-500 h-full flex flex-col">
          {/* Image */}
          <div className="relative h-48 sm:h-56 overflow-hidden">
            <img
              src={venue.image}
              alt={venue.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
            {/* ✅ Changed bg-linear-to-t to bg-gradient-to-t */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0503] via-[#0a0503]/30 to-transparent" />
            {/* City Badge */}
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0a0503]/80 backdrop-blur-sm text-[#C4A882] text-xs font-medium flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              {venue.city}
            </span>
            {/* Capacity Badge */}
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#8B5E3C]/90 backdrop-blur-sm text-white text-xs font-semibold flex items-center gap-1.5">
              <Users className="w-3 h-3" />
              {formatCapacity(venue.capacity)} Capacity
            </span>
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 flex flex-col flex-1">
            <span className="text-[#8B5E3C] text-xs font-bold uppercase tracking-wider mb-1">
              {venue.type}
            </span>
            <h3 className="text-white text-xl sm:text-2xl font-black mb-2 group-hover:text-[#C4A882] transition-colors duration-300 line-clamp-1">
              {venue.name}
            </h3>
            <div className="flex items-start gap-2 text-[#C4A882]/80 text-sm mb-4">
              <MapPinned className="w-4 h-4 shrink-0 mt-0.5 text-[#8B5E3C]" />
              <span className="line-clamp-2">{venue.address}</span>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-4">
              {venue.features.slice(0, 4).map((feature) => {
                const Icon = FEATURE_ICONS[feature] || Building2;
                return (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 text-[#C4A882] text-xs"
                  >
                    <Icon className="w-3 h-3" />
                    {feature}
                  </span>
                );
              })}
              {venue.features.length > 4 && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#8B5E3C]/10 border border-[#8B5E3C]/20 text-[#C4A882] text-xs">
                  +{venue.features.length - 4}
                </span>
              )}
            </div>

            <div className="mt-auto pt-4 border-t border-[#8B5E3C]/10 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[#D4A574] text-sm font-semibold">
                <CalendarDays className="w-4 h-4" />
                {venue.upcomingEvents} Upcoming Events
              </div>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#8B5E3C]/40 text-[#C4A882] text-xs font-medium group-hover:bg-[#8B5E3C]/20 transition-all">
                View Events
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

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

// ─── Main Component ────────────────────────────────────────────────
export default function VenuesPageClient() {
  const navigate = useNavigate();
  const location = useLocation();
  const query = useQueryParams();

  const [filters, setFilters] = useState({
    city: query.get('city') || '',
    type: query.get('type') || '',
    capacity: query.get('capacity') || '',
    search: query.get('search') || '',
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Updated URL sync for Vite + React Router
  const updateURL = useCallback(
    (newFilters) => {
      const params = new URLSearchParams();
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
      const newSearch = params.toString();
      const newPath = `/venues${newSearch ? `?${newSearch}` : ''}`;

      // Update browser URL
      window.history.replaceState({}, '', newPath);
      // Navigate for React Router compatibility (without re-render)
      navigate(newPath, { replace: true, state: location.state });
    },
    [navigate, location.state]
  );

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  const clearFilter = (key) => {
    const newFilters = { ...filters, [key]: '' };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  const resetAll = () => {
    const empty = { city: '', type: '', capacity: '', search: '' };
    setFilters(empty);
    window.history.replaceState({}, '', '/venues');
    navigate('/venues', { replace: true });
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
      setFilters({
        city: query.get('city') || '',
        type: query.get('type') || '',
        capacity: query.get('capacity') || '',
        search: query.get('search') || '',
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [query]);

  const filteredVenues = useMemo(() => {
    return VENUES_DATA.filter((venue) => {
      if (filters.city && venue.city !== filters.city) return false;
      if (filters.type && venue.type !== filters.type) return false;
      if (filters.capacity) {
        if (filters.capacity === '0-500' && venue.capacity > 500) return false;
        if (filters.capacity === '500-1000' && (venue.capacity <= 500 || venue.capacity > 1000))
          return false;
        if (filters.capacity === '1000-5000' && (venue.capacity <= 1000 || venue.capacity > 5000))
          return false;
        if (filters.capacity === '5000+' && venue.capacity <= 5000) return false;
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const match =
          venue.name.toLowerCase().includes(q) ||
          venue.city.toLowerCase().includes(q) ||
          venue.address.toLowerCase().includes(q) ||
          venue.type.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [filters]);

  const activeChips = useMemo(() => {
    const chips = [];
    if (filters.city) chips.push({ key: 'city', label: filters.city });
    if (filters.type) chips.push({ key: 'type', label: filters.type });
    if (filters.capacity) {
      const cap = CAPACITIES.find((c) => c.value === filters.capacity);
      if (cap) chips.push({ key: 'capacity', label: cap.label });
    }
    if (filters.search) chips.push({ key: 'search', label: `🔍 ${filters.search}` });
    return chips;
  }, [filters]);

  const totalEvents = VENUES_DATA.reduce((sum, v) => sum + v.upcomingEvents, 0);

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />

      {/* ─── Hero Section ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* ✅ Changed bg-linear-to-b to bg-gradient-to-b */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0503]/90 via-[#0a0503]/70 to-[#0a0503] z-10" />
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80"
            alt="Venues background"
            className="w-full h-full object-cover opacity-30 blur-sm scale-105"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#C4A882]/60 mb-4">
            {/* ✅ Changed href to to */}
            <Link to="/" className="hover:text-[#C4A882] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#C4A882]">Venues</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-3">
              {/* ✅ Changed bg-linear-to-r to bg-gradient-to-r */}
              <span className="bg-gradient-to-r from-[#8B5E3C] via-[#C4A882] to-[#D4A574] bg-clip-text text-transparent">
                Explore Venues
              </span>
            </h1>
            <p className="text-[#C4A882] text-base md:text-lg max-w-xl mb-8">
              Find perfect locations for concerts, workshops, and events across Pakistan
            </p>

            {/* Stats Bar */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Building2, label: '50+ Venues' },
                { icon: MapPin, label: '12 Cities' },
                { icon: CalendarDays, label: `${totalEvents}+ Events Hosted` },
              ].map((stat) => (
                <span
                  key={stat.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 text-[#C4A882] text-sm font-medium"
                >
                  <stat.icon className="w-4 h-4 text-[#8B5E3C]" />
                  {stat.label}
                </span>
              ))}
            </div>
          </motion.div>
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
                      e.target.value === 'All Cities' ? '' : e.target.value
                    )
                  }
                  className="appearance-none bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors min-w-[140px]"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c === 'All Cities' ? '' : c} className="bg-[#1a0e05]">
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Type */}
              <div className="relative">
                <select
                  value={filters.type}
                  onChange={(e) =>
                    handleFilterChange('type', e.target.value === 'All Types' ? '' : e.target.value)
                  }
                  className="appearance-none bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors min-w-[160px]"
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t === 'All Types' ? '' : t} className="bg-[#1a0e05]">
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Capacity */}
              <div className="relative">
                <select
                  value={filters.capacity}
                  onChange={(e) => handleFilterChange('capacity', e.target.value)}
                  className="appearance-none bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] outline-none cursor-pointer hover:border-[#8B5E3C]/40 transition-colors min-w-[160px]"
                >
                  {CAPACITIES.map((c) => (
                    <option key={c.value} value={c.value} className="bg-[#1a0e05]">
                      {c.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Search */}
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C]" />
                <input
                  type="text"
                  placeholder="Search venues..."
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
              <span className="text-[#C4A882]/60 text-sm">{filteredVenues.length} venues</span>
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
                        e.target.value === 'All Cities' ? '' : e.target.value
                      )
                    }
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c === 'All Cities' ? '' : c} className="bg-[#1a0e05]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">
                    Venue Type
                  </label>
                  <select
                    value={filters.type}
                    onChange={(e) =>
                      handleFilterChange(
                        'type',
                        e.target.value === 'All Types' ? '' : e.target.value
                      )
                    }
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none"
                  >
                    {TYPES.map((t) => (
                      <option key={t} value={t === 'All Types' ? '' : t} className="bg-[#1a0e05]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">Capacity</label>
                  <select
                    value={filters.capacity}
                    onChange={(e) => handleFilterChange('capacity', e.target.value)}
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-[#C4A882] focus:border-[#8B5E3C] outline-none"
                  >
                    {CAPACITIES.map((c) => (
                      <option key={c.value} value={c.value} className="bg-[#1a0e05]">
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C]" />
                    <input
                      type="text"
                      placeholder="Search venues..."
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
                  // ✅ Changed bg-linear-to-r to bg-gradient-to-r
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold"
                >
                  Show {filteredVenues.length} Venues
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Venues Grid ──────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            All Venues{' '}
            <span className="text-[#C4A882]/60 text-base font-normal">
              ({filteredVenues.length} found)
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredVenues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredVenues.map((venue, i) => (
              <VenueCard key={venue.id} venue={venue} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <Frown className="w-16 h-16 text-[#8B5E3C]/40 mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No venues found</h3>
            <p className="text-[#C4A882]/60 mb-6 max-w-md">
              Try adjusting your filters or search criteria.
            </p>
            <button
              onClick={resetAll}
              // ✅ Changed bg-linear-to-r to bg-gradient-to-r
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
          className="relative overflow-hidden rounded-2xl"
        >
          {/* ✅ Changed bg-linear-to-r to bg-gradient-to-r */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#8B5E3C]/20 to-[#6B4226]/20" />
          <div className="relative bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl p-8 sm:p-12 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">Own a venue?</h3>
            <p className="text-[#C4A882]/70 mb-6 max-w-lg mx-auto">
              List your venue with Bazm.inn and reach thousands of event organizers across Pakistan.
            </p>
            <Link
              to="/list-venue"
              // ✅ Changed bg-linear-to-r to bg-gradient-to-r
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_10px_40px_rgba(139,94,60,0.5)] hover:scale-105 transition-all duration-300"
            >
              List Your Venue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
