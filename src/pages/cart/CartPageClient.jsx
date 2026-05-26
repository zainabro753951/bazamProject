// ✅ REMOVE "use client" - Not needed in Vite (all components are client-side by default)

import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Plus,
  ShoppingCart,
  Tag,
  Trash2,
  X, // ✅ Added X icon for promo removal
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // ✅ Changed imports
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';
import Footer from '../../components/Footer';

// ─── Dummy Data ────────────────────────────────────────────────────
const INITIAL_CART = [
  {
    id: 'cart-1',
    eventId: 'coke-studio-live-karachi',
    eventTitle: 'Coke Studio Live Karachi',
    eventImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80',
    date: '12 Jun 2026',
    time: '7:00 PM',
    venue: 'National Stadium',
    city: 'Karachi',
    ticketType: 'Gold Ticket',
    price: 3500,
    quantity: 2,
    maxAvailable: 10,
  },
  {
    id: 'cart-2',
    eventId: 'sufi-night-abida',
    eventTitle: 'Sufi Night with Abida Parveen',
    eventImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    date: '25 Jun 2026',
    time: '8:30 PM',
    venue: 'Expo Center',
    city: 'Lahore',
    ticketType: 'Premium',
    price: 7500,
    quantity: 1,
    maxAvailable: 5,
  },
  {
    id: 'cart-3',
    eventId: 'psl-final-2026',
    eventTitle: 'PSL Final 2026',
    eventImage: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80',
    date: '28 Jun 2026',
    time: '7:00 PM',
    venue: 'Gaddafi Stadium',
    city: 'Lahore',
    ticketType: 'Silver Ticket',
    price: 1500,
    quantity: 3,
    maxAvailable: 8,
  },
];

const VALID_PROMOS = {
  BAZM10: { code: 'BAZM10', discount: 10, type: 'percent' },
  FIRST50: { code: 'FIRST50', discount: 500, type: 'fixed' },
};

const SERVICE_FEE = 300;

