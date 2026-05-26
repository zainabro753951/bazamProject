// ✅ REMOVE "use client" - Not needed in Vite (all components are client-side by default)

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CreditCard,
  Landmark,
  Loader2,
  Lock,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Tag,
  Upload,
  Wallet,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'; // ✅ Changed imports
import { z } from 'zod';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Zod Schema ────────────────────────────────────────────────────
const checkoutSchema = z.object({
  fullName: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().regex(/^\+92[0-9]{10}$/, 'Phone must be +92XXXXXXXXXX'),
  cnic: z
    .string()
    .regex(/^[0-9]{5}-[0-9]{7}-[0-9]$/, 'Format: XXXXX-XXXXXXX-X')
    .optional()
    .or(z.literal('')),
  paymentMethod: z.enum(['card', 'jazzcash', 'easypaisa', 'bank'], {
    required_error: 'Please select a payment method',
  }),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvv: z.string().optional(),
  cardName: z.string().optional(),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(1, 'Please select a city'),
  postalCode: z.string().optional(),
  terms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms and conditions' }),
  }),
});

// ─── Dummy Cart Data ───────────────────────────────────────────────
const INITIAL_CART = [
  {
    id: 'cart-1',
    eventId: 'coke-studio-live-karachi',
    eventTitle: 'Coke Studio Live Karachi',
    eventImage: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=200&q=80',
    date: '12 Jun 2026',
    time: '7:00 PM',
    venue: 'National Stadium',
    city: 'Karachi',
    ticketType: 'Gold Ticket',
    price: 3500,
    quantity: 2,
  },
  {
    id: 'cart-2',
    eventId: 'sufi-night-abida',
    eventTitle: 'Sufi Night with Abida Parveen',
    eventImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&q=80',
    date: '25 Jun 2026',
    time: '8:30 PM',
    venue: 'Expo Center',
    city: 'Lahore',
    ticketType: 'Premium',
    price: 7500,
    quantity: 1,
  },
];

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta'];
const SERVICE_FEE = 300;
const VALID_PROMOS = {
  BAZM10: { code: 'BAZM10', discount: 10, type: 'percent' },
  FIRST50: { code: 'FIRST50', discount: 500, type: 'fixed' },
};

