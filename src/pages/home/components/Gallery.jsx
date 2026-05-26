import { motion } from 'framer-motion';

const galleryImages = [
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
  'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&q=80',
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80',
  'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80',
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&q=80',
];

const Gallery = () => {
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
            Memories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Event <span className="text-[#C4A882]">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-2xl ${
                i === 0 || i === 3 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full h-40 sm:h-56 object-cover hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0a0503]/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
