// ✅ REMOVE "use client" - Not needed in Vite (all components are client-side by default)

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  CheckCheck,
  ChevronRight,
  Copy,
  CreditCard,
  Download,
  Home,
  Landmark,
  Loader2,
  Mail,
  MapPin,
  Send,
  Smartphone,
  Star,
  Ticket,
  Wallet,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react'; // ✅ Works same in Vite
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom'; // ✅ Changed imports
import { z } from 'zod';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Zod Schemas ───────────────────────────────────────────────────
const resendSchema = z.object({
  resendEmail: z.string().email('Please enter a valid email'),
});

const feedbackSchema = z.object({
  rating: z.coerce.number().min(1, 'Please select a rating').max(5),
  feedback: z
    .string()
    .min(10, 'Feedback must be at least 10 characters')
    .optional()
    .or(z.literal('')),
});

// ─── Dummy Order Data ──────────────────────────────────────────────
const DEFAULT_ORDER = {
  orderId: 'BZ123456',
  email: 'user@example.com',
  total: 12300,
  paymentMethod: 'JazzCash',
  date: '26 May 2026',
  tickets: [
    {
      id: 'T1',
      eventName: 'Coke Studio Live Karachi',
      eventImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=200&q=80',
      date: '12 Jun 2026',
      time: '7:00 PM',
      venue: 'National Stadium',
      city: 'Karachi',
      ticketType: 'Gold Ticket',
      quantity: 2,
      qrData: 'https://bazm.inn/ticket/T1-BZ123456',
    },
    {
      id: 'T2',
      eventName: 'Sufi Night with Abida Parveen',
      eventImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&q=80',
      date: '25 Jun 2026',
      time: '8:30 PM',
      venue: 'Expo Center',
      city: 'Lahore',
      ticketType: 'Premium',
      quantity: 1,
      qrData: 'https://bazm.inn/ticket/T2-BZ123456',
    },
  ],
};

// ─── Payment Method Icon ───────────────────────────────────────────
const PaymentIcon = ({ method }) => {
  switch (method.toLowerCase()) {
    case 'jazzcash':
      return <Smartphone className="w-5 h-5 text-[#8B5E3C]" />;
    case 'easypaisa':
      return <Wallet className="w-5 h-5 text-[#8B5E3C]" />;
    case 'bank':
      return <Landmark className="w-5 h-5 text-[#8B5E3C]" />;
    default:
      return <CreditCard className="w-5 h-5 text-[#8B5E3C]" />;
  }
};

// ─── Confetti Particles ────────────────────────────────────────────
const ConfettiParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      size: Math.random() * 8 + 4,
      color: ['#8B5E3C', '#C4A882', '#D4A574', '#22c55e', '#ffffff'][Math.floor(Math.random() * 5)],
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      rotation: Math.random() * 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: `${p.x}vw`, y: p.y, opacity: 1, rotate: 0 }}
          animate={{
            y: '110vh',
            opacity: [1, 1, 0],
            rotate: p.rotation + 720,
            x: `${p.x + (Math.random() - 0.5) * 20}vw`,
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          }}
        />
      ))}
    </div>
  );
};

// ─── Star Rating ───────────────────────────────────────────────────
const StarRating = ({ value, onChange }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => (
      <button
        key={star}
        type="button"
        onClick={() => onChange(star)}
        className="p-1 transition-transform hover:scale-110"
      >
        <Star
          className={`w-7 h-7 transition-colors ${star <= value ? 'text-[#D4A574] fill-[#D4A574]' : 'text-[#8B5E3C]/30'}`}
        />
      </button>
    ))}
  </div>
);

