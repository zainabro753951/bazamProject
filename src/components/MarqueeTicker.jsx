import { motion } from 'motion/react';

const MarqueeTicker = () => {
  const items = [
    '🔥 Coke Studio Live',
    '🎵 Justin Bieber Tour',
    '🎭 Theater Night',
    '⚡ Rock Fusion Fest',
    '🌟 Comedy Club',
    '🎸 Jazz Evening',
    '💫 EDM Night',
  ];
  return (
    <div className="relative z-10 py-2 xs:py-3 sm:py-4 bg-linear-to-r from-[#8B5E3C]/10 via-[#6B4226]/10 to-[#D4A574]/10 border-y border-[#8B5E3C]/20 overflow-hidden">
      <motion.div
        animate={{ x: [0, -1500] }}
        transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
        className="flex gap-6 xs:gap-8 sm:gap-10 md:gap-12 whitespace-nowrap"
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-sm xs:text-base sm:text-lg font-bold text-[#C4A882] flex items-center gap-1 xs:gap-2"
          >
            <span className="w-1.5 h-1.5 xs:w-2 xs:h-2 rounded-full bg-[#8B5E3C] animate-pulse" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeTicker;
