import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

export default function StatCard({
  title,
  value,
  icon: Icon,
  change,
  changeType = 'positive',
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass-card p-5 hover:border-[#8B5E3C]/40 transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[#C4A882] mb-1">{title}</p>
          <p className="text-3xl font-black text-white">{value}</p>
          {change !== undefined && (
            <div
              className={`flex items-center gap-1 mt-2 text-xs font-medium ${
                changeType === 'positive' ? 'text-green-400' : 'text-red-400'
              }`}
            >
              {changeType === 'positive' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>
                {change > 0 ? '+' : ''}
                {change}% vs last month
              </span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 rounded-xl bg-[#8B5E3C]/20 flex items-center justify-center">
          <Icon size={24} className="text-[#D4A574]" />
        </div>
      </div>
    </motion.div>
  );
}