// ─── Main Component ────────────────────────────────────────────────
export default function OrderSuccessPageClient() {
  // ✅ Changed from useSearchParams() from next/navigation
  const [searchParams] = useSearchParams();
  const navigate = useNavigate(); // ✅ Added for navigation if needed
  const orderId = searchParams.get('order_id') || DEFAULT_ORDER.orderId;

  const [order] = useState({ ...DEFAULT_ORDER, orderId });
  const [showConfetti, setShowConfetti] = useState(true);
  const [copied, setCopied] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Resend Email Form
  const {
    register: registerResend,
    handleSubmit: handleResend,
    formState: { errors: resendErrors, isSubmitting: resendSubmitting },
    reset: resetResend,
  } = useForm({
    resolver: zodResolver(resendSchema),
    defaultValues: { resendEmail: order.email },
  });

  const onResend = async (data) => {
    await new Promise((r) => setTimeout(r, 1000));
    setResendSuccess(true);
    resetResend();
    setTimeout(() => setResendSuccess(false), 4000);
  };

  // Feedback Form - ✅ Fixed: Added control variable
  const {
    register: registerFeedback,
    handleSubmit: handleFeedback,
    setValue: setFeedbackValue,
    watch: watchFeedback,
    control, // ✅ Added control for Controller component
    formState: { errors: feedbackErrors, isSubmitting: feedbackSubmitting },
    reset: resetFeedback,
  } = useForm({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { rating: 0, feedback: '' },
  });

  const rating = watchFeedback('rating') || 0;

  const onFeedback = async (data) => {
    console.log('Feedback:', data);
    await new Promise((r) => setTimeout(r, 1000));
    setFeedbackSuccess(true);
    resetFeedback();
    setTimeout(() => setFeedbackSuccess(false), 4000);
  };

  const copyOrderId = () => {
    navigator.clipboard.writeText(order.orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!orderId) {
    return (
      <div className="bg-[#0a0503] min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-[#8B5E3C]/40 mx-auto mb-4" />
          <h1 className="text-3xl font-black text-white mb-2">Order Not Found</h1>
          <p className="text-[#C4A882]/60 mb-6">We couldn&apos;t find your order details.</p>
          <Link
            to="/" // ✅ Changed href to to
            // ✅ Changed bg-linear-to-r to bg-gradient-to-r
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold"
          >
            <Home className="w-4 h-4" /> Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      {showConfetti && <ConfettiParticles />}
      <ParticleOverlay />
      <Navbar />

      <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto min-h-screen">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#C4A882]/60 mb-6">
          {/* ✅ Changed href to to */}
          <Link to="/" className="hover:text-[#C4A882] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/cart" className="hover:text-[#C4A882] transition-colors">
            Cart
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#C4A882]">Order Confirmed</span>
        </nav>

        {/* ─── Success Header ─────────────────────────────────── */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-24 h-24 rounded-full bg-[#22c55e]/10 border-2 border-[#22c55e] flex items-center justify-center mx-auto"
          >
            <Check className="w-12 h-12 text-[#22c55e]" strokeWidth={3} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-3xl md:text-5xl font-black text-white mt-8"
          >
            Payment Successful!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[#C4A882] text-base mt-3"
          >
            Your tickets are confirmed and ready
          </motion.p>
        </div>

        {/* ─── Order Details Card ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 sm:p-8 mt-12"
        >
          <div className="grid md:grid-cols-2 gap-6">
            {/* Order Info */}
            <div className="space-y-4">
              <div>
                <p className="text-[#C4A882]/60 text-xs uppercase tracking-wider mb-1">Order ID</p>
                <div className="flex items-center gap-2">
                  <p className="text-[#D4A574] font-bold text-lg">{order.orderId}</p>
                  <button
                    onClick={copyOrderId}
                    className="p-1.5 rounded-lg hover:bg-[#8B5E3C]/20 text-[#C4A882] transition-colors"
                  >
                    {copied ? (
                      <CheckCheck className="w-4 h-4 text-[#22c55e]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <p className="text-[#C4A882]/60 text-xs uppercase tracking-wider mb-1">
                  Purchased On
                </p>
                <p className="text-[#C4A882] text-sm">{order.date}</p>
              </div>
              <div>
                <p className="text-[#C4A882]/60 text-xs uppercase tracking-wider mb-1">
                  Payment Method
                </p>
                <div className="flex items-center gap-2">
                  <PaymentIcon method={order.paymentMethod} />
                  <span className="text-white text-sm font-medium">
                    Paid via {order.paymentMethod}
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-[#C4A882]/60 text-xs uppercase tracking-wider mb-1">
                  Total Paid
                </p>
                <p className="text-white font-black text-3xl">Rs {order.total.toLocaleString()}</p>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-3 rounded-xl shadow-[0_10px_40px_rgba(139,94,60,0.2)]">
                <QRCodeSVG
                  value={`https://bazm.inn/order/${order.orderId}`}
                  size={160}
                  bgColor="#ffffff"
                  fgColor="#0a0503"
                  level="M"
                />
              </div>
              <p className="text-[#C4A882] text-xs mt-2 text-center">Scan at venue entrance</p>
            </div>
          </div>
        </motion.div>

        {/* ─── Tickets List ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="mt-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">Your Tickets</h2>
          <div className="space-y-4">
            {order.tickets.map((ticket, i) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.4 }}
                className="bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={ticket.eventImage}
                    alt={ticket.eventName}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <h3 className="text-white font-bold text-base">{ticket.eventName}</h3>
                    <div className="flex items-center gap-1.5 text-[#8B5E3C] text-xs font-semibold mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {ticket.date} &bull; {ticket.time}
                    </div>
                    <div className="flex items-center gap-1.5 text-[#C4A882]/80 text-xs mt-0.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {ticket.venue}, {ticket.city}
                    </div>
                    <span className="inline-block mt-2 px-2.5 py-0.5 bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 rounded-full text-[#C4A882] text-xs font-semibold">
                      {ticket.ticketType} x {ticket.quantity}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#8B5E3C]/40 text-[#C4A882] text-sm hover:bg-[#8B5E3C]/20 transition-all">
                    <Download className="w-4 h-4" /> PDF
                  </button>
                  <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#8B5E3C]/40 text-[#C4A882] text-sm hover:bg-[#8B5E3C]/20 transition-all">
                    <Smartphone className="w-4 h-4" /> Wallet
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            // ✅ Changed bg-linear-to-r to bg-gradient-to-r
            className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-base transition-all duration-500 shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_20px_60px_rgba(139,94,60,0.6)] flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download All Tickets as PDF
          </button>
        </motion.div>

        {/* ─── Email Section ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 mt-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#8B5E3C]/15 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#C4A882]" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">We&apos;ve sent tickets to</p>
              <p className="text-[#C4A882] text-sm">{order.email}</p>
            </div>
          </div>

          <form onSubmit={handleResend(onResend)} className="flex gap-3">
            <div className="flex-1">
              <input
                {...registerResend('resendEmail')}
                type="email"
                placeholder="Enter email to resend"
                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
              />
              {resendErrors.resendEmail && (
                <p className="text-red-400 text-xs mt-1">{resendErrors.resendEmail.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={resendSubmitting}
              className="px-5 py-3 rounded-xl bg-[#8B5E3C]/20 border border-[#8B5E3C]/40 text-[#C4A882] hover:bg-[#8B5E3C]/30 font-semibold text-sm transition-all flex items-center gap-2 shrink-0"
            >
              {resendSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              Resend
            </button>
          </form>

          <AnimatePresence>
            {resendSuccess && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[#22c55e] text-sm mt-3 flex items-center gap-1"
              >
                <Check className="w-4 h-4" /> Tickets resent successfully!
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ─── Feedback Form ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 mt-8"
        >
          <h3 className="text-white font-bold text-lg mb-4">How was your experience?</h3>

          <form onSubmit={handleFeedback(onFeedback)} className="space-y-4">
            <div>
              <label className="text-[#C4A882] text-sm mb-2 block">Rate your experience *</label>
              <Controller
                name="rating"
                control={control} // ✅ Using control from useForm
                render={({ field }) => (
                  <StarRating value={field.value || 0} onChange={(v) => field.onChange(v)} />
                )}
              />
              {feedbackErrors.rating && (
                <p className="text-red-400 text-xs mt-1">{feedbackErrors.rating.message}</p>
              )}
            </div>
            <div>
              <label className="text-[#C4A882] text-sm mb-2 block">
                Any suggestions? (Optional)
              </label>
              <textarea
                {...registerFeedback('feedback')}
                rows={3}
                placeholder="Tell us what we can improve..."
                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 resize-none"
              />
              {feedbackErrors.feedback && (
                <p className="text-red-400 text-xs mt-1">{feedbackErrors.feedback.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={feedbackSubmitting}
              className="px-6 py-2.5 rounded-xl border border-[#8B5E3C]/40 text-[#C4A882] hover:bg-[#8B5E3C]/20 font-semibold text-sm transition-all flex items-center gap-2"
            >
              {feedbackSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              Submit Feedback
            </button>
          </form>

          <AnimatePresence>
            {feedbackSuccess && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-[#22c55e] text-sm mt-3 flex items-center gap-1"
              >
                <Check className="w-4 h-4" /> Thank you for your feedback!
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ─── Action Buttons ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/my-orders" // ✅ Changed href to to
            className="px-8 py-3.5 rounded-xl border border-[#8B5E3C]/40 text-[#C4A882] font-bold text-sm hover:bg-[#8B5E3C]/20 transition-all text-center flex items-center justify-center gap-2"
          >
            <Ticket className="w-4 h-4" />
            View My Orders
          </Link>
          <Link
            to="/events" // ✅ Changed href to to
            // ✅ Changed bg-linear-to-r to bg-gradient-to-r
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold text-sm hover:shadow-[0_10px_40px_rgba(139,94,60,0.5)] hover:scale-105 transition-all text-center flex items-center justify-center gap-2"
          >
            Browse More Events
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* ─── Important Info ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="mt-12 bg-[#8B5E3C]/10 border-l-4 border-[#8B5E3C] rounded-r-xl p-5"
        >
          <h4 className="text-[#C4A882] font-bold text-sm mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Important Notes
          </h4>
          <ul className="space-y-2 text-[#C4A882]/80 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-[#8B5E3C] mt-0.5">•</span>
              Please arrive at least 30 minutes before the event start time
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B5E3C] mt-0.5">•</span>
              Carry your original CNIC for verification at the venue entrance
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B5E3C] mt-0.5">•</span>
              Tickets are non-refundable as per our Refund Policy
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8B5E3C] mt-0.5">•</span>
              For any issues, contact support@bazm.inn or call +92 300 123 4567
            </li>
          </ul>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