// ─── Cart Item Card ────────────────────────────────────────────────
const CartItemCard = ({ item, onUpdateQty, onRemove, index }) => {
  const [updating, setUpdating] = useState(false);

  const handleQtyChange = (delta) => {
    const newQty = Math.max(1, Math.min(item.maxAvailable, item.quantity + delta));
    if (newQty !== item.quantity) {
      setUpdating(true);
      onUpdateQty(item.id, newQty);
      setTimeout(() => setUpdating(false), 300);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="bg-[#1a0e05]/60 border border-[#8B5E3C]/20 rounded-2xl p-4 sm:p-5 flex gap-4 hover:border-[#8B5E3C]/40 transition-all duration-300 group">
        {/* Image */}
        {/* ✅ Changed href to to */}
        <Link to={`/event/${item.eventId}`} className="shrink-0">
          <img
            src={item.eventImage}
            alt={item.eventTitle}
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Details */}
        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1">
            {/* ✅ Changed href to to */}
            <Link to={`/event/${item.eventId}`}>
              <h3 className="text-white font-bold text-base sm:text-lg line-clamp-2 group-hover:text-[#C4A882] transition-colors cursor-pointer">
                {item.eventTitle}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 text-[#8B5E3C] text-xs sm:text-sm font-semibold mt-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {item.date} &bull; {item.time}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[#C4A882]/80 text-xs sm:text-sm mt-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {item.venue}, {item.city}
              </span>
            </div>
            <span className="inline-block mt-2 px-3 py-1 bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 rounded-full text-[#C4A882] text-xs font-semibold">
              {item.ticketType}
            </span>
          </div>

          {/* Quantity + Price + Remove */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-3 sm:mt-2">
            <div className="flex items-center gap-3">
              {/* Quantity Selector */}
              <div className="flex items-center gap-1 bg-[#0a0503]/60 border border-[#8B5E3C]/30 rounded-xl px-1 py-1">
                <button
                  onClick={() => handleQtyChange(-1)}
                  disabled={item.quantity <= 1 || updating}
                  className="w-8 h-8 rounded-lg hover:bg-[#8B5E3C]/20 text-[#C4A882] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-10 text-center">
                  {updating ? (
                    <Loader2 className="w-4 h-4 text-[#8B5E3C] animate-spin mx-auto" />
                  ) : (
                    <span className="text-white font-bold text-sm">{item.quantity}</span>
                  )}
                </div>
                <button
                  onClick={() => handleQtyChange(1)}
                  disabled={item.quantity >= item.maxAvailable || updating}
                  className="w-8 h-8 rounded-lg hover:bg-[#8B5E3C]/20 text-[#C4A882] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Remove */}
              <button
                onClick={() => onRemove(item.id)}
                className="text-[#8B5E3C] hover:text-red-400 text-xs font-semibold flex items-center gap-1 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Remove</span>
              </button>
            </div>

            {/* Price */}
            <div className="text-right">
              <p className="text-[#C4A882]/70 text-xs">
                Rs {item.price.toLocaleString()} x {item.quantity}
              </p>
              <p className="text-white font-bold text-lg sm:text-xl">
                Rs {(item.price * item.quantity).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Skeleton Card ─────────────────────────────────────────────────
const SkeletonCard = () => (
  <div className="bg-[#1a0e05]/40 border border-[#8B5E3C]/10 rounded-2xl p-4 sm:p-5 flex gap-4 animate-pulse">
    <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl bg-[#1a0e05] shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-5 w-3/4 bg-[#1a0e05] rounded" />
      <div className="h-4 w-1/2 bg-[#1a0e05] rounded" />
      <div className="h-4 w-2/3 bg-[#1a0e05] rounded" />
      <div className="flex justify-between mt-3">
        <div className="h-8 w-24 bg-[#1a0e05] rounded" />
        <div className="h-6 w-20 bg-[#1a0e05] rounded" />
      </div>
    </div>
  </div>
);

// ─── Main Component ────────────────────────────────────────────────
export default function CartPageClient() {
  const navigate = useNavigate(); // ✅ Changed from useRouter
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('bazm_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('bazm_cart');
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart:', e);
      }
    }
  }, []);

  const updateQty = useCallback((id, qty) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    setPromoError('');
    if (!code) return;
    const promo = VALID_PROMOS[code];
    if (promo) {
      setAppliedPromo(promo);
      setPromoCode('');
    } else {
      setPromoError('Invalid promo code');
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    setPromoError('');
  };

  // Calculations
  const { subtotal, totalTickets, discount, total } = useMemo(() => {
    const sub = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tickets = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    let disc = 0;
    if (appliedPromo) {
      if (appliedPromo.type === 'percent') {
        disc = Math.round((sub * appliedPromo.discount) / 100);
      } else {
        disc = appliedPromo.discount;
      }
      disc = Math.min(disc, sub);
    }
    return {
      subtotal: sub,
      totalTickets: tickets,
      discount: disc,
      total: sub - disc + SERVICE_FEE,
    };
  }, [cartItems, appliedPromo]);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      // ✅ Changed router.push to navigate
      navigate('/checkout');
    }, 800);
  };

  const isEmpty = cartItems.length === 0;

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />

      <div className="pt-28 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#C4A882]/60 mb-6">
            {/* ✅ Changed href to to */}
            <Link to="/" className="hover:text-[#C4A882] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C4A882]">Cart</span>
          </nav>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
              {/* ✅ Changed bg-linear-to-r to bg-gradient-to-r */}
              <span className="bg-gradient-to-r from-[#8B5E3C] to-[#C4A882] bg-clip-text text-transparent">
                Your Cart
              </span>
            </h1>
            <p className="text-[#C4A882] text-sm mt-2">Review your tickets before checkout</p>
          </motion.div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mt-10">
            {/* ─── Left: Cart Items ─────────────────────────── */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))}
                </div>
              ) : isEmpty ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <ShoppingCart className="w-20 h-20 text-[#8B5E3C]/40 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">Your cart is empty</h3>
                  <p className="text-[#C4A882] mb-6">
                    Looks like you haven&apos;t added any tickets yet
                  </p>
                  <Link
                    to="/events"
                    // ✅ Changed bg-linear-to-r to bg-gradient-to-r
                    className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_10px_40px_rgba(139,94,60,0.5)] hover:scale-105 transition-all"
                  >
                    Browse Events
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence mode="popLayout">
                    {cartItems.map((item, i) => (
                      <CartItemCard
                        key={item.id}
                        item={item}
                        onUpdateQty={updateQty}
                        onRemove={removeItem}
                        index={i}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ─── Right: Order Summary ─────────────────────── */}
            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-28 h-fit">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-[#1a0e05]/70 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6"
                >
                  <h2 className="text-xl font-black text-white mb-5">Order Summary</h2>

                  {/* Breakdown */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-[#C4A882] text-sm">
                      <span>Subtotal ({totalTickets} tickets)</span>
                      <span className="text-white font-medium">Rs {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[#C4A882] text-sm">
                      <span>Service Fee</span>
                      <span className="text-white font-medium">
                        Rs {SERVICE_FEE.toLocaleString()}
                      </span>
                    </div>
                    {appliedPromo && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="flex justify-between text-green-400 text-sm"
                      >
                        <span className="flex items-center gap-1">
                          <Tag className="w-3.5 h-3.5" />
                          Promo ({appliedPromo.code})
                          <button
                            onClick={removePromo}
                            className="text-[#C4A882]/50 hover:text-red-400 ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                        <span>- Rs {discount.toLocaleString()}</span>
                      </motion.div>
                    )}
                  </div>

                  <div className="h-px bg-[#8B5E3C]/20 my-4" />

                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold text-lg">Total</span>
                    <span className="text-[#D4A574] font-black text-2xl">
                      Rs {total.toLocaleString()}
                    </span>
                  </div>

                  {/* Promo Code */}
                  <div className="mt-5">
                    <label className="text-[#C4A882] text-xs mb-2 block">Have a promo code?</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                        placeholder="Enter code"
                        className="flex-1 bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 uppercase"
                      />
                      <button
                        onClick={applyPromo}
                        className="px-5 py-2.5 rounded-xl border border-[#8B5E3C]/40 text-[#C4A882] hover:bg-[#8B5E3C]/10 text-sm font-semibold transition-all"
                      >
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="text-red-400 text-xs mt-1">{promoError}</p>}
                  </div>

                  {/* Checkout Button */}
                  <motion.button
                    onClick={handleCheckout}
                    disabled={isEmpty || checkingOut}
                    whileTap={{ scale: 0.98 }}
                    // ✅ Changed bg-linear-to-r to bg-gradient-to-r
                    className={`w-full mt-6 py-4 rounded-xl text-white font-bold text-base transition-all duration-500 flex items-center justify-center gap-2 ${
                      !isEmpty
                        ? 'bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_20px_60px_rgba(139,94,60,0.6)]'
                        : 'bg-[#1a0e05] border border-[#8B5E3C]/20 text-[#C4A882]/40 cursor-not-allowed'
                    }`}
                  >
                    {checkingOut ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>

                  {/* Continue Shopping */}
                  <div className="text-center mt-4">
                    <Link
                      to="/events"
                      className="inline-flex items-center gap-1.5 text-[#8B5E3C] hover:text-[#C4A882] text-sm font-semibold transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Continue Shopping
                    </Link>
                  </div>

                  {/* Security Badge */}
                  <div className="mt-6 pt-6 border-t border-[#8B5E3C]/20 flex items-center justify-center gap-2 text-[#C4A882]/60 text-xs">
                    <Lock className="w-3.5 h-3.5" />
                    Secure checkout &bull; SSL encrypted
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
