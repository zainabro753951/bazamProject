import DataTable from '@/components/ui/DataTable';
import StatCard from '@/components/ui/StatCard';
import { revenueByCategory, salesChartData, salesReportData } from '@/data/mockData';
import { formatCurrency } from '@/utils/format';
import { motion } from 'framer-motion';
import { Calendar, Download, Percent, ShoppingCart, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const COLORS = ['#8B5E3C', '#6B4226', '#C4A882', '#D4A574', '#A0522D'];

export default function SalesReport() {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const totalRevenue = salesReportData.reduce((sum, s) => sum + s.revenue, 0);
  const totalOrders = salesReportData.reduce((sum, s) => sum + s.tickets, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  const handleExport = () => {
    toast.success('Sales report exported to CSV');
  };

  const columns = [
    { accessorKey: 'event', header: 'Event' },
    { accessorKey: 'tickets', header: 'Tickets Sold' },
    {
      accessorKey: 'revenue',
      header: 'Revenue',
      cell: ({ row }) => formatCurrency(row.original.revenue),
    },
    {
      accessorKey: 'avgPrice',
      header: 'Avg Price',
      cell: ({ row }) => formatCurrency(row.original.avgPrice),
    },
    { accessorKey: 'date', header: 'Date' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a0e05] border border-[#8B5E3C]/30 rounded-lg p-3 shadow-xl">
          <p className="text-sm text-[#C4A882] mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
              {entry.name}: {entry.name === 'revenue' ? formatCurrency(entry.value) : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-white">Sales Report</h2>
          <p className="text-sm text-[#C4A882] mt-1">Revenue analytics and sales performance</p>
        </div>
        <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm">
          <Download size={16} /> Export CSV
        </button>
      </motion.div>

      {/* Date Range */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-4"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-[#8B5E3C]" />
            <span className="text-sm text-[#C4A882]">Date Range:</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="date"
              value={dateRange.from}
              onChange={(e) => setDateRange((prev) => ({ ...prev, from: e.target.value }))}
              className="input-brown text-sm"
            />
            <span className="text-[#8B5E3C]">to</span>
            <input
              type="date"
              value={dateRange.to}
              onChange={(e) => setDateRange((prev) => ({ ...prev, to: e.target.value }))}
              className="input-brown text-sm"
            />
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={TrendingUp}
          delay={0.1}
        />
        <StatCard
          title="Avg Order Value"
          value={formatCurrency(Math.round(avgOrderValue))}
          icon={ShoppingCart}
          delay={0.2}
        />
        <StatCard title="Conversion Rate" value="3.2%" icon={Percent} delay={0.3} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-5"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Revenue by Day</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.15)" />
                <XAxis dataKey="name" stroke="#8B5E3C" fontSize={12} tickLine={false} />
                <YAxis
                  stroke="#8B5E3C"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `Rs ${v / 1000}K`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8B5E3C"
                  strokeWidth={2}
                  dot={{ fill: '#8B5E3C', r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Revenue by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {revenueByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => <span className="text-[#C4A882] text-xs">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Top Events Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Top Events by Revenue</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesReportData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.15)" />
              <XAxis dataKey="event" stroke="#8B5E3C" fontSize={11} tickLine={false} />
              <YAxis
                stroke="#8B5E3C"
                fontSize={12}
                tickLine={false}
                tickFormatter={(v) => `Rs ${v / 1000}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" fill="#8B5E3C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Detailed Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-lg font-semibold text-white mb-4">Detailed Sales</h3>
        <DataTable data={salesReportData} columns={columns} enableSearch={false} />
      </motion.div>
    </div>
  );
}
