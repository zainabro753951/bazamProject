import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Copy, Percent, Tag, Clock, BarChart3 } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Modal from '../../components/ui/Modal'
import { couponsData } from '../../data/mockData'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { formatDate } from '../../utils/format'
import toast from 'react-hot-toast'

const couponSchema = z.object({
  code: z.string().min(3, 'Code required').toUpperCase(),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.coerce.number().min(1, 'Value must be at least 1'),
  minOrderAmount: z.coerce.number().min(0),
  usageLimit: z.coerce.number().min(1),
  usagePerUser: z.coerce.number().min(1),
  validFrom: z.string().min(1, 'Start date required'),
  validTo: z.string().min(1, 'End date required'),
  status: z.enum(['active', 'inactive']),
})

export default function CouponsList() {
  const [coupons, setCoupons] = useState(couponsData)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCoupon, setEditingCoupon] = useState(null)
  const [deleteModal, setDeleteModal] = useState({ open: false, coupon: null })

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(couponSchema),
  })

  const filteredCoupons = useMemo(() => {
    return coupons.filter(c => !searchQuery || c.code.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [coupons, searchQuery])

  const openCreate = () => {
    setEditingCoupon(null)
    reset({ code: '', discountType: 'percentage', discountValue: 10, minOrderAmount: 0, usageLimit: 100, usagePerUser: 1, validFrom: '', validTo: '', status: 'active' })
    setModalOpen(true)
  }

  const openEdit = (coupon) => {
    setEditingCoupon(coupon)
    reset({ code: coupon.code, discountType: coupon.type, discountValue: coupon.discount, minOrderAmount: 0, usageLimit: coupon.usageLimit, usagePerUser: 1, validFrom: '2024-01-01', validTo: coupon.expiry, status: coupon.status })
    setModalOpen(true)
  }

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (editingCoupon) {
      setCoupons(prev => prev.map(c => c.id === editingCoupon.id ? { ...c, code: data.code, type: data.discountType, discount: data.discountValue, usageLimit: data.usageLimit, expiry: data.validTo, status: data.status } : c))
      toast.success('Coupon updated')
    } else {
      setCoupons(prev => [...prev, { id: Math.max(...prev.map(c => c.id)) + 1, code: data.code, type: data.discountType, discount: data.discountValue, usage: 0, usageLimit: data.usageLimit, expiry: data.validTo, status: data.status }])
      toast.success('Coupon created')
    }
    setModalOpen(false)
  }

  const handleDelete = (coupon) => setDeleteModal({ open: true, coupon })
  const confirmDelete = () => {
    if (deleteModal.coupon) {
      setCoupons(prev => prev.filter(c => c.id !== deleteModal.coupon.id))
      toast.success('Coupon deleted')
      setDeleteModal({ open: false, coupon: null })
    }
  }

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code)
    toast.success('Code copied!')
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'inactive': return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const columns = [
    {
      accessorKey: 'code',
      header: 'Code',
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Tag size={14} className="text-[#8B5E3C]" />
          <span className="font-mono text-sm font-bold text-[#D4A574]">{row.original.code}</span>
          <button onClick={() => handleCopy(row.original.code)} className="p-1 rounded bg-[#8B5E3C]/15 text-[#8B5E3C] hover:bg-[#8B5E3C]/30 hover:text-[#D4A574] border border-[#8B5E3C]/25 transition-all" title="Copy"><Copy size={12} /></button>
        </div>
      ),
    },
    {
      accessorKey: 'discount',
      header: 'Discount',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Percent size={13} className="text-[#8B5E3C]" />
          <span className="text-sm font-bold text-white">{row.original.type === 'percentage' ? `${row.original.discount}%` : formatCurrency(row.original.discount)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'type',
      header: 'Type',
      cell: ({ row }) => (
        <span className="text-xs text-[#C4A882] bg-[#8B5E3C]/15 px-2.5 py-1 rounded-lg border border-[#8B5E3C]/25 uppercase">{row.original.type}</span>
      ),
    },
    {
      accessorKey: 'usage',
      header: 'Usage',
      cell: ({ row }) => {
        const pct = Math.round((row.original.usage / row.original.usageLimit) * 100)
        return (
          <div className="w-24">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#D4A574] font-medium">{row.original.usage}</span>
              <span className="text-[#8B5E3C]">/ {row.original.usageLimit}</span>
            </div>
            <div className="w-full h-1.5 bg-[#0a0503] rounded-full overflow-hidden border border-[#8B5E3C]/20">
              <div className="h-full rounded-full bg-gradient-to-r from-[#8B5E3C] to-[#D4A574]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'expiry',
      header: 'Expiry',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Clock size={13} className="text-[#8B5E3C]" />
          <span className="text-xs text-[#C4A882]">{formatDate(row.original.expiry)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${getStatusStyle(row.original.status)}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${row.original.status === 'active' ? 'bg-emerald-400' : 'bg-gray-400'}`} />
          {row.original.status.charAt(0).toUpperCase() + row.original.status.slice(1)}
        </span>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button onClick={() => openEdit(row.original)} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all"><Edit2 size={14} /></button>
          <button onClick={() => handleDelete(row.original)} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 hover:text-red-300 border border-red-500/25 transition-all"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Coupons</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage discount coupons and promotions</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all active:scale-[0.98]">
          <Plus size={18} /> Add Coupon
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search coupons..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredCoupons} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingCoupon ? 'Edit Coupon' : 'Create Coupon'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Coupon Code *</label>
              <input {...register('code')} placeholder="SUMMER24" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all font-mono uppercase" />
              {errors.code && <p className="text-red-400 text-xs mt-1">{errors.code.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Status</label>
              <select {...register('status')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] focus:border-[#8B5E3C] outline-none">
                <option value="active" className="bg-[#1a0e05]">Active</option>
                <option value="inactive" className="bg-[#1a0e05]">Inactive</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Discount Type</label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" {...register('discountType')} value="percentage" className="w-4 h-4 accent-[#8B5E3C]" />
                  <span className="text-sm text-[#D4A574]">Percentage</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" {...register('discountType')} value="fixed" className="w-4 h-4 accent-[#8B5E3C]" />
                  <span className="text-sm text-[#D4A574]">Fixed Amount</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Discount Value *</label>
              <input type="number" {...register('discountValue')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
              {errors.discountValue && <p className="text-red-400 text-xs mt-1">{errors.discountValue.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Min Order Amount</label>
              <input type="number" {...register('minOrderAmount')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Usage Limit *</label>
              <input type="number" {...register('usageLimit')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
              {errors.usageLimit && <p className="text-red-400 text-xs mt-1">{errors.usageLimit.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Usage Per User *</label>
              <input type="number" {...register('usagePerUser')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
              {errors.usagePerUser && <p className="text-red-400 text-xs mt-1">{errors.usagePerUser.message}</p>}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Valid From *</label>
              <input type="date" {...register('validFrom')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
              {errors.validFrom && <p className="text-red-400 text-xs mt-1">{errors.validFrom.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Valid To *</label>
              <input type="date" {...register('validTo')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
              {errors.validTo && <p className="text-red-400 text-xs mt-1">{errors.validTo.message}</p>}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/25 text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-all text-sm font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] transition-all disabled:opacity-50">{isSubmitting ? 'Saving...' : (editingCoupon ? 'Update' : 'Create')}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, coupon: null })} onConfirm={confirmDelete} title="Delete Coupon" message={`Delete coupon "${deleteModal.coupon?.code}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
