import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
// ─── ASSET URLs (Concert 4K Images from Unsplash) ───
const IMG_HERO = 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1920&q=80';

import { motion } from 'framer-motion';

const NewsLetter = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <section
      ref={ref}
      className="py-12 xs:py-16 sm:py-20 md:py-24 relative z-10 px-3 xs:px-4 sm:px-5 md:px-6"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-5xl mx-auto rounded-3xl xs:rounded-4xl sm:rounded-[2.5rem] relative overflow-hidden border border-[#8B5E3C]/30 shadow-[0_0_60px_rgba(139,94,60,0.2)]"
      >
        <div className="absolute inset-0">
          <img src={IMG_HERO} alt="Concert" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-linear-to-r from-[#0a0503] via-[#1a0e05]/90 to-[#0a0503]" />
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 xs:w-48 xs:h-48 sm:w-96 sm:h-96 bg-[#8B5E3C] rounded-full blur-[60px] xs:blur-[100px] sm:blur-[150px] opacity-15 -translate-y-1/2 translate-x-1/2 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-24 h-24 xs:w-36 xs:h-36 sm:w-72 sm:h-72 bg-[#6B4226] rounded-full blur-2xl xs:blur-[80px] sm:blur-[120px] opacity-20 translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10 xs:p-5 sm:p-10 md:p-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5 xs:gap-8 sm:gap-10">
            <div className="text-center md:text-left">
              <h2 className="text-2xl xs:text-2xl sm:text-4xl md:text-5xl font-black text-white mb-2 xs:mb-3 sm:mb-4 tracking-tight">
                Never Miss a{' '}
                <span className="bg-linear-to-r from-[#8B5E3C] to-[#D4A574] bg-clip-text text-transparent">
                  Beat
                </span>
              </h2>
              <p className="text-[#C4A882] text-xs xs:text-base sm:text-lg max-w-md leading-relaxed">
                Subscribe to get early access, exclusive presales, and VIP upgrades delivered
                straight to your inbox.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col xs:flex-row w-full md:w-auto gap-2 xs:gap-3"
            >
              <div className="relative flex-1 md:w-80">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full xs:px-3 xs:py-2 sm:py-5 rounded-xl xs:rounded-2xl bg-[#0a0503]/60 border border-[#8B5E3C]/30 focus:border-[#8B5E3C] text-white placeholder-[#6B4226] sm:text-md xs:text-[13px] outline-none transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className=" xs:px-3 xs:py-2 sm:py-5 rounded-xl xs:rounded-2xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-sm xs:text-base transition-all duration-300 sm:text-md xs:text-[13px] whitespace-nowrap shadow-[0_0_25px_rgba(139,94,60,0.4)] hover:shadow-[0_0_35px_rgba(139,94,60,0.6)]"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsLetter;
