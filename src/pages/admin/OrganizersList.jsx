import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, CheckCircle, XCircle, Percent, Briefcase, DollarSign, Calendar, Mail } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import Modal from '../../components/ui/Modal'
import { organizersData } from '../../data/mockData'
import { formatCurrency } from '../../utils/format'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const commissionSchema = z.object({
  commission: z.coerce.number().min(0).max(100),
})

export default function OrganizersList() {
  const [organizers, setOrganizers] = useState(organizersData)
  const [searchQuery, setSearchQuery] = useState('')
  const [commissionModal, setCommissionModal] = useState({ open: false, organizer: null })

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(commissionSchema),
  })

  const filteredOrganizers = useMemo(() => {
    return organizers.filter(o => !searchQuery || o.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [organizers, searchQuery])

  const handleApprove = (organizer) => {
    setOrganizers(prev => prev.map(o => o.id === organizer.id ? { ...o, status: 'approved' } : o))
    toast.success(`${organizer.name} approved`)
  }

  const handleSuspend = (organizer) => {
    setOrganizers(prev => prev.map(o => o.id === organizer.id ? { ...o, status: 'suspended' } : o))
    toast.success(`${organizer.name} suspended`)
  }

  const openCommission = (organizer) => {
    setCommissionModal({ open: true, organizer })
    reset({ commission: organizer.commission })
  }

  const onSubmitCommission = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    setOrganizers(prev => prev.map(o => o.id === commissionModal.organizer.id ? { ...o, commission: data.commission } : o))
    toast.success('Commission updated')
    setCommissionModal({ open: false, organizer: null })
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'approved': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'pending': return 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
      case 'suspended': return 'bg-red-500/15 text-red-400 border border-red-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const getStatusDot = (status) => {
    switch (status) {
      case 'approved': return 'bg-emerald-400'
      case 'pending': return 'bg-amber-400'
      case 'suspended': return 'bg-red-400'
      default: return 'bg-gray-400'
    }
  }

  const columns = [
    {
      accessorKey: 'name',
      header: 'Organizer',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.name}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'events',
      header: 'Events',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Briefcase size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-medium">{row.original.events}</span>
        </div>
      ),
    },
    {
      accessorKey: 'revenue',
      header: 'Revenue',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <DollarSign size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-semibold">{formatCurrency(row.original.revenue)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'commission',
      header: 'Commission',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Percent size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-medium">{row.original.commission}%</span>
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
          {row.original.status === 'pending' && (
            <button onClick={() => handleApprove(row.original)} className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/30 border border-emerald-500/25 transition-all" title="Approve"><CheckCircle size={14} /></button>
          )}
          {row.original.status === 'approved' && (
            <button onClick={() => handleSuspend(row.original)} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 border border-red-500/25 transition-all" title="Suspend"><XCircle size={14} /></button>
          )}
          <button onClick={() => openCommission(row.original)} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="Edit Commission"><Percent size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Organizers</h2>
        <p className="text-sm text-[#8B5E3C] mt-1">Manage event organizers and commissions</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search organizers..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredOrganizers} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={commissionModal.open} onClose={() => setCommissionModal({ open: false, organizer: null })} title={`Edit Commission - ${commissionModal.organizer?.name}`}>
        <form onSubmit={handleSubmit(onSubmitCommission)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Commission Percentage (%)</label>
            <input type="number" {...register('commission')} min="0" max="100" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            {errors.commission && <p className="text-red-400 text-xs mt-1">{errors.commission.message}</p>}
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setCommissionModal({ open: false, organizer: null })} className="px-5 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/25 text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-all text-sm font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] transition-all disabled:opacity-50">{isSubmitting ? 'Saving...' : 'Update'}</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
