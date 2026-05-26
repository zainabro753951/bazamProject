import { motion } from 'framer-motion';
import { Calendar, Clock, GraduationCap, MapPin, SearchX, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const workshopsData = [
  {
    id: 101,
    title: 'Digital Marketing Masterclass',
    date: 'June 28, 2026',
    time: '2:00 PM - 6:00 PM',
    venue: 'NIC Karachi',
    city: 'Karachi',
    price_from: 5000,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    category: 'Workshops',
    slug: 'digital-marketing-masterclass',
  },
  {
    id: 102,
    title: 'Pottery & Clay Art Workshop',
    date: 'July 8, 2026',
    time: '11:00 AM - 3:00 PM',
    venue: 'TDF MagnifiScience',
    city: 'Karachi',
    price_from: 2500,
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80',
    category: 'Workshops',
    slug: 'pottery-clay-art-workshop',
  },
  {
    id: 103,
    title: 'Photography Essentials Course',
    date: 'July 15, 2026',
    time: '10:00 AM - 4:00 PM',
    venue: 'LUMS Campus',
    city: 'Lahore',
    price_from: 4000,
    image: 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&q=80',
    category: 'Workshops',
    slug: 'photography-essentials-course',
  },
  {
    id: 104,
    title: 'Calligraphy & Arabic Script',
    date: 'July 25, 2026',
    time: '3:00 PM - 7:00 PM',
    venue: 'Lok Virsa Museum',
    city: 'Islamabad',
    price_from: 2000,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80',
    category: 'Workshops',
    slug: 'calligraphy-arabic-script',
  },
];

const Workshops = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative z-10 py-12 sm:py-16 lg:py-20 bg-[#0a0503]">
      <div className="max-w-[1440px] mx-auto px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8B5E3C]/15 border border-[#8B5E3C]/30 text-[#C4A882] text-xs sm:text-sm font-medium mb-4">
            <GraduationCap className="w-4 h-4" />
            Learn Something New
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Workshops & <span className="text-[#C4A882]">Classes</span>
          </h2>
          <p className="mt-3 text-[#C4A882]/70 text-sm sm:text-base max-w-xl mx-auto">
            Hands-on learning experiences led by industry experts and creative professionals
          </p>
        </motion.div>

        {/* Workshops Grid */}
        {workshopsData.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
          >
            {workshopsData.map((workshop) => (
              <motion.div
                key={workshop.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl overflow-hidden hover:border-[#8B5E3C]/40 hover:shadow-[0_20px_60px_rgba(139,94,60,0.3)] transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#1a0e05] via-transparent to-transparent" />
                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#A07850]/90 backdrop-blur-sm text-white text-xs font-semibold">
                    {workshop.category}
                  </span>
                  {/* City Badge */}
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0a0503]/80 backdrop-blur-sm text-[#C4A882] text-xs font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {workshop.city}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-white font-bold text-base sm:text-lg leading-tight mb-3 group-hover:text-[#C4A882] transition-colors duration-300 line-clamp-2">
                    {workshop.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <Calendar className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span>{workshop.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <Clock className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span>{workshop.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <MapPin className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span className="truncate">{workshop.venue}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#8B5E3C]/10">
                    <div>
                      <span className="text-[#C4A882]/50 text-xs">From</span>
                      <p className="text-white font-bold text-lg">
                        Rs {workshop.price_from.toLocaleString()}
                      </p>
                    </div>
                    <Link
                      to={`/event/${workshop.slug}`}
                      className="px-4 sm:px-5 py-2 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] text-white text-sm font-bold hover:shadow-[0_8px_25px_rgba(139,94,60,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
                    >
                      <Ticket className="w-4 h-4" />
                      Register
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <SearchX className="w-16 h-16 text-[#8B5E3C]/40 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No workshops found</h3>
            <p className="text-[#C4A882]/60">Check back soon for new learning opportunities</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Workshops;
