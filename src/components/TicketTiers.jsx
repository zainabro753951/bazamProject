import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TicketTiers = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });
  const tiers = [
    {
      name: 'General',
      price: 'Rs. 2,500',
      features: ['Standard Entry', 'General Seating', 'Digital Ticket', 'Event Updates'],
      popular: false,
      linear: 'from-[#6B4226] to-[#3f200e]',
    },
    {
      name: 'VIP',
      price: 'Rs. 8,500',
      features: [
        'Priority Entry',
        'VIP Lounge Access',
        'Premium Seating',
        'Meet & Greet',
        'Free Merchandise',
        'Complimentary Drinks',
      ],
      popular: true,
      linear: 'from-[#8B5E3C] to-[#D4A574]',
    },
    {
      name: 'Platinum',
      price: 'Rs. 15,000',
      features: [
        'Backstage Access',
        'Private Box',
        'Artist Interaction',
        'All VIP Perks',
        'Lifetime Memories',
        'Photo Opportunity',
      ],
      popular: false,
      linear: 'from-[#D4A574] to-[#C4A882]',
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
            Choose Your{' '}
            <span className="bg-linear-to-r from-[#8B5E3C] to-[#D4A574] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-[#8B5E3C] mt-1 xs:mt-2 text-sm xs:text-base sm:text-lg">
            Premium packages for every music lover
          </p>
        </motion.div>
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-3 gap-3 xs:gap-5 sm:gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-2xl xs:rounded-3xl p-5 xs:p-6 sm:p-8 border transition-all duration-500 ${tier.popular ? 'bg-linear-to-b from-[#8B5E3C]/20 to-[#0a0503] border-[#8B5E3C]/50 shadow-[0_0_50px_rgba(139,94,60,0.3)] sm:scale-105' : 'bg-[#1a0e05]/80 border-[#8B5E3C]/15 hover:border-[#8B5E3C]/40 hover:shadow-[0_0_30px_rgba(139,94,60,0.15)]'}`}
            >
              {tier.popular && (
                <div className="absolute -top-3 xs:-top-4 left-1/2 -translate-x-1/2 px-4 xs:px-6 py-1 xs:py-1.5 rounded-full bg-linear-to-r from-[#8B5E3C] to-[#D4A574] text-white text-[10px] xs:text-xs sm:text-sm font-bold shadow-lg whitespace-nowrap">
                  Most Popular
                </div>
              )}
              <div
                className={`w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 rounded-xl xs:rounded-2xl bg-linear-to-br ${tier.linear} flex items-center justify-center mb-3 xs:mb-4 sm:mb-6 shadow-lg`}
              >
                <svg
                  className="w-5 h-5 xs:w-6 xs:h-6 sm:w-7 sm:h-7 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                  />
                </svg>
              </div>
              <h3 className="text-lg xs:text-xl sm:text-2xl font-bold text-white mb-1 xs:mb-2">
                {tier.name}
              </h3>
              <div className="text-2xl xs:text-3xl sm:text-4xl font-black bg-linear-to-r from-white to-[#C4A882] bg-clip-text text-transparent mb-3 xs:mb-4 sm:mb-6">
                {tier.price}
              </div>
              <ul className="space-y-2 xs:space-y-3 mb-5 xs:mb-6 sm:mb-8">
                {tier.features.map((feature, fi) => (
                  <li key={fi} className="flex items-center gap-2 xs:gap-3 text-[#C4A882]">
                    <svg
                      className="w-4 h-4 xs:w-5 xs:h-5 text-[#8B5E3C] shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-xs xs:text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2.5 xs:py-3 sm:py-4 rounded-xl font-bold text-sm xs:text-base sm:text-lg transition-all duration-500 ${tier.popular ? 'bg-linear-to-r from-[#8B5E3C] to-[#6B4226] hover:from-[#A07850] hover:to-[#8B5E3C] text-white shadow-[0_0_30px_rgba(139,94,60,0.4)]' : 'border border-[#8B5E3C]/40 text-[#C4A882] hover:bg-[#8B5E3C]/10'}`}
              >
                {tier.popular ? 'Get VIP Access' : 'Select Plan'}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TicketTiers;
