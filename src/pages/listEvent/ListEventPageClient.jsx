// ✅ REMOVE "use client" - Not needed in Vite (all components are client-side by default)

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Landmark,
  Loader2,
  Plus,
  ShieldCheck,
  Tag,
  TrendingUp,
  Upload,
  User,
  X,
  Zap,
} from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'; // ✅ Changed imports
import { z } from 'zod';
import Footer from '../../components/Footer';
import Navbar from '../../components/Navbar';
import ParticleOverlay from '../../components/ParticleOverlay';

// ─── Zod Schema ────────────────────────────────────────────────────
const ticketTierSchema = z.object({
  name: z.string().min(2, 'Tier name is required'),
  price: z.coerce.number().min(1, 'Price must be at least Rs 1'),
  quantity: z.coerce.number().min(1, 'Quantity must be at least 1').max(10000, 'Max 10,000'),
});

const schema = z.object({
  organizerName: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().regex(/^\+92[0-9]{10}$/, 'Phone must be +92XXXXXXXXXX'),
  organization: z.string().optional(),
  eventTitle: z.string().min(10, 'Title must be at least 10 characters'),
  category: z.string().min(1, 'Please select a category'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  eventDate: z.string().min(1, 'Please select a date'),
  startTime: z.string().min(1, 'Please select start time'),
  endTime: z.string().min(1, 'Please select end time'),
  venueName: z.string().min(3, 'Venue name is required'),
  city: z.string().min(1, 'Please select a city'),
  address: z.string().min(10, 'Address must be at least 10 characters'),
  ticketTiers: z.array(ticketTierSchema).min(1, 'At least one ticket tier is required'),
  accountTitle: z.string().min(3, 'Account title is required'),
  iban: z
    .string()
    .regex(/^PK[0-9]{2}[A-Z0-9]{4}[0-9]{16}$/, 'Invalid IBAN format (PKXX...24 chars)'),
  bankName: z.string().min(2, 'Bank name is required'),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms' }),
  }),
});

// ─── Dummy Data ────────────────────────────────────────────────────
const CATEGORIES = ['Concert', 'Workshop', 'Comedy', 'Sports', 'Theater', 'Exhibition'];
const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta', 'Hyderabad'];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Massive Reach',
    desc: 'Connect with thousands of attendees actively searching for events like yours across Pakistan.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    desc: 'Bank-grade encryption for all transactions. Instant payouts to your account after each sale.',
  },
  {
    icon: Zap,
    title: 'Easy Dashboard',
    desc: 'Real-time analytics, ticket sales tracking, and attendee management in one clean interface.',
  },
  {
    icon: CreditCard,
    title: 'Zero Listing Fees',
    desc: 'No upfront costs. We only take a small commission when tickets actually sell.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Submit Details',
    desc: 'Fill out the form with your event info and ticket tiers.',
  },
  {
    num: '02',
    title: 'Get Approved',
    desc: 'Our team reviews your submission within 24-48 hours.',
  },
  {
    num: '03',
    title: 'Start Selling',
    desc: 'Your event goes live. Attendees can buy tickets instantly.',
  },
];

const FAQS = [
  {
    q: 'How long does approval take?',
    a: 'Most events are reviewed and approved within 24-48 hours. Featured or large-scale events may take up to 72 hours for additional verification.',
  },
  {
    q: 'What are the fees?',
    a: 'Zero listing fee. We charge a flat 10% commission only on tickets that actually sell. No hidden charges, no monthly subscriptions.',
  },
  {
    q: 'How do I get paid?',
    a: 'Payouts are processed directly to your provided bank account (IBAN) within 3-5 business days after your event concludes.',
  },
  {
    q: 'Can I edit my event after submission?',
    a: 'Yes! You can edit event details, pricing, and availability anytime through your organizer dashboard before the event starts.',
  },
  {
    q: 'What if my event is cancelled?',
    a: 'We support full refunds to all ticket buyers. A small processing fee may apply depending on the cancellation timeline.',
  },
];

