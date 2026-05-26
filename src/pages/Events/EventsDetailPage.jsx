import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  Loader2,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Ticket,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Dummy Data ────────────────────────────────────────────────────
const EVENTS_DB = {
  'coke-studio-live-karachi': {
    id: 1,
    slug: 'coke-studio-live-karachi',
    title: 'Coke Studio Live Karachi',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=80',
    category: 'Concerts',
    date: '12 Jun 2026',
    time: '07:00 PM',
    endTime: '10:00 PM',
    venue: 'National Stadium',
    address: 'National Stadium Road, Karachi Cantonment, Karachi, Pakistan',
    city: 'Karachi',
    description: `<p>Experience the magic of Coke Studio like never before! Join us for an electrifying live performance featuring Pakistan&apos;s biggest music stars. This special concert brings together legendary artists and emerging talents for a night of soulful melodies, powerful vocals, and unforgettable collaborations.</p><p class="mt-4">The evening will feature performances from Atif Aslam, Abida Parveen, Ali Sethi, and many more surprise guests. With state-of-the-art sound systems, stunning visual effects, and an atmosphere charged with energy, this is the concert event of the year.</p><p class="mt-4"><strong>Highlights:</strong></p><ul class="list-disc list-inside mt-2 space-y-1 text-[#C4A882]"><li>Live performances by 15+ artists</li><li>360-degree stage setup</li><li>Food and beverage stalls</li><li>Merchandise booth</li><li>Free parking</li></ul>`,
    lat: 24.8963,
    lng: 67.0861,
    ticketTiers: [
      {
        id: 1,
        name: 'Silver',
        price: 2000,
        description: 'General access, back rows',
        available: 500,
      },
      {
        id: 2,
        name: 'Gold',
        price: 3500,
        description: 'Premium seating, front rows',
        available: 200,
      },
      {
        id: 3,
        name: 'Platinum',
        price: 10000,
        description: 'VIP lounge, meet & greet',
        available: 50,
      },
    ],
    relatedEvents: [
      {
        id: 5,
        slug: 'sufi-night-abida',
        title: 'Sufi Night with Abida Parveen',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80',
        date: '25 Jun 2026',
        venue: 'Expo Center',
        city: 'Lahore',
        category: 'Concerts',
        priceFrom: 3500,
      },
      {
        id: 3,
        slug: 'stand-up-comedy-night',
        title: 'Stand-Up Comedy Night',
        image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&q=80',
        date: '18 Jun 2026',
        venue: 'The Comedy Club',
        city: 'Karachi',
        category: 'Comedy',
        priceFrom: 1500,
      },
      {
        id: 6,
        slug: 'psl-final-2026',
        title: 'PSL Final 2026',
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
        date: '28 Jun 2026',
        venue: 'Gaddafi Stadium',
        city: 'Lahore',
        category: 'Sports',
        priceFrom: 1500,
      },
    ],
  },
  'sufi-night-abida': {
    id: 5,
    slug: 'sufi-night-abida',
    title: 'Sufi Night with Abida Parveen',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
    category: 'Concerts',
    date: '25 Jun 2026',
    time: '08:30 PM',
    endTime: '11:30 PM',
    venue: 'Expo Center',
    address: 'Abdul Haque Road, Johar Town, Lahore, Pakistan',
    city: 'Lahore',
    description: `<p>Join us for a mesmerizing evening of Sufi music with the legendary Abida Parveen. Experience the spiritual power of qawwali and Sufi kalam in an intimate concert setting.</p><p class="mt-4">This special performance will feature Abida Parveen&apos;s most beloved renditions along with new compositions. The evening promises to be a transcendent experience for all music lovers.</p>`,
    lat: 31.4697,
    lng: 74.2728,
    ticketTiers: [
      {
        id: 1,
        name: 'General',
        price: 3500,
        description: 'Standard seating',
        available: 300,
      },
      {
        id: 2,
        name: 'Premium',
        price: 7500,
        description: 'Front rows, complimentary refreshments',
        available: 100,
      },
      {
        id: 3,
        name: 'VIP',
        price: 15000,
        description: 'Backstage access, dinner with artist',
        available: 0,
      },
    ],
    relatedEvents: [
      {
        id: 1,
        slug: 'coke-studio-live-karachi',
        title: 'Coke Studio Live Karachi',
        image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&q=80',
        date: '12 Jun 2026',
        venue: 'National Stadium',
        city: 'Karachi',
        category: 'Concerts',
        priceFrom: 2500,
      },
      {
        id: 7,
        slug: 'romeo-juliet-theater',
        title: 'Theater: Romeo & Juliet',
        image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80',
        date: '02 Jul 2026',
        venue: 'Arts Council',
        city: 'Karachi',
        category: 'Theatre',
        priceFrom: 1200,
      },
    ],
  },
};

