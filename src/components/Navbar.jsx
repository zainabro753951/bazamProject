import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, ShoppingCart, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = ['Events', 'Workshops', 'Venues', 'List Your Event'];
const cities = ['Select City', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'];
const categories = ['Select Category', 'Concerts', 'Workshops', 'Comedy', 'Sports', 'Theater'];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount] = useState(2);
  const [selectedCity, setSelectedCity] = useState('Select City');
  const [selectedCategory, setSelectedCategory] = useState('Select Category');
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleExploreClick = () => {
    const eventsSection = document.getElementById('events');
    if (eventsSection) {
      eventsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0a0503]/90 backdrop-blur-2xl border-b border-[#8B5E3C]/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] flex items-center justify-center shadow-[0_4px_20px_rgba(139,94,60,0.4)]">
                <span className="text-white font-black text-sm sm:text-base">B</span>
              </div>
              <span className="text-white font-black text-lg sm:text-xl tracking-tight">
                Bazm<span className="text-[#C4A882]">.inn</span>
              </span>
            </Link>

            {/* Desktop: City + Category Dropdowns */}
            <div className="hidden lg:flex items-center gap-3 ml-6">
              {/* City Dropdown */}
              <div className="relative group">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="appearance-none bg-[#1a0e05]/60 border border-[#8B5E3C]/30 rounded-full px-4 py-2 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] focus:outline-none transition-all duration-300 cursor-pointer hover:bg-[#1a0e05]/80"
                >
                  {cities.map((city) => (
                    <option key={city} value={city} className="bg-[#1a0e05] text-[#C4A882]">
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>

              {/* Category Dropdown */}
              <div className="relative group">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="appearance-none bg-[#1a0e05]/60 border border-[#8B5E3C]/30 rounded-full px-4 py-2 pr-10 text-[#C4A882] text-sm focus:border-[#8B5E3C] focus:outline-none transition-all duration-300 cursor-pointer hover:bg-[#1a0e05]/80"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#1a0e05] text-[#C4A882]">
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B5E3C] pointer-events-none" />
              </div>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 ml-auto">
              {navItems.map((item) => (
                <Link
                  key={item}
                  to={
                    item === 'Events'
                      ? '/events'
                      : item === 'Workshops'
                        ? '/workshops'
                        : item === 'Venues'
                          ? '/venues'
                          : '/list-event'
                  }
                  className="relative px-3 lg:px-4 py-2 text-sm font-medium text-[#C4A882] hover:text-white transition-colors duration-300 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#8B5E3C] group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </Link>
              ))}
            </div>

            {/* Right Side: Cart + Auth + CTA */}
            <div className="flex items-center gap-2 sm:gap-3 ml-2 sm:ml-4">
              {/* Cart Icon */}
              <Link
                to="/cart"
                className="relative p-2 text-[#C4A882] hover:text-white transition-colors duration-300"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8B5E3C] rounded-full text-[10px] font-bold text-white flex items-center justify-center shadow-[0_2px_8px_rgba(139,94,60,0.5)]">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Sign In */}
              <Link
                to="/login"
                className="hidden sm:block px-4 py-2 text-sm font-medium text-[#C4A882] hover:text-white transition-colors duration-300"
              >
                Sign In
              </Link>

              {/* Get Tickets CTA */}
              <button
                onClick={handleExploreClick}
                className="hidden sm:block px-4 sm:px-5 py-2 rounded-full bg-linear-to-r from-[#8B5E3C] to-[#6B4226] text-white text-sm font-bold shadow-[0_4px_20px_rgba(139,94,60,0.4)] hover:shadow-[0_8px_30px_rgba(139,94,60,0.6)] hover:scale-105 transition-all duration-300"
              >
                Get Tickets
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-2 text-[#C4A882] hover:text-white transition-colors"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Radial reveal background */}
            <motion.div
              initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
              animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
              exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[#0a0503]/98 backdrop-blur-2xl"
            />

            {/* Floating orbs decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#8B5E3C]/10 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-40 right-10 w-40 h-40 rounded-full bg-[#6B4226]/10 blur-3xl"
              />
            </div>

            {/* Mobile Menu Content */}
            <div className="relative z-10 flex flex-col h-full pt-24 pb-8 px-6">
              {/* Mobile City + Category Selectors */}
              <div className="flex flex-col gap-3 mb-8">
                <div className="relative">
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full appearance-none bg-[#1a0e05]/60 border border-[#8B5E3C]/30 rounded-xl px-4 py-3 pr-10 text-[#C4A882] focus:border-[#8B5E3C] focus:outline-none"
                  >
                    {cities.map((city) => (
                      <option key={city} value={city} className="bg-[#1a0e05]">
                        {city}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B5E3C] pointer-events-none" />
                </div>
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full appearance-none bg-[#1a0e05]/60 border border-[#8B5E3C]/30 rounded-xl px-4 py-3 pr-10 text-[#C4A882] focus:border-[#8B5E3C] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#1a0e05]">
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B5E3C] pointer-events-none" />
                </div>
              </div>

              {/* Nav Links */}
              <div className="flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
                  >
                    <Link
                      to={
                        item === 'Events'
                          ? '/events'
                          : item === 'Workshops'
                            ? '/workshops'
                            : item === 'Venues'
                              ? '/venues'
                              : '/list-event'
                      }
                      className="block py-3 text-2xl font-bold text-[#C4A882] hover:text-white transition-colors duration-300 border-b border-[#8B5E3C]/10"
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-auto"
              >
                <button
                  onClick={() => {
                    handleExploreClick();
                    setMenuOpen(false);
                  }}
                  className="w-full py-4 rounded-2xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] text-white font-bold text-lg shadow-[0_10px_40px_rgba(139,94,60,0.4)]"
                >
                  Get Tickets
                </button>
                <Link
                  to="/login"
                  className="block text-center mt-4 text-[#C4A882] hover:text-white transition-colors"
                >
                  Sign In
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