// ─── FAQ Accordion Item ────────────────────────────────────────────
const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#8B5E3C]/20">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-white font-semibold text-base group-hover:text-[#C4A882] transition-colors pr-4">
          {question}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5 text-[#8B5E3C] shrink-0" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[#C4A882]/80 text-sm leading-relaxed pb-5">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── File Upload Preview Component ─────────────────────────────────
const FileUploadPreview = ({ value, onChange, error }) => {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);

  const handleFile = useCallback(
    (file) => {
      onChange(file);
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
      } else {
        setPreview(null);
      }
    },
    [onChange]
  );

  return (
    <div>
      <label className="text-[#C4A882] text-sm font-medium mb-2 block">Event Banner *</label>
      <div
        onClick={() => inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
          error
            ? 'border-red-500/50 bg-red-500/5'
            : 'border-[#8B5E3C]/30 hover:border-[#8B5E3C]/60 bg-[#0a0503]/40'
        }`}
      >
        {preview ? (
          <div className="relative inline-block">
            <img src={preview} alt="Preview" className="max-h-48 rounded-lg object-cover mx-auto" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleFile(null);
                if (inputRef.current) inputRef.current.value = '';
              }}
              className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#8B5E3C] text-white flex items-center justify-center hover:bg-[#6B4226] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <Upload className="w-8 h-8 text-[#8B5E3C]" />
            <p className="text-[#C4A882] text-sm">Click to upload event banner</p>
            <p className="text-[#C4A882]/50 text-xs">PNG, JPG up to 5MB</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFile(e.target.files?.[0] || null)}
          className="hidden"
        />
      </div>
      {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
  );
};

// ─── Ticket Tier Field ─────────────────────────────────────────────
const TicketTierField = ({ index, register, errors, remove, total }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
    className="bg-[#0a0503]/40 border border-[#8B5E3C]/20 rounded-xl p-4 space-y-3"
  >
    <div className="flex items-center justify-between">
      <span className="text-[#8B5E3C] text-xs font-bold uppercase tracking-wider">
        Tier {index + 1}
      </span>
      {total > 1 && (
        <button
          type="button"
          onClick={() => remove(index)}
          className="text-red-400/70 hover:text-red-400 text-sm flex items-center gap-1 transition-colors"
        >
          <X className="w-4 h-4" /> Remove
        </button>
      )}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <div>
        <input
          {...register(`ticketTiers.${index}.name`)}
          placeholder="Tier Name (e.g. Gold)"
          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
        />
        {errors?.ticketTiers?.[index]?.name && (
          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].name.message}</p>
        )}
      </div>
      <div>
        <input
          {...register(`ticketTiers.${index}.price`)}
          type="number"
          placeholder="Price (Rs)"
          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
        />
        {errors?.ticketTiers?.[index]?.price && (
          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].price.message}</p>
        )}
      </div>
      <div>
        <input
          {...register(`ticketTiers.${index}.quantity`)}
          type="number"
          placeholder="Quantity"
          className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-2.5 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
        />
        {errors?.ticketTiers?.[index]?.quantity && (
          <p className="text-red-400 text-xs mt-1">{errors.ticketTiers[index].quantity.message}</p>
        )}
      </div>
    </div>
  </motion.div>
);

// ─── Form Section Wrapper ──────────────────────────────────────────
const FormSection = ({ title, icon: Icon, children }) => (
  <div className="space-y-5">
    <div className="flex items-center gap-2 mb-2">
      <Icon className="w-5 h-5 text-[#8B5E3C]" />
      <h3 className="text-white font-bold text-lg">{title}</h3>
    </div>
    {children}
  </div>
);

// ─── Main Component ────────────────────────────────────────────────
export default function ListEventPageClient() {
  const navigate = useNavigate(); // ✅ Changed from useRouter
  const [bannerFile, setBannerFile] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      ticketTiers: [{ name: '', price: 0, quantity: 0 }],
      termsAccepted: undefined,
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'ticketTiers' });

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      // TODO: POST to your backend API
      console.log('Form Data:', { ...data, banner: bannerFile?.name || null });
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      setTimeout(() => {
        reset();
        setBannerFile(null);
        setSubmitSuccess(false);
        // ✅ Changed router.push to navigate
        navigate('/dashboard');
      }, 3000);
    } catch {
      setSubmitError('Something went wrong. Please try again.');
    }
  };

  const today = new Date().toISOString().split('T')[0];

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
            alt="Event listing"
            className="w-full h-full object-cover opacity-30 blur-sm scale-105"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <nav className="flex items-center justify-center gap-2 text-sm text-[#C4A882]/60 mb-4">
            {/* ✅ Changed href to to */}
            <Link to="/" className="hover:text-[#C4A882] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#C4A882]">List Your Event</span>
          </nav>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
              {/* ✅ Changed bg-linear-to-r to bg-gradient-to-r */}
              <span className="bg-gradient-to-r from-[#8B5E3C] via-[#C4A882] to-[#D4A574] bg-clip-text text-transparent">
                List Your Event on Bazm.inn
              </span>
            </h1>
            <p className="text-[#C4A882] text-base md:text-lg max-w-xl mx-auto">
              Reach thousands of attendees. Zero listing fees. Instant payouts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── Benefits Section ───────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white">Why List With Us?</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl p-6 hover:border-[#8B5E3C]/50 hover:shadow-[0_20px_60px_rgba(139,94,60,0.2)] transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-[#8B5E3C]/15 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-[#C4A882]" />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{benefit.title}</h3>
              <p className="text-[#C4A882]/80 text-sm leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── How It Works ─────────────────────────────────────────── */}
      <section className="py-16 bg-[#1a0e05]/30">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-white">3 Simple Steps</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-[#8B5E3C]/30" />
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-[#1a0e05]/60 border border-[#8B5E3C]/30 flex items-center justify-center mb-4 backdrop-blur-xl">
                  <span className="text-3xl font-black text-[#8B5E3C]">{step.num}</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-2">{step.title}</h3>
                <p className="text-[#C4A882]/70 text-sm max-w-xs mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Form Section ───────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl p-6 sm:p-10"
        >
          <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">
            Tell Us About Your Event
          </h2>

          {/* Success Modal */}
          <AnimatePresence>
            {submitSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mb-8 bg-[#8B5E3C]/15 border border-[#8B5E3C]/40 rounded-2xl p-6 text-center"
              >
                <CheckCircle2 className="w-12 h-12 text-[#8B5E3C] mx-auto mb-3" />
                <h3 className="text-white font-bold text-xl mb-1">Event Submitted!</h3>
                <p className="text-[#C4A882]">We&apos;ll review your event within 24 hours.</p>
              </motion.div>
            )}
          </AnimatePresence>

          {submitError && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <p className="text-red-400 text-sm">{submitError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* ─── Organizer Info ───────────────────────────────── */}
            <FormSection title="Organizer Information" icon={User}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Full Name *
                  </label>
                  <input
                    {...register('organizerName')}
                    placeholder="Your full name"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.organizerName && (
                    <p className="text-red-400 text-sm mt-1">{errors.organizerName.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">Email *</label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">Phone *</label>
                  <input
                    {...register('phone')}
                    type="tel"
                    placeholder="+923001234567"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.phone && (
                    <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Organization (Optional)
                  </label>
                  <input
                    {...register('organization')}
                    placeholder="Company or organization name"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                </div>
              </div>
            </FormSection>

            {/* ─── Event Info ─────────────────────────────────── */}
            <FormSection title="Event Details" icon={Calendar}>
              <div className="space-y-4">
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Event Title *
                  </label>
                  <input
                    {...register('eventTitle')}
                    placeholder="e.g. Coke Studio Live Karachi 2026"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.eventTitle && (
                    <p className="text-red-400 text-sm mt-1">{errors.eventTitle.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      Category *
                    </label>
                    <select
                      {...register('category')}
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none appearance-none"
                    >
                      <option value="" className="bg-[#1a0e05]">
                        Select Category
                      </option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c} className="bg-[#1a0e05]">
                          {c}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="text-red-400 text-sm mt-1">{errors.category.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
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
                      <p className="text-red-400 text-sm mt-1">{errors.city.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Description *
                  </label>
                  <textarea
                    {...register('description')}
                    rows={5}
                    placeholder="Tell us about your event, what attendees can expect, special guests, etc."
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 resize-none"
                  />
                  {errors.description && (
                    <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      Event Date *
                    </label>
                    <input
                      {...register('eventDate')}
                      type="date"
                      min={today}
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none [color-scheme:dark]"
                    />
                    {errors.eventDate && (
                      <p className="text-red-400 text-sm mt-1">{errors.eventDate.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      Start Time *
                    </label>
                    <input
                      {...register('startTime')}
                      type="time"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none [color-scheme:dark]"
                    />
                    {errors.startTime && (
                      <p className="text-red-400 text-sm mt-1">{errors.startTime.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      End Time *
                    </label>
                    <input
                      {...register('endTime')}
                      type="time"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none [color-scheme:dark]"
                    />
                    {errors.endTime && (
                      <p className="text-red-400 text-sm mt-1">{errors.endTime.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      Venue Name *
                    </label>
                    <input
                      {...register('venueName')}
                      placeholder="e.g. National Stadium"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                    />
                    {errors.venueName && (
                      <p className="text-red-400 text-sm mt-1">{errors.venueName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                      Full Address *
                    </label>
                    <textarea
                      {...register('address')}
                      rows={2}
                      placeholder="Complete venue address"
                      className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40 resize-none"
                    />
                    {errors.address && (
                      <p className="text-red-400 text-sm mt-1">{errors.address.message}</p>
                    )}
                  </div>
                </div>
              </div>
            </FormSection>

            {/* ─── Ticket Tiers ───────────────────────────────── */}
            <FormSection title="Ticket Tiers" icon={Tag}>
              <div className="space-y-3">
                <AnimatePresence>
                  {fields.map((field, index) => (
                    <TicketTierField
                      key={field.id}
                      index={index}
                      register={register}
                      errors={errors}
                      remove={remove}
                      total={fields.length}
                    />
                  ))}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => append({ name: '', price: 0, quantity: 0 })}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#8B5E3C]/40 text-[#C4A882] text-sm hover:bg-[#8B5E3C]/20 transition-all"
                >
                  <Plus className="w-4 h-4" /> Add Another Tier
                </button>
                {errors.ticketTiers?.root && (
                  <p className="text-red-400 text-sm">{errors.ticketTiers.root.message}</p>
                )}
              </div>
            </FormSection>

            {/* ─── Bank Details ───────────────────────────────── */}
            <FormSection title="Bank Details" icon={Landmark}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Account Title *
                  </label>
                  <input
                    {...register('accountTitle')}
                    placeholder="Account holder name"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.accountTitle && (
                    <p className="text-red-400 text-sm mt-1">{errors.accountTitle.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">IBAN *</label>
                  <input
                    {...register('iban')}
                    placeholder="PK00XXXX0000000000000000"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.iban && (
                    <p className="text-red-400 text-sm mt-1">{errors.iban.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[#C4A882] text-sm font-medium mb-1.5 block">
                    Bank Name *
                  </label>
                  <input
                    {...register('bankName')}
                    placeholder="e.g. HBL, UBL"
                    className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-xl px-4 py-3 text-white text-sm focus:border-[#8B5E3C] outline-none placeholder:text-[#C4A882]/40"
                  />
                  {errors.bankName && (
                    <p className="text-red-400 text-sm mt-1">{errors.bankName.message}</p>
                  )}
                </div>
              </div>
            </FormSection>

            {/* ─── Media Upload ───────────────────────────────── */}
            <FormSection title="Event Media" icon={Upload}>
              <Controller
                name="termsAccepted"
                control={control}
                render={() => (
                  <FileUploadPreview
                    value={bannerFile}
                    onChange={setBannerFile}
                    error={
                      !bannerFile && errors.termsAccepted ? 'Banner image is required' : undefined
                    }
                  />
                )}
              />
            </FormSection>

            {/* ─── Terms ──────────────────────────────────────── */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  {...register('termsAccepted')}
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
                    to="/privacy"
                    className="text-[#C4A882] hover:text-white underline transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.termsAccepted && (
                <p className="text-red-400 text-sm mt-1">{errors.termsAccepted.message}</p>
              )}
            </div>

            {/* ─── Submit ─────────────────────────────────────── */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileTap={{ scale: 0.98 }}
              // ✅ Changed bg-linear-to-r to bg-gradient-to-r
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-base transition-all duration-300 shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_15px_50px_rgba(139,94,60,0.6)] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Submit Event for Review
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* ─── FAQ Section ────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Common Questions</h2>
          <p className="text-[#C4A882]/70">Everything you need to know about listing your event</p>
        </motion.div>
        <div className="bg-[#1a0e05]/40 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl p-6">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <FaqItem question={faq.q} answer={faq.a} />
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