// ─── Payment Method Card ───────────────────────────────────────────
const PaymentCard = ({ id, label, icon: Icon, selected, onSelect, children }) => (
  <div
    onClick={onSelect}
    className={`border rounded-xl p-4 cursor-pointer transition-all duration-300 ${
      selected
        ? 'border-[#8B5E3C] bg-[#8B5E3C]/10 shadow-[0_0_20px_rgba(139,94,60,0.15)]'
        : 'border-[#8B5E3C]/20 hover:border-[#8B5E3C]/40 bg-[#0a0503]/40'
    }`}
  >
    <div className="flex items-center gap-3">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${selected ? 'bg-[#8B5E3C]/30' : 'bg-[#1a0e05]'}`}
      >
        <Icon className={`w-5 h-5 ${selected ? 'text-[#C4A882]' : 'text-[#8B5E3C]'}`} />
      </div>
      <div className="flex-1">
        <span className={`font-semibold text-sm ${selected ? 'text-white' : 'text-[#C4A882]'}`}>
          {label}
        </span>
      </div>
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? 'border-[#8B5E3C] bg-[#8B5E3C]' : 'border-[#8B5E3C]/40'}`}
      >
        {selected && <Check className="w-3 h-3 text-white" />}
      </div>
    </div>
    <AnimatePresence>
      {selected && children && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="pt-4 mt-3 border-t border-[#8B5E3C]/20">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// ─── Form Section ──────────────────────────────────────────────────
const FormSection = ({ title, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="space-y-5"
  >
    <h2 className="text-2xl font-bold text-white">{title}</h2>
    {children}
  </motion.div>
);

// ─── Order Summary Component ───────────────────────────────────────
function OrderSummaryContent({
  cartItems,
  subtotal,
  totalTickets,
  discount,
  total,
  appliedPromo,
  promoCode,
  setPromoCode,
  promoError,
  applyPromo,
  removePromo,
}) {
  return (
    <>
      <h2 className="text-xl font-bold text-white mb-5">Order Summary</h2>

      {/* Items */}
      <div className="space-y-3 mb-5">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-3 pb-3 border-b border-[#8B5E3C]/10">
            <img
              src={item.eventImage}
              alt={item.eventTitle}
              className="w-10 h-10 rounded-lg object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{item.eventTitle}</p>
              <p className="text-[#C4A882]/70 text-xs">
                {item.ticketType} x {item.quantity}
              </p>
            </div>
            <p className="text-white font-semibold text-sm">
              Rs {(item.price * item.quantity).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      {/* Breakdown */}
      <div className="space-y-2">
        <div className="flex justify-between text-[#C4A882] text-sm">
          <span>Subtotal ({totalTickets} tickets)</span>
          <span className="text-white font-medium">Rs {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-[#C4A882] text-sm">
          <span>Service Fee</span>
          <span className="text-white font-medium">Rs {SERVICE_FEE.toLocaleString()}</span>
        </div>
        {appliedPromo && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex justify-between text-green-400 text-sm"
          >
            <span className="flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              {appliedPromo.code}
              <button onClick={removePromo} className="text-[#C4A882]/50 hover:text-red-400 ml-1">
                <X className="w-3 h-3" />
              </button>
            </span>
            <span>- Rs {discount.toLocaleString()}</span>
          </motion.div>
        )}
      </div>

      <div className="h-px bg-[#8B5E3C]/20 my-4" />

      <div className="flex justify-between items-center mb-5">
        <span className="text-white font-bold text-lg">Total</span>
        <span className="text-[#D4A574] font-black text-2xl">Rs {total.toLocaleString()}</span>
      </div>

      {/* Promo */}
      <div className="mb-4">
        <label className="text-[#C4A882] text-xs mb-2 block">Promo Code</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
            placeholder="Enter code"
            className="flex-1 bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-3 py-2 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 uppercase"
          />
          <button
            onClick={applyPromo}
            className="px-4 py-2 rounded-xl border border-[#8B5E3C]/40 text-[#C4A882] hover:bg-[#8B5E3C]/10 text-sm font-semibold transition-all"
          >
            Apply
          </button>
        </div>
        {promoError && <p className="text-red-400 text-xs mt-1">{promoError}</p>}
      </div>

      {/* Security */}
      <div className="flex items-center justify-center gap-2 text-[#C4A882]/60 text-xs pt-4 border-t border-[#8B5E3C]/20">
        <ShieldCheck className="w-4 h-4" />
        100% Secure Payment &bull; SSL Encrypted
      </div>
    </>
  );
}

// ─── Main Component ────────────────────────────────────────────────
export default function CheckoutPageClient() {
  const navigate = useNavigate(); // ✅ Changed from useRouter
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);
  const [paymentProof, setPaymentProof] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    control,
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'card',
      terms: undefined,
    },
  });

  const paymentMethod = watch('paymentMethod');

  useEffect(() => {
    const saved = localStorage.getItem('bazm_cart');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) setCartItems(parsed);
      } catch {
        // keep initial
      }
    }
    setTimeout(() => setLoading(false), 500);
  }, []);

  const { subtotal, totalTickets, discount, total } = useMemo(() => {
    const sub = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tickets = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    let disc = 0;
    if (appliedPromo) {
      if (appliedPromo.type === 'percent') disc = Math.round((sub * appliedPromo.discount) / 100);
      else disc = appliedPromo.discount;
      disc = Math.min(disc, sub);
    }
    return {
      subtotal: sub,
      totalTickets: tickets,
      discount: disc,
      total: sub - disc + SERVICE_FEE,
    };
  }, [cartItems, appliedPromo]);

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

  const onSubmit = async (data) => {
    console.log('Checkout Data:', {
      ...data,
      cart: cartItems,
      total,
      paymentProof: paymentProof?.name || null,
    });
    await new Promise((resolve) => setTimeout(resolve, 2000));
    localStorage.removeItem('bazm_cart');
    // ✅ Changed router.push to navigate
    navigate('/order-success');
  };

  const isEmpty = cartItems.length === 0;

  if (loading) {
    return (
      <div className="bg-[#0a0503] min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-[#8B5E3C] animate-spin" />
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="bg-[#0a0503] min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 text-[#8B5E3C]/40 mx-auto mb-4" />
          <h1 className="text-3xl font-black text-white mb-2">Your cart is empty</h1>
          <p className="text-[#C4A882]/60 mb-6">Add some tickets before checking out</p>
          <Link
            to="/events" // ✅ Changed href to to
            // ✅ Changed bg-linear-to-r to bg-gradient-to-r
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold hover:shadow-[0_10px_40px_rgba(139,94,60,0.5)] transition-all"
          >
            Browse Events <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0a0503] min-h-screen text-white font-sans selection:bg-[#8B5E3C] selection:text-white overflow-x-hidden">
      <ParticleOverlay />
      <Navbar />

      <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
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
          <span className="text-[#C4A882]">Checkout</span>
        </nav>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-2"
        >
          {/* ✅ Changed bg-linear-to-r to bg-gradient-to-r */}
          <span className="bg-gradient-to-r from-[#8B5E3C] to-[#C4A882] bg-clip-text text-transparent">
            Secure Checkout
          </span>
        </motion.h1>
        <p className="text-[#C4A882] text-sm mb-10">Complete your purchase in just a few steps</p>

        {/* Mobile Summary Accordion */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setMobileSummaryOpen(!mobileSummaryOpen)}
            className="w-full bg-[#1a0e05]/60 border border-[#8B5E3C]/30 rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#8B5E3C]" />
              <span className="text-white font-bold">View Order</span>
              <span className="text-[#D4A574] font-bold">Rs {total.toLocaleString()}</span>
            </div>
            {mobileSummaryOpen ? (
              <ChevronUp className="w-5 h-5 text-[#C4A882]" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#C4A882]" />
            )}
          </button>
          <AnimatePresence>
            {mobileSummaryOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <OrderSummaryContent
                  cartItems={cartItems}
                  subtotal={subtotal}
                  totalTickets={totalTickets}
                  discount={discount}
                  total={total}
                  appliedPromo={appliedPromo}
                  promoCode={promoCode}
                  setPromoCode={setPromoCode}
                  promoError={promoError}
                  applyPromo={applyPromo}
                  removePromo={() => setAppliedPromo(null)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* ─── LEFT: Checkout Form ────────────────────────── */}
          <div className="lg:col-span-2 space-y-10">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
              {/* Contact Information */}
              <FormSection title="Contact Details" delay={0}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                      Full Name *
                    </label>
                    <input
                      {...register('fullName')}
                      placeholder="Your full name"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.fullName && (
                      <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                      Email *
                    </label>
                    <input
                      {...register('email')}
                      type="email"
                      placeholder="you@example.com"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                      Phone *
                    </label>
                    <input
                      {...register('phone')}
                      type="tel"
                      placeholder="+92 300 1234567"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.phone && (
                      <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                      CNIC (Optional)
                    </label>
                    <input
                      {...register('cnic')}
                      placeholder="XXXXX-XXXXXXX-X"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.cnic && (
                      <p className="text-red-400 text-xs mt-1">{errors.cnic.message}</p>
                    )}
                  </div>
                </div>
              </FormSection>

              {/* Ticket Information */}
              <FormSection title="Ticket Information" delay={0.1}>
                <p className="text-[#C4A882]/70 text-sm mb-4">
                  Tickets will be sent to your email and WhatsApp
                </p>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 bg-[#0a0503]/40 border border-[#8B5E3C]/10 rounded-xl p-3"
                    >
                      <img
                        src={item.eventImage}
                        alt={item.eventTitle}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-semibold truncate">
                          {item.eventTitle}
                        </p>
                        <p className="text-[#C4A882]/70 text-xs">
                          {item.ticketType} x {item.quantity}
                        </p>
                      </div>
                      <p className="text-[#D4A574] font-bold text-sm">
                        Rs {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </FormSection>

              {/* Payment Method */}
              <FormSection title="Select Payment Method" delay={0.2}>
                <div className="space-y-3">
                  <Controller
                    name="paymentMethod"
                    control={control}
                    render={({ field }) => (
                      <>
                        <PaymentCard
                          id="card"
                          label="Credit / Debit Card"
                          icon={CreditCard}
                          selected={field.value === 'card'}
                          onSelect={() => field.onChange('card')}
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="sm:col-span-2">
                              <label className="text-[#C4A882] text-xs font-medium mb-1 block">
                                Card Number
                              </label>
                              <input
                                {...register('cardNumber')}
                                placeholder="XXXX XXXX XXXX XXXX"
                                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                              />
                            </div>
                            <div>
                              <label className="text-[#C4A882] text-xs font-medium mb-1 block">
                                Expiry (MM/YY)
                              </label>
                              <input
                                {...register('cardExpiry')}
                                placeholder="MM/YY"
                                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                              />
                            </div>
                            <div>
                              <label className="text-[#C4A882] text-xs font-medium mb-1 block">
                                CVV
                              </label>
                              <input
                                {...register('cardCvv')}
                                type="password"
                                placeholder="123"
                                maxLength={3}
                                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <label className="text-[#C4A882] text-xs font-medium mb-1 block">
                                Name on Card
                              </label>
                              <input
                                {...register('cardName')}
                                placeholder="As shown on card"
                                className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                              />
                            </div>
                          </div>
                        </PaymentCard>

                        <PaymentCard
                          id="jazzcash"
                          label="JazzCash"
                          icon={Smartphone}
                          selected={field.value === 'jazzcash'}
                          onSelect={() => field.onChange('jazzcash')}
                        >
                          <p className="text-[#C4A882] text-sm">
                            You will be redirected to JazzCash to complete payment.
                          </p>
                        </PaymentCard>

                        <PaymentCard
                          id="easypaisa"
                          label="Easypaisa"
                          icon={Wallet}
                          selected={field.value === 'easypaisa'}
                          onSelect={() => field.onChange('easypaisa')}
                        >
                          <p className="text-[#C4A882] text-sm">
                            You will be redirected to Easypaisa to complete payment.
                          </p>
                        </PaymentCard>

                        <PaymentCard
                          id="bank"
                          label="Bank Transfer"
                          icon={Landmark}
                          selected={field.value === 'bank'}
                          onSelect={() => field.onChange('bank')}
                        >
                          <div className="space-y-3">
                            <div className="bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl p-4">
                              <p className="text-white font-semibold text-sm">Meezan Bank</p>
                              <p className="text-[#C4A882] text-sm mt-1">
                                Account: Bazm.inn Pvt Ltd
                              </p>
                              <p className="text-[#C4A882] text-sm">
                                IBAN: PK00MEZN0000000000000000
                              </p>
                            </div>
                            <div>
                              <label className="text-[#C4A882] text-xs font-medium mb-2 block">
                                Upload Payment Screenshot
                              </label>
                              <div className="border-2 border-dashed border-[#8B5E3C]/30 rounded-xl p-4 text-center cursor-pointer hover:border-[#8B5E3C]/60 transition-colors">
                                {paymentProof ? (
                                  <div className="relative inline-block">
                                    <img
                                      src={URL.createObjectURL(paymentProof)}
                                      alt="Proof"
                                      className="max-h-32 rounded-lg"
                                    />
                                    <button
                                      onClick={() => setPaymentProof(null)}
                                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#8B5E3C] text-white flex items-center justify-center"
                                    >
                                      <X className="w-3 h-3" />
                                    </button>
                                  </div>
                                ) : (
                                  <>
                                    <Upload className="w-6 h-6 text-[#8B5E3C] mx-auto mb-2" />
                                    <p className="text-[#C4A882] text-sm">
                                      Click to upload screenshot
                                    </p>
                                  </>
                                )}
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => setPaymentProof(e.target.files?.[0] || null)}
                                  className="hidden"
                                />
                              </div>
                            </div>
                          </div>
                        </PaymentCard>
                      </>
                    )}
                  />
                  {errors.paymentMethod && (
                    <p className="text-red-400 text-xs mt-1">{errors.paymentMethod.message}</p>
                  )}
                </div>
              </FormSection>

              {/* Billing Address */}
              <FormSection title="Billing Address" delay={0.3}>
                <div className="space-y-4">
                  <div>
                    <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                      Address Line 1 *
                    </label>
                    <input
                      {...register('address')}
                      placeholder="Street address, apartment, etc."
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.address && (
                      <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                        City *
                      </label>
                      <select
                        {...register('city')}
                        className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none appearance-none"
                      >
                        <option value="" className="bg-[#1a0e05]">
                          Select City
                        </option>
                        {CITIES.map((c) => (
                          <option key={c} value={c} className="bg-[#1a0e05]">
                            {c}
                          </option>
                        ))}
                      </select>
                      {errors.city && (
                        <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-[#C4A882] text-sm font-semibold mb-2 block">
                        Postal Code
                      </label>
                      <input
                        {...register('postalCode')}
                        placeholder="54000"
                        className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                      />
                    </div>
                  </div>
                </div>
              </FormSection>

              {/* Terms */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    {...register('terms')}
                    type="checkbox"
                    className="mt-1 w-4 h-4 rounded border-[#8B5E3C]/40 bg-[#0a0503]/60 text-[#8B5E3C] focus:ring-[#8B5E3C] focus:ring-offset-0"
                  />
                  <span className="text-[#C4A882]/80 text-sm">
                    I agree to the {/* ✅ Changed href to to */}
                    <Link
                      to="/terms"
                      className="text-[#C4A882] hover:text-white underline transition-colors"
                    >
                      Terms & Conditions
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/refund"
                      className="text-[#C4A882] hover:text-white underline transition-colors"
                    >
                      Refund Policy
                    </Link>
                  </span>
                </label>
                {errors.terms && (
                  <p className="text-red-400 text-xs mt-1">{errors.terms.message}</p>
                )}
              </motion.div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileTap={{ scale: 0.98 }}
                // ✅ Changed bg-linear-to-r to bg-gradient-to-r
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-lg transition-all duration-500 shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_20px_60px_rgba(139,94,60,0.6)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Pay Now — Rs {total.toLocaleString()}
                  </>
                )}
              </motion.button>
            </form>
          </div>

          {/* ─── RIGHT: Order Summary (Desktop) ───────────── */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-32">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/30 rounded-2xl p-6 h-fit"
              >
                <OrderSummaryContent
                  cartItems={cartItems}
                  subtotal={subtotal}
                  totalTickets={totalTickets}
                  discount={discount}
                  total={total}
                  appliedPromo={appliedPromo}
                  promoCode={promoCode}
                  setPromoCode={setPromoCode}
                  promoError={promoError}
                  applyPromo={applyPromo}
                  removePromo={() => setAppliedPromo(null)}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
