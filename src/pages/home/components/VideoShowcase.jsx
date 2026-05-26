import { motion } from 'framer-motion';
import { Play, Volume2 } from 'lucide-react';

const VideoShowcase = () => {
  return (
    <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-[#0a0503]">
      <div className="max-w-[1440px] mx-auto px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#8B5E3C]/15 border border-[#8B5E3C]/30 text-[#C4A882] text-xs sm:text-sm font-medium mb-4">
            Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Watch the <span className="text-[#C4A882]">Magic</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-[#8B5E3C]/20 shadow-[0_20px_60px_rgba(139,94,60,0.2)]"
        >
          <div className="relative aspect-video bg-[#1a0e05]">
            <img
              src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80"
              alt="Event video thumbnail"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-[#0a0503]/40 flex items-center justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#8B5E3C]/90 backdrop-blur-sm flex items-center justify-center shadow-[0_10px_40px_rgba(139,94,60,0.5)] hover:bg-[#8B5E3C] transition-colors"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1" fill="white" />
              </motion.button>
            </div>
            {/* Video Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 py-3 sm:py-4 bg-linear-to-t from-[#0a0503]/90 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-white text-xs sm:text-sm font-medium">
                  Live Events Highlight
                </span>
              </div>
              <button className="text-white/70 hover:text-white transition-colors">
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoShowcase;
