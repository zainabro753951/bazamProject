import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Eye, RefreshCw, Mail, DollarSign, CreditCard, Clock } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import Modal from '../../components/ui/Modal'
import { recentOrders } from '../../data/mockData'
import { formatCurrency, formatDate } from '../../utils/format'
import toast from 'react-hot-toast'

export default function OrdersList() {
  const [orders, setOrders] = useState(recentOrders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [viewModal, setViewModal] = useState({ open: false, order: null })

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = !searchQuery || o.id.toLowerCase().includes(searchQuery.toLowerCase()) || o.customer.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !statusFilter || o.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [orders, searchQuery, statusFilter])

  const handleRefund = (order) => {
    setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: 'refunded' } : o))
    toast.success(`Refund processed for ${order.id}`)
  }

  const handleResend = (order) => {
    toast.success(`Tickets resent for ${order.id}`)
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'paid': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'pending': return 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
      case 'failed': return 'bg-red-500/15 text-red-400 border border-red-500/30'
      case 'refunded': return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const getStatusDot = (status) => {
    switch (status) {
      case 'paid': return 'bg-emerald-400'
      case 'pending': return 'bg-amber-400'
      case 'failed': return 'bg-red-400'
      case 'refunded': return 'bg-gray-400'
      default: return 'bg-gray-400'
    }
  }

  const columns = [
    {
      accessorKey: 'id',
      header: 'Order ID',
      cell: ({ row }) => (
        <div>
          <p className="font-mono text-xs text-[#D4A574] font-semibold">{row.original.id}</p>
          <p className="text-[10px] text-[#8B5E3C] mt-0.5">{formatDate(row.original.date)}</p>
        </div>
      ),
    },
    {
      accessorKey: 'customer',
      header: 'Customer',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-medium text-white">{row.original.customer}</p>
          <p className="text-xs text-[#8B5E3C]">{row.original.event}</p>
        </div>
      ),
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <DollarSign size={13} className="text-[#8B5E3C]" />
          <span className="text-sm font-semibold text-[#D4A574]">{formatCurrency(row.original.amount)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'method',
      header: 'Payment',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <CreditCard size={13} className="text-[#8B5E3C]" />
          <span className="text-xs text-[#C4A882] bg-[#8B5E3C]/15 px-2 py-1 rounded-lg border border-[#8B5E3C]/25">{row.original.method}</span>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${getStatusStyle(row.original.status)}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${getStatusDot(row.original.status)}`} />
          {row.original.status.charAt(0).toUpperCase() + row.original.status.slice(1)}
        </span>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button onClick={() => setViewModal({ open: true, order: row.original })} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="View"><Eye size={14} /></button>
          {row.original.status === 'paid' && (
            <button onClick={() => handleRefund(row.original)} className="p-2 rounded-lg bg-amber-500/15 text-amber-400 hover:bg-amber-500/30 border border-amber-500/25 transition-all" title="Refund"><RefreshCw size={14} /></button>
          )}
          <button onClick={() => handleResend(row.original)} className="p-2 rounded-lg bg-blue-500/15 text-blue-400 hover:bg-blue-500/30 border border-blue-500/25 transition-all" title="Resend"><Mail size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Orders Management</h2>
        <p className="text-sm text-[#8B5E3C] mt-1">View and manage all customer orders</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
            <input type="text" placeholder="Search orders by ID or customer..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] text-sm focus:border-[#8B5E3C] outline-none">
            <option value="" className="bg-[#1a0e05]">All Status</option>
            <option value="paid" className="bg-[#1a0e05]">Paid</option>
            <option value="pending" className="bg-[#1a0e05]">Pending</option>
            <option value="failed" className="bg-[#1a0e05]">Failed</option>
            <option value="refunded" className="bg-[#1a0e05]">Refunded</option>
          </select>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredOrders} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false, order: null })} title={`Order ${viewModal.order?.id}`} size="lg">
        {viewModal.order && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-card p-4 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium mb-1">Customer</p>
                <p className="text-sm font-semibold text-white">{viewModal.order.customer}</p>
              </div>
              <div className="glass-card p-4 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium mb-1">Amount</p>
                <p className="text-sm font-semibold text-[#D4A574]">{formatCurrency(viewModal.order.amount)}</p>
              </div>
              <div className="glass-card p-4 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium mb-1">Payment Method</p>
                <p className="text-sm font-semibold text-white">{viewModal.order.method}</p>
              </div>
              <div className="glass-card p-4 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium mb-1">Date</p>
                <p className="text-sm font-semibold text-white">{formatDate(viewModal.order.date)}</p>
              </div>
            </div>
            <div className="glass-card p-4 border border-[#8B5E3C]/20">
              <p className="text-xs text-[#8B5E3C] font-medium mb-1">Event</p>
              <p className="text-sm font-semibold text-white">{viewModal.order.event}</p>
            </div>
            <div className="flex gap-2 pt-2">
              {viewModal.order.status === 'paid' && (
                <button onClick={() => { handleRefund(viewModal.order); setViewModal({ open: false, order: null }) }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/15 text-red-400 hover:bg-red-500/30 border border-red-500/25 text-sm font-semibold transition-all">
                  <RefreshCw size={14} /> Refund
                </button>
              )}
              <button onClick={() => { handleResend(viewModal.order); setViewModal({ open: false, order: null }) }} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 border border-[#8B5E3C]/25 text-sm font-semibold transition-all">
                <Mail size={14} /> Resend Tickets
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