const DEFAULT_EVENT = {
  id: 0,
  slug: '',
  title: 'Event Not Found',
  image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80',
  category: '',
  date: '',
  time: '',
  endTime: '',
  venue: '',
  address: '',
  city: '',
  description: '<p>This event could not be found.</p>',
  lat: 0,
  lng: 0,
  ticketTiers: [],
  relatedEvents: [],
};

const SERVICE_FEE = 100;
const MAX_TICKETS = 10;

// ─── Related Event Card ────────────────────────────────────────────
const RelatedCard = ({ event }) => (
  <Link to={`/event/${event.slug}`} className="group block">
    <div className="bg-[#1a0e05]/60 border border-[#8B5E3C]/20 rounded-2xl overflow-hidden hover:border-[#8B5E3C]/50 hover:shadow-[0_0_30px_rgba(139,94,60,0.15)] transition-all duration-500">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-[#8B5E3C]/90 text-white text-xs font-semibold">
          {event.category}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-1.5 text-[#8B5E3C] text-xs font-bold mb-1.5">
          <Calendar className="w-3.5 h-3.5" />
          {event.date}
        </div>
        <h4 className="text-white font-bold text-base line-clamp-2 group-hover:text-[#C4A882] transition-colors">
          {event.title}
        </h4>
        <div className="flex items-center gap-1.5 text-[#C4A882]/70 text-xs mt-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          {event.venue}
        </div>
        <p className="text-[#D4A574] font-bold text-sm mt-2">
          From Rs {event.priceFrom.toLocaleString()}
        </p>
      </div>
    </div>
  </Link>
);

// ─── Main Component ────────────────────────────────────────────────
export default function EventDetailPage() {
  const { slug } = useParams(); // React Router v6+ syntax
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [selectedTickets, setSelectedTickets] = useState({});
  const [loading, setLoading] = useState(true);

  // Simulate data fetch
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = EVENTS_DB[slug] || DEFAULT_EVENT;
      setEvent(found);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [slug]);

  // Calculate totals
  const { subtotal, totalTickets, total } = useMemo(() => {
    let sub = 0;
    let count = 0;
    Object.entries(selectedTickets).forEach(([tierId, qty]) => {
      const tier = event?.ticketTiers.find((t) => t.id === Number(tierId));
      if (tier) {
        sub += tier.price * qty;
        count += qty;
      }
    });
    return {
      subtotal: sub,
      totalTickets: count,
      total: sub + (count > 0 ? SERVICE_FEE : 0),
    };
  }, [selectedTickets, event]);

  const handleQtyChange = (tierId, delta) => {
    setSelectedTickets((prev) => {
      const current = prev[tierId] || 0;
      const newQty = Math.max(0, Math.min(MAX_TICKETS, current + delta));
      if (newQty === 0) {
        const { [tierId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [tierId]: newQty };
    });
  };

  const handleCheckout = () => {
    if (totalTickets === 0) return;
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="bg-[#0a0503] min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-[#8B5E3C] animate-spin" />
          <p className="text-[#C4A882] text-sm">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event || event.id === 0) {
    return (
      <div className="bg-[#0a0503] min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-[#8B5E3C]/40 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-white mb-2">Event Not Found</h1>
          <p className="text-[#C4A882]/60 mb-6">
            The event you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_8px_30px_rgba(139,94,60,0.5)] transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />

      {/* ─── Hero Banner ──────────────────────────────────────────── */}
      <section className="relative h-[60vh] md:h-[75vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0503] via-[#0a0503]/60 to-transparent" />
          <div className="absolute inset-0 bg-[#0a0503]/30" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end max-w-7xl mx-auto px-4 pb-8 md:pb-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#C4A882]/60 mb-4">
            <Link to="/" className="hover:text-[#C4A882] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/events" className="hover:text-[#C4A882] transition-colors">
              Events
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C4A882] truncate max-w-[200px]">{event.title}</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-[#8B5E3C]/90 text-white text-xs font-semibold mb-3">
              {event.category}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-4">
              {event.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-[#C4A882]">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#8B5E3C]" />
                <span className="text-sm md:text-base">
                  {event.date} &bull; {event.time} - {event.endTime}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8B5E3C]" />
                <span className="text-sm md:text-base">
                  {event.venue}, {event.city}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Main Content ─────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-10">
            {/* Ticket Tiers */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              id="tickets"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Select Tickets</h2>
              <div className="space-y-4">
                {event.ticketTiers.map((tier) => {
                  const qty = selectedTickets[tier.id] || 0;
                  const isSoldOut = tier.available === 0;
                  return (
                    <motion.div
                      key={tier.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className={`bg-[#1a0e05]/60 border rounded-xl p-5 transition-all duration-300 ${
                        isSoldOut
                          ? 'border-[#8B5E3C]/10 opacity-60'
                          : qty > 0
                            ? 'border-[#8B5E3C]/60 shadow-[0_0_30px_rgba(139,94,60,0.15)]'
                            : 'border-[#8B5E3C]/20 hover:border-[#8B5E3C]/50'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-xl font-bold text-white">{tier.name} Ticket</h3>
                            {isSoldOut && (
                              <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 text-xs font-bold">
                                SOLD OUT
                              </span>
                            )}
                            {qty > 0 && !isSoldOut && (
                              <span className="px-2 py-0.5 rounded-full bg-[#8B5E3C]/20 text-[#C4A882] text-xs font-bold flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                {qty} selected
                              </span>
                            )}
                          </div>
                          <p className="text-[#C4A882] text-sm mt-1">{tier.description}</p>
                          <p className="text-[#C4A882]/50 text-xs mt-1">
                            {tier.available} tickets remaining
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-2xl font-black text-[#D4A574]">
                            Rs {tier.price.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {!isSoldOut && (
                        <div className="flex items-center gap-4 mt-4">
                          <button
                            onClick={() => handleQtyChange(tier.id, -1)}
                            disabled={qty === 0}
                            className="w-9 h-9 rounded-full border border-[#8B5E3C]/40 flex items-center justify-center text-[#C4A882] hover:bg-[#8B5E3C]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-bold w-8 text-center">{qty}</span>
                          <button
                            onClick={() => handleQtyChange(tier.id, 1)}
                            disabled={qty >= MAX_TICKETS || qty >= tier.available}
                            className="w-9 h-9 rounded-full border border-[#8B5E3C]/40 flex items-center justify-center text-[#C4A882] hover:bg-[#8B5E3C]/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <span className="text-[#C4A882]/50 text-xs ml-2">
                            Max {Math.min(MAX_TICKETS, tier.available)} per person
                          </span>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">About This Event</h2>
              <div
                className="prose prose-invert max-w-none text-[#C4A882] leading-relaxed"
                dangerouslySetInnerHTML={{ __html: event.description }}
              />
            </motion.div>

            {/* Venue Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-white mb-4">Venue Location</h2>
              <div className="rounded-2xl overflow-hidden border border-[#8B5E3C]/20 h-80 w-full">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d${event.lng}!3d${event.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMwrCsDUzJzQ2LjciTiA2N8KwMDUnMDkuOSJF!5e0!3m2!1sen!2s!4v1`}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: 'grayscale(100%) invert(92%) contrast(83%)',
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Venue location"
                />
              </div>
              <div className="flex items-start gap-3 mt-4">
                <MapPin className="w-5 h-5 text-[#8B5E3C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#C4A882]">{event.venue}</p>
                  <p className="text-[#C4A882]/60 text-sm">{event.address}</p>
                </div>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${event.lat},${event.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl border border-[#8B5E3C]/30 text-[#C4A882] hover:bg-[#8B5E3C]/20 transition-all"
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
            </motion.div>

            {/* More Events */}
            {event.relatedEvents.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="pt-4"
              >
                <h2 className="text-2xl font-bold text-white mb-6">More Events Like This</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {event.relatedEvents.map((evt) => (
                    <RelatedCard key={evt.id} event={evt} />
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT COLUMN - Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-[#1a0e05]/70 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-4">Order Summary</h3>

                {totalTickets === 0 ? (
                  <div className="text-center py-8">
                    <Ticket className="w-10 h-10 text-[#8B5E3C]/30 mx-auto mb-3" />
                    <p className="text-[#C4A882]/60 text-sm">Select tickets to continue</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(selectedTickets).map(([tierId, qty]) => {
                      const tier = event.ticketTiers.find((t) => t.id === Number(tierId));
                      if (!tier || qty === 0) return null;
                      return (
                        <div key={tierId} className="flex items-center justify-between text-sm">
                          <span className="text-[#C4A882]">
                            {tier.name} Ticket <span className="text-[#8B5E3C]">x {qty}</span>
                          </span>
                          <span className="text-white font-bold">
                            Rs {(tier.price * qty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}

                    <div className="border-t border-[#8B5E3C]/20 pt-3 mt-3">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-[#C4A882]/70">Subtotal</span>
                        <span className="text-white font-bold">Rs {subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#C4A882]/70">Service Fee</span>
                        <span className="text-white">Rs {SERVICE_FEE}</span>
                      </div>
                    </div>

                    <div className="border-t border-[#8B5E3C]/20 pt-3">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold text-lg">Total</span>
                        <span className="text-2xl font-black text-[#D4A574]">
                          Rs {total.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleCheckout}
                  disabled={totalTickets === 0}
                  className={`w-full mt-6 py-4 rounded-xl text-white font-bold text-base transition-all duration-300 flex items-center justify-center gap-2 ${
                    totalTickets > 0
                      ? 'bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_15px_50px_rgba(139,94,60,0.6)] hover:scale-[1.02]'
                      : 'bg-[#1a0e05] border border-[#8B5E3C]/20 text-[#C4A882]/40 cursor-not-allowed'
                  }`}
                >
                  {totalTickets > 0 ? (
                    <>
                      <Ticket className="w-5 h-5" />
                      Proceed to Checkout
                    </>
                  ) : (
                    'Select Tickets First'
                  )}
                </button>

                <p className="text-center text-xs text-[#C4A882]/50 mt-3">
                  Secure checkout &bull; Instant e-ticket
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Mobile Sticky CTA Bar ────────────────────────────────── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0a0503]/95 backdrop-blur-2xl border-t border-[#8B5E3C]/30 p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[#C4A882]/60 text-xs">Total</p>
            <p className="text-xl font-black text-[#D4A574]">Rs {total.toLocaleString()}</p>
          </div>
          <button
            onClick={handleCheckout}
            disabled={totalTickets === 0}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${
              totalTickets > 0
                ? 'bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white shadow-[0_4px_20px_rgba(139,94,60,0.4)]'
                : 'bg-[#1a0e05] border border-[#8B5E3C]/20 text-[#C4A882]/40 cursor-not-allowed'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
