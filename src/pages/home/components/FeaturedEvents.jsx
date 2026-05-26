import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';

const IMG_CONCERT1 = 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&q=80';
const IMG_CONCERT2 = 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80';
const IMG_CROWD = 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&q=80';
const IMG_FESTIVAL = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80';

const FeaturedEvents = () => {
  const events = useMemo(
    () => [
      {
        id: 1,
        title: 'Coke Studio Season 16 Live',
        date: 'AUG 24',
        venue: 'Karachi Expo Center',
        price: 'Rs. 2,500',
        tag: 'Selling Fast',
        image: IMG_CONCERT1,
        artist: 'Multiple Artists',
        linear: 'from-[#8B5E3C] to-[#6B4226]',
      },
      {
        id: 2,
        title: 'Justin Bieber Justice Tour',
        date: 'SEP 12',
        venue: 'Lahore Qaddafi Stadium',
        price: 'Rs. 8,500',
        tag: 'VIP Available',
        image: IMG_CONCERT2,
        artist: 'Justin Bieber',
        linear: 'from-[#6B4226] to-[#3f200e]',
      },
      {
        id: 3,
        title: 'The Comedy Club Stand-up Night',
        date: 'JUL 30',
        venue: 'Islamabad Arts Council',
        price: 'Rs. 1,200',
        tag: 'Limited',
        image: IMG_CROWD,
        artist: 'Top Comedians',
        linear: 'from-[#D4A574] to-[#8B5E3C]',
      },
      {
        id: 4,
        title: 'Rock Fusion Festival 2026',
        date: 'OCT 05',
        venue: 'Rawalpindi Stadium',
        price: 'Rs. 3,000',
        tag: 'Early Bird',
        image: IMG_FESTIVAL,
        artist: 'Rock Bands',
        linear: 'from-[#8B5E3C] to-[#D4A574]',
      },
    ],
    []
  );
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section ref={ref} className="py-12 xs:py-16 sm:py-20 md:py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col xs:flex-row items-start xs:items-center justify-between mb-8 xs:mb-10 sm:mb-14 gap-3"
        >
          <div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Upcoming{' '}
              <span className="bg-linear-to-r from-[#8B5E3C] to-[#D4A574] bg-clip-text text-transparent">
                Events
              </span>
            </h2>
            <p className="text-[#8B5E3C] mt-1 xs:mt-2 text-sm xs:text-base sm:text-lg">
              Don&apos;t miss out on these incredible experiences
            </p>
          </div>
          <div className="sm:flex xs:hidden gap-2 xs:gap-3">
            <button className="p-2 xs:p-3 rounded-full bg-[#1a0e05] border border-[#8B5E3C]/30 text-[#C4A882] hover:bg-[#8B5E3C]/20 hover:shadow-[0_0_20px_rgba(139,94,60,0.3)] transition-all">
              <svg
                className="w-5 h-5 xs:w-6 xs:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="p-2 xs:p-3 rounded-full bg-[#1a0e05] border border-[#8B5E3C]/30 text-[#C4A882] hover:bg-[#8B5E3C]/20 hover:shadow-[0_0_20px_rgba(139,94,60,0.3)] transition-all">
              <svg
                className="w-5 h-5 xs:w-6 xs:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </motion.div>
        <motion.div
          initial="hidden"
          animate={isInView ? 'show' : 'hidden'}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 xs:gap-4 sm:gap-5 md:gap-6"
        >
          {events.map((evt) => (
            <motion.div
              key={evt.id}
              variants={{
                hidden: { y: 60, opacity: 0, scale: 0.95 },
                show: { y: 0, opacity: 1, scale: 1 },
              }}
              onMouseEnter={() => setHoveredId(evt.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative rounded-2xl xs:rounded-3xl overflow-hidden bg-[#1a0e05] border border-[#8B5E3C]/15 hover:border-[#8B5E3C]/50 transition-all duration-700 shadow-xl hover:shadow-[0_25px_50px_rgba(139,94,60,0.35)]"
            >
              <div className="h-36 xs:h-44 sm:h-52 md:h-56 w-full relative overflow-hidden">
                <img
                  src={evt.image}
                  alt={evt.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0a0503] via-[#0a0503]/30 to-transparent" />
                <div
                  className={`absolute top-2 xs:top-3 sm:top-4 left-2 xs:left-3 sm:left-4 bg-linear-to-r ${evt.linear} backdrop-blur-md px-2 xs:px-3 sm:px-4 py-1 xs:py-1.5 rounded-full text-[10px] xs:text-xs font-bold text-white shadow-lg`}
                >
                  {evt.tag}
                </div>
                <AnimatePresence>
                  {hoveredId === evt.id && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 rounded-full bg-[#8B5E3C]/80 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(139,94,60,0.5)] cursor-pointer hover:scale-110 transition-transform">
                        <svg
                          className="w-6 h-6 xs:w-7 xs:h-7 sm:w-8 sm:h-8 text-white ml-0.5 sm:ml-1"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="p-3 xs:p-4 sm:p-5 space-y-2 xs:space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] xs:text-xs font-bold tracking-wider text-[#C4A882] uppercase bg-[#8B5E3C]/10 px-2 xs:px-3 py-0.5 xs:py-1 rounded-full">
                    {evt.date}
                  </span>
                  <span className="text-[10px] xs:text-xs font-medium text-[#8B5E3C] flex items-center gap-1 truncate max-w-[55%]">
                    <svg
                      className="w-2.5 h-2.5 xs:w-3 xs:h-3 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="truncate">{evt.venue}</span>
                  </span>
                </div>
                <div>
                  <h3 className="text-sm xs:text-base sm:text-lg font-bold text-white leading-tight group-hover:text-[#C4A882] transition-colors duration-300">
                    {evt.title}
                  </h3>
                  <p className="text-[#8B5E3C] text-[10px] xs:text-xs sm:text-sm mt-0.5 xs:mt-1">
                    {evt.artist}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 xs:pt-3 border-t border-[#8B5E3C]/10">
                  <span className="text-lg xs:text-xl sm:text-2xl font-black text-white">
                    {evt.price}
                  </span>
                  <button className="px-3 xs:px-4 sm:px-5 py-1.5 xs:py-2 sm:py-2.5 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white font-bold text-[10px] xs:text-xs sm:text-sm transition-all duration-300 shadow-[0_0_20px_rgba(139,94,60,0.3)] hover:shadow-[0_0_30px_rgba(139,94,60,0.5)]">
                    Book Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedEvents;
