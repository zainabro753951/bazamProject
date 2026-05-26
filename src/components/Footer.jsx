import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

import { Link } from 'react-router-dom';

const footerLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'FAQs', to: '/faqs' },
  { label: 'Terms & Conditions', to: '/terms' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Refund Policy', to: '/refund' },
];

const socialLinks = [
  { icon: FaFacebook, label: 'Facebook', href: 'https://facebook.com/bazminn' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com/bazminn' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com/bazminn' },
  { icon: FaYoutube, label: 'YouTube', href: 'https://youtube.com/bazminn' },
];

const Footer = () => {
  return (
    <footer className="relative z-10 bg-[#1a0e05] border-t border-[#8B5E3C]/20">
      <div className="max-w-[1440px] mx-auto px-3 xs:px-4 sm:px-5 md:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-linear-to-r from-[#8B5E3C] to-[#6B4226] flex items-center justify-center shadow-[0_4px_20px_rgba(139,94,60,0.4)]">
                <span className="text-white font-black text-base">B</span>
              </div>
              <span className="text-white font-black text-xl tracking-tight">
                Bazm<span className="text-[#C4A882]">.inn</span>
              </span>
            </Link>
            <p className="text-[#C4A882]/60 text-sm leading-relaxed mb-6 max-w-xs">
              Pakistan&apos;s premier platform for discovering and booking unforgettable events,
              concerts, workshops, and experiences.
            </p>
            {/* Contact Info */}
            <div className="space-y-2">
              <a
                href="mailto:hello@bazm.inn"
                className="flex items-center gap-2 text-[#C4A882]/70 text-sm hover:text-[#C4A882] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8B5E3C]" />
                hello@bazm.inn
              </a>
              <a
                href="tel:+923001234567"
                className="flex items-center gap-2 text-[#C4A882]/70 text-sm hover:text-[#C4A882] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#8B5E3C]" />
                +92 300 123 4567
              </a>
              <div className="flex items-center gap-2 text-[#C4A882]/70 text-sm">
                <MapPin className="w-4 h-4 text-[#8B5E3C] shrink-0" />
                Karachi, Pakistan
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[#C4A882]/60 text-sm hover:text-[#C4A882] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Categories
            </h4>
            <ul className="space-y-3">
              {['Concerts', 'Workshops', 'Comedy', 'Sports', 'Theater', 'Art'].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/events?category=${cat.toLowerCase()}`}
                    className="text-[#C4A882]/60 text-sm hover:text-[#C4A882] transition-colors duration-300"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Cities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Cities</h4>
            <ul className="space-y-3">
              {['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan'].map(
                (city) => (
                  <li key={city}>
                    <Link
                      to={`/events?city=${city.toLowerCase()}`}
                      className="text-[#C4A882]/60 text-sm hover:text-[#C4A882] transition-colors duration-300"
                    >
                      {city}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[#8B5E3C]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#C4A882]/50 text-xs sm:text-sm text-center sm:text-left">
            © 2026 Bazm.inn. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 flex items-center justify-center text-[#C4A882]/60 hover:text-white hover:bg-[#8B5E3C]/20 hover:border-[#8B5E3C]/40 transition-all duration-300"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
