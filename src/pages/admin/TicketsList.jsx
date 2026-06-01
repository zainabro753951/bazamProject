import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, CheckCircle, XCircle, Mail, Download, Ticket, User, Clock, QrCode } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import { ticketsData } from '../../data/mockData'
import { formatDateTime } from '../../utils/format'
import toast from 'react-hot-toast'

export default function TicketsList() {
  const [tickets, setTickets] = useState(ticketsData)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchesSearch = !searchQuery || t.holder.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !statusFilter || t.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [tickets, searchQuery, statusFilter])

  const handleMarkUsed = (ticket) => {
    setTickets(prev => prev.map(t => t.id === ticket.id ? { ...t, status: 'used', checkInTime: new Date().toISOString() } : t))
    toast.success(`Ticket ${ticket.id} marked as used`)
  }

  const handleCancel = (ticket) => {
    setTickets(prev => prev.map(t => t.id === ticket.id ? { ...t, status: 'cancelled' } : t))
    toast.success(`Ticket ${ticket.id} cancelled`)
  }

  const handleExport = () => {
    toast.success('Tickets exported to CSV')
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'valid': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'used': return 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
      case 'cancelled': return 'bg-red-500/15 text-red-400 border border-red-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const getStatusDot = (status) => {
    switch (status) {
      case 'valid': return 'bg-emerald-400'
      case 'used': return 'bg-blue-400'
      case 'cancelled': return 'bg-red-400'
      default: return 'bg-gray-400'
    }
  }

  const columns = [
    {
      accessorKey: 'id',
      header: 'Ticket ID',
      cell: ({ row }) => (
        <div>
          <p className="font-mono text-xs text-[#D4A574] font-semibold">{row.original.id}</p>
          <p className="text-[10px] text-[#8B5E3C] mt-0.5">{row.original.type}</p>
        </div>
      ),
    },
    {
      accessorKey: 'event',
      header: 'Event',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Ticket size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574]">{row.original.event}</span>
        </div>
      ),
    },
    {
      accessorKey: 'holder',
      header: 'Holder',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <User size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-white">{row.original.holder}</span>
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
      accessorKey: 'checkInTime',
      header: 'Check-in',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-[#8B5E3C]" />
          <span className="text-xs text-[#C4A882]">{row.original.checkInTime ? formatDateTime(row.original.checkInTime) : '-'}</span>
        </div>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          {row.original.status === 'valid' && (
            <button onClick={() => handleMarkUsed(row.original)} className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/25 transition-all" title="Mark Used"><CheckCircle size={14} /></button>
          )}
          {row.original.status === 'valid' && (
            <button onClick={() => handleCancel(row.original)} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 border border-red-500/25 transition-all" title="Cancel"><XCircle size={14} /></button>
          )}
          <button onClick={() => toast.success('Ticket resent')} className="p-2 rounded-lg bg-blue-500/15 text-blue-400 hover:bg-blue-500/30 border border-blue-500/25 transition-all" title="Resend"><Mail size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Tickets Management</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage event tickets and check-ins</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 border border-[#8B5E3C]/25 text-sm font-semibold transition-all">
          <Download size={16} /> Export CSV
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
            <input type="text" placeholder="Search tickets by ID or holder..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] text-sm focus:border-[#8B5E3C] outline-none">
            <option value="" className="bg-[#1a0e05]">All Status</option>
            <option value="valid" className="bg-[#1a0e05]">Valid</option>
            <option value="used" className="bg-[#1a0e05]">Used</option>
            <option value="cancelled" className="bg-[#1a0e05]">Cancelled</option>
          </select>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredTickets} columns={columns} enableSearch={false} />
      </motion.div>
    </div>
  )
}
