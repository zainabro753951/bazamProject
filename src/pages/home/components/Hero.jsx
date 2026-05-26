import ImageHeroBackground from '@/components/ImageHeroBackground';
import { useGSAP } from '@gsap/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { useRef } from 'react';
gsap.registerPlugin(useGSAP);

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-badge', { y: 40, opacity: 0, duration: 1, delay: 0.2 })
        .from(
          '.hero-title',
          { y: 100, opacity: 0, stagger: 0.12, duration: 1.4, ease: 'power4.out' },
          '-=0.6'
        )
        .from('.hero-subtitle', { y: 50, opacity: 0, duration: 1.2 }, '-=0.8')
        .from(
          '.hero-cta',
          { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: 'back.out(1.7)' },
          '-=0.7'
        )
        .from('.hero-search', { y: 30, opacity: 0, duration: 1 }, '-=0.7')
        .from('.hero-stats', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8 }, '-=0.6');
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20 xs:pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-10 xs:pb-16 sm:pb-20 md:pb-20 overflow-hidden"
    >
      <ImageHeroBackground />
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 w-full max-w-6xl mx-auto px-3 xs:px-4 sm:px-5 md:px-6 text-center"
      >
        <div className="hero-badge inline-flex items-center gap-2 xs:gap-3 px-3 xs:px-4 sm:px-5 py-1.5 xs:py-2 sm:py-2.5 rounded-full bg-[#1a0e05]/50 border border-[#8B5E3C]/30 backdrop-blur-xl mb-4 xs:mb-6 sm:mb-8 shadow-[0_0_20px_rgba(139,94,60,0.15)]">
          <span className="relative flex h-2.5 w-2.5 xs:h-3 xs:w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5E3C] opacity-75" />
            <span className="relative inline-flex rounded-full h-full w-full bg-[#8B5E3C]" />
          </span>
          <span className="xs:text-[10px] sm:text-sm font-bold tracking-widest uppercase text-[#C4A882]">
            Live Events Coming to Your City
          </span>
        </div>

        <h1 className="hero-title text-[2rem] xs:text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.85] font-jameel py-2 xs:py-4 sm:py-6 md:py-9">
          <span className="bg-linear-to-r from-[#8B5E3C] via-[#C4A882] to-[#D4A574] bg-clip-text text-transparent">
            تخلیق سے پہچان
          </span>
        </h1>
        <h1 className="hero-title text-[2rem] xs:text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-[0.85] text-white font-jameel">
          تک
        </h1>

        <p className="hero-subtitle text-[#C4A882] text-sm xs:text-base sm:text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed mt-4 xs:mt-6 sm:mt-8 font-light px-2">
          A cozy community space built for creativity, connection, and culture —
          <span className="text-[#D4A574] font-semibold">
            {' '}
            featuring workshops, events, art, music{' '}
          </span>
          and now, freshly brewed coffee.
        </p>

        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-2 xs:gap-3 sm:gap-4 pt-4 xs:pt-6 sm:pt-10">
          <button className="group relative w-full sm:w-auto px-6 xs:px-8 sm:px-10 py-3 xs:py-4 sm:py-5 rounded-2xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-sm xs:text-base sm:text-lg transition-all duration-500 shadow-[0_10px_40px_rgba(139,94,60,0.4)] hover:shadow-[0_20px_60px_rgba(139,94,60,0.6)] overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore Events
              <svg
                className="w-4 h-4 xs:w-5 xs:h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-[#D4A574] to-[#8B5E3C] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          </button>
          <button className="w-full sm:w-auto px-6 xs:px-8 sm:px-10 py-3 xs:py-4 sm:py-5 rounded-2xl border border-[#8B5E3C]/40 bg-[#1a0e05]/60 hover:bg-[#8B5E3C]/10 text-[#C4A882] font-semibold text-sm xs:text-base sm:text-lg backdrop-blur-xl transition-all duration-400 flex items-center justify-center gap-2 group">
            <svg
              className="w-4 h-4 xs:w-5 xs:h-5 group-hover:scale-110 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Watch Trailer
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
