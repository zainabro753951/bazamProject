import StatCard from '@/components/ui/StatCard';
import { eventsData, topEventsData } from '@/data/mockData';
import { motion } from 'framer-motion';
import { Calendar, Star, Ticket, Users } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const attendanceData = [
  { name: 'Week 1', expected: 500, actual: 420 },
  { name: 'Week 2', expected: 600, actual: 580 },
  { name: 'Week 3', expected: 450, actual: 390 },
  { name: 'Week 4', expected: 700, actual: 650 },
];

export default function EventAnalytics() {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a0e05] border border-[#8B5E3C]/30 rounded-lg p-3 shadow-xl">
          <p className="text-sm text-[#C4A882] mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Event Analytics</h2>
        <p className="text-sm text-[#C4A882] mt-1">Performance metrics for all events</p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard title="Total Events" value={eventsData.length} icon={Calendar} delay={0} />
        <StatCard title="Total Attendees" value="2,450" icon={Users} delay={0.1} />
        <StatCard title="Tickets Sold" value="1,890" icon={Ticket} delay={0.2} />
        <StatCard title="Avg Rating" value="4.6" icon={Star} delay={0.3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Top Events by Tickets</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topEventsData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(139, 94, 60, 0.15)"
                  horizontal={false}
                />
                <XAxis type="number" stroke="#8B5E3C" fontSize={12} tickLine={false} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#8B5E3C"
                  fontSize={11}
                  tickLine={false}
                  width={120}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="tickets" fill="#8B5E3C" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Attendance vs Expected</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.15)" />
                <XAxis dataKey="name" stroke="#8B5E3C" fontSize={12} tickLine={false} />
                <YAxis stroke="#8B5E3C" fontSize={12} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="expected"
                  stackId="1"
                  stroke="#8B5E3C"
                  fill="#8B5E3C"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stackId="1"
                  stroke="#C4A882"
                  fill="#C4A882"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Event Performance</h3>
        <div className="space-y-3">
          {eventsData.map((event, i) => {
            const percentage = Math.round((event.ticketsSold / event.totalTickets) * 100);
            return (
              <div key={event.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#D4A574]">{event.title}</span>
                  <span className="text-xs text-[#C4A882]">
                    {event.ticketsSold} / {event.totalTickets} ({percentage}%)
                  </span>
                </div>
                <div className="w-full h-2 bg-[#0a0503] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor:
                        percentage > 80 ? '#22c55e' : percentage > 50 ? '#8B5E3C' : '#f59e0b',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
