import { motion } from 'framer-motion';
import { useState } from 'react';

const categoryList = ['All', 'Concerts', 'Workshops', 'Comedy', 'Sports', 'Theater', 'Art'];

const Categories = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative z-10 py-8 sm:py-10 bg-[#0a0503]">
      <div className="max-w-[1440px] mx-auto px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categoryList.map((category) => (
            <motion.button
              key={category}
              variants={itemVariants}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`shrink-0 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-[#8B5E3C] text-white shadow-[0_4px_20px_rgba(139,94,60,0.4)]'
                  : 'bg-[#1a0e05]/60 border border-[#8B5E3C]/30 text-[#C4A882] hover:bg-[#1a0e05]/80 hover:border-[#8B5E3C]/50'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Categories;
