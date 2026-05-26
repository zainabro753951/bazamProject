import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const testimonials = [
    {
      name: 'Ahmed Khan',
      role: 'Music Enthusiast',
      text: 'The best concert experience of my life! VIP access was worth every penny. The stage setup was incredible!',
      avatar: '👤',
    },
    {
      name: 'Sara Ali',
      role: 'Event Planner',
      text: 'Seamless booking process and amazing customer support. TicketWala never disappoints with their events.',
      avatar: '👤',
    },
    {
      name: 'Hassan Raza',
      role: 'DJ & Producer',
      text: 'As an artist, I love how TicketWala promotes live music culture in Pakistan. The platform is world-class.',
      avatar: '👤',
    },
  ];

  return (
    <section
      ref={ref}
      className="py-12 xs:py-16 sm:py-20 md:py-24 relative z-10 px-3 xs:px-4 sm:px-5 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8 xs:mb-10 sm:mb-14"
        >
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Fan{' '}
            <span className="bg-linear-to-r from-[#8B5E3C] to-[#C4A882] bg-clip-text text-transparent">
              Stories
            </span>
          </h2>
          <p className="text-[#8B5E3C] mt-1 xs:mt-2 text-sm xs:text-base sm:text-lg">
            What our community says about us
          </p>
        </motion.div>
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 xs:gap-4 sm:gap-5 md:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -5 }}
              className="group relative rounded-2xl xs:rounded-3xl p-4 xs:p-6 sm:p-8 bg-[#1a0e05]/80 border border-[#8B5E3C]/15 hover:border-[#8B5E3C]/40 transition-all duration-500"
            >
              <div className="absolute -top-2 xs:-top-3 -left-2 xs:-left-3 text-4xl xs:text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                &ldquo;
              </div>
              <p className="text-[#C4A882] text-sm xs:text-base leading-relaxed mb-3 xs:mb-6 relative z-10">
                {t.text}
              </p>
              <div className="flex items-center gap-2 xs:gap-3 sm:gap-4">
                <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-12 sm:h-12 rounded-full bg-linear-to-br from-[#8B5E3C] to-[#6B4226] flex items-center justify-center text-sm xs:text-lg sm:text-xl shadow-lg">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white font-bold text-sm xs:text-base">{t.name}</div>
                  <div className="text-[#8B5E3C] text-[10px] xs:text-xs sm:text-sm">{t.role}</div>
                </div>
              </div>
              <div className="flex gap-0.5 xs:gap-1 mt-2 xs:mt-3 sm:mt-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg
                    key={s}
                    className="w-3 h-3 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 text-[#D4A574]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
