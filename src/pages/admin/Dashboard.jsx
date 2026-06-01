import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  ShoppingBag, 
  Calendar, 
  Users,
  Plus,
  FileText,
  ArrowRight
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import StatCard from '../../components/ui/StatCard'
import DataTable from '../../components/ui/DataTable'
import { 
  statsData, 
  salesChartData, 
  topEventsData, 
  recentOrders 
} from '../../data/mockData'
import { formatCurrency, formatDate } from '../../utils/format'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const COLORS = ['#8B5E3C', '#6B4226', '#C4A882', '#D4A574', '#A0522D']

export default function Dashboard() {
  const navigate = useNavigate()

  const orderColumns = [
    { accessorKey: 'id', header: 'Order ID', cell: ({ row }) => (
      <span className="font-mono text-xs text-[#D4A574]">{row.original.id}</span>
    )},
    { accessorKey: 'customer', header: 'Customer' },
    { accessorKey: 'event', header: 'Event' },
    { accessorKey: 'amount', header: 'Amount', cell: ({ row }) => formatCurrency(row.original.amount) },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => {
      const status = row.original.status
      return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          status === 'paid' ? 'badge-green' :
          status === 'pending' ? 'badge-yellow' :
          status === 'failed' ? 'badge-red' :
          'badge-gray'
        }`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      )
    }},
    { accessorKey: 'date', header: 'Date', cell: ({ row }) => formatDate(row.original.date) },
  ]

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
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <p className="text-sm text-[#C4A882] mt-1">Welcome back! Here is what is happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate('/admin/events/create')}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Plus size={16} />
            Add Event
          </button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(statsData.totalRevenue)}
          icon={TrendingUp}
          change={statsData.revenueGrowth}
          changeType="positive"
          delay={0}
        />
        <StatCard
          title="Total Orders"
          value={statsData.totalOrders.toLocaleString()}
          icon={ShoppingBag}
          change={statsData.ordersGrowth}
          changeType="positive"
          delay={0.1}
        />
        <StatCard
          title="Active Events"
          value={statsData.activeEvents}
          icon={Calendar}
          change={statsData.eventsGrowth}
          changeType="negative"
          delay={0.2}
        />
        <StatCard
          title="Total Users"
          value={statsData.totalUsers.toLocaleString()}
          icon={Users}
          change={statsData.usersGrowth}
          changeType="positive"
          delay={0.3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Revenue Overview</h3>
            <span className="text-xs text-[#8B5E3C]">Last 30 Days</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.15)" />
                <XAxis 
                  dataKey="name" 
                  stroke="#8B5E3C" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="#8B5E3C" 
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(value) => `Rs ${value / 1000}K`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8B5E3C" 
                  strokeWidth={2}
                  dot={{ fill: '#8B5E3C', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#D4A574' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="orders" 
                  stroke="#C4A882" 
                  strokeWidth={2}
                  dot={{ fill: '#C4A882', strokeWidth: 2, r: 3 }}
                  yAxisId={1}
                  hide
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Top Events</h3>
            <span className="text-xs text-[#8B5E3C]">By Tickets Sold</span>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topEventsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.15)" horizontal={false} />
                <XAxis 
                  type="number" 
                  stroke="#8B5E3C" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  type="category" 
                  dataKey="name" 
                  stroke="#8B5E3C" 
                  fontSize={11}
                  tickLine={false}
                  width={100}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="tickets" fill="#8B5E3C" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Recent Orders</h3>
          <button 
            onClick={() => navigate('/admin/orders')}
            className="flex items-center gap-1 text-sm text-[#8B5E3C] hover:text-[#D4A574] transition-colors"
          >
            View All <ArrowRight size={14} />
          </button>
        </div>
        <DataTable 
          data={recentOrders} 
          columns={orderColumns}
          enableSearch={false}
          enableExport={false}
          pageSizeOptions={[5, 10]}
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-5"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Add Event', icon: Plus, path: '/admin/events/create', color: '#8B5E3C' },
            { label: 'Add Workshop', icon: Calendar, path: '/admin/workshops/create', color: '#6B4226' },
            { label: 'View Reports', icon: FileText, path: '/admin/reports/sales', color: '#C4A882' },
            { label: 'Manage Users', icon: Users, path: '/admin/users', color: '#D4A574' },
          ].map((action) => (
            <button
              key={action.label}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-[#0a0503]/40 border border-[#8B5E3C]/10 hover:border-[#8B5E3C]/30 hover:bg-[#8B5E3C]/5 transition-all duration-200"
            >
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${action.color}20` }}
              >
                <action.icon size={20} style={{ color: action.color }} />
              </div>
              <span className="text-xs font-medium text-[#C4A882]">{action.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
