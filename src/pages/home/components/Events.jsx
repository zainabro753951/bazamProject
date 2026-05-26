import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, SearchX, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const eventsData = [
  {
    id: 1,
    title: 'Coke Studio Live Karachi',
    date: 'June 15, 2026',
    time: '8:00 PM',
    venue: 'National Stadium',
    city: 'Karachi',
    price_from: 2500,
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&q=80',
    category: 'Concerts',
    slug: 'coke-studio-live-karachi',
  },
  {
    id: 2,
    title: 'Lahore Food Festival 2026',
    date: 'June 22, 2026',
    time: '4:00 PM',
    venue: 'Gulberg Arena',
    city: 'Lahore',
    price_from: 800,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    category: 'Concerts',
    slug: 'lahore-food-festival-2026',
  },
  {
    id: 3,
    title: 'Stand-Up Comedy Night',
    date: 'July 5, 2026',
    time: '9:00 PM',
    venue: 'The Comedy Club',
    city: 'Karachi',
    price_from: 1500,
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&q=80',
    category: 'Comedy',
    slug: 'stand-up-comedy-night',
  },
  {
    id: 4,
    title: 'Islamabad Tech Summit',
    date: 'July 12, 2026',
    time: '10:00 AM',
    venue: 'Convention Center',
    city: 'Islamabad',
    price_from: 3000,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
    category: 'Workshops',
    slug: 'islamabad-tech-summit',
  },
  {
    id: 5,
    title: 'Sufi Night with Abida Parveen',
    date: 'July 20, 2026',
    time: '8:30 PM',
    venue: 'Expo Center',
    city: 'Lahore',
    price_from: 3500,
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80',
    category: 'Concerts',
    slug: 'sufi-night-abida-parveen',
  },
  {
    id: 6,
    title: 'Cricket Match: PSL Final',
    date: 'August 3, 2026',
    time: '7:00 PM',
    venue: 'Gaddafi Stadium',
    city: 'Lahore',
    price_from: 1500,
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80',
    category: 'Sports',
    slug: 'psl-final-2026',
  },
  {
    id: 7,
    title: 'Theater: Romeo & Juliet',
    date: 'August 10, 2026',
    time: '6:00 PM',
    venue: 'Arts Council',
    city: 'Karachi',
    price_from: 1200,
    image: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80',
    category: 'Theater',
    slug: 'romeo-juliet-theater',
  },
  {
    id: 8,
    title: 'Art Exhibition: Colors of Pakistan',
    date: 'August 18, 2026',
    time: '11:00 AM',
    venue: 'VM Art Gallery',
    city: 'Karachi',
    price_from: 500,
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80',
    category: 'Art',
    slug: 'art-exhibition-colors-pakistan',
  },
];

const Events = () => {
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#8B5E3C]/15 border border-[#8B5E3C]/30 text-[#C4A882] text-xs sm:text-sm font-medium mb-4">
            Upcoming Events
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Discover <span className="text-[#C4A882]">Events</span>
          </h2>
          <p className="mt-3 text-[#C4A882]/70 text-sm sm:text-base max-w-xl mx-auto">
            Find the best concerts, festivals, and experiences happening near you
          </p>
        </motion.div>

        {/* Events Grid */}
        {eventsData.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6"
          >
            {eventsData.map((event) => (
              <motion.div
                key={event.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group bg-[#1a0e05]/60 backdrop-blur-xl border border-[#8B5E3C]/20 rounded-2xl overflow-hidden hover:border-[#8B5E3C]/40 hover:shadow-[0_20px_60px_rgba(139,94,60,0.3)] transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-44 sm:h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#1a0e05] via-transparent to-transparent" />
                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#8B5E3C]/90 backdrop-blur-sm text-white text-xs font-semibold">
                    {event.category}
                  </span>
                  {/* City Badge */}
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#0a0503]/80 backdrop-blur-sm text-[#C4A882] text-xs font-medium flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {event.city}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="text-white font-bold text-base sm:text-lg leading-tight mb-3 group-hover:text-[#C4A882] transition-colors duration-300 line-clamp-2">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <Calendar className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <Clock className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#C4A882]/70 text-xs sm:text-sm">
                      <MapPin className="w-4 h-4 shrink-0 text-[#8B5E3C]" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#8B5E3C]/10">
                    <div>
                      <span className="text-[#C4A882]/50 text-xs">From</span>
                      <p className="text-white font-bold text-lg">
                        Rs {event.price_from.toLocaleString()}
                      </p>
                    </div>
                    <Link
                      to={`/event/${event.slug}`}
                      className="px-4 sm:px-5 py-2 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] text-white text-sm font-bold hover:shadow-[0_8px_25px_rgba(139,94,60,0.5)] hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
                    >
                      <Ticket className="w-4 h-4" />
                      Get Tickets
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
            <h3 className="text-xl font-bold text-white mb-2">No events found</h3>
            <p className="text-[#C4A882]/60">Try adjusting your filters or check back later</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Events;
