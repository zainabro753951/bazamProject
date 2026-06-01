import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Image, Link2, LayoutTemplate } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Modal from '../../components/ui/Modal'
import { bannersData } from '../../data/mockData'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const bannerSchema = z.object({
  title: z.string().min(3, 'Title required'),
  link: z.string().url('Valid URL required'),
  position: z.enum(['hero', 'middle']),
  status: z.enum(['active', 'inactive']),
})

export default function BannersList() {
  const [banners, setBanners] = useState(bannersData)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingBanner, setEditingBanner] = useState(null)
  const [deleteModal, setDeleteModal] = useState({ open: false, banner: null })

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(bannerSchema),
  })

  const filteredBanners = useMemo(() => {
    return banners.filter(b => !searchQuery || b.title.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [banners, searchQuery])

  const openCreate = () => {
    setEditingBanner(null)
    reset({ title: '', link: '', position: 'hero', status: 'active' })
    setModalOpen(true)
  }

  const openEdit = (banner) => {
    setEditingBanner(banner)
    reset({ title: banner.title, link: banner.link, position: banner.position, status: banner.status })
    setModalOpen(true)
  }

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (editingBanner) {
      setBanners(prev => prev.map(b => b.id === editingBanner.id ? { ...b, ...data } : b))
      toast.success('Banner updated')
    } else {
      setBanners(prev => [...prev, { id: Math.max(...prev.map(b => b.id)) + 1, ...data, image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=200&fit=crop' }])
      toast.success('Banner created')
    }
    setModalOpen(false)
  }

  const handleDelete = (banner) => setDeleteModal({ open: true, banner })
  const confirmDelete = () => {
    if (deleteModal.banner) {
      setBanners(prev => prev.filter(b => b.id !== deleteModal.banner.id))
      toast.success('Banner deleted')
      setDeleteModal({ open: false, banner: null })
    }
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
      accessorKey: 'image',
      header: 'Preview',
      cell: ({ row }) => (
        <img src={row.original.image} alt="" className="w-24 h-12 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
      ),
    },
    {
      accessorKey: 'title',
      header: 'Title',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.title}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5 truncate max-w-[150px]">{row.original.link}</p>
        </div>
      ),
    },
    {
      accessorKey: 'position',
      header: 'Position',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <LayoutTemplate size={13} className="text-[#8B5E3C]" />
          <span className="text-xs font-semibold text-[#C4A882] bg-[#8B5E3C]/15 px-2.5 py-1 rounded-lg border border-[#8B5E3C]/25 uppercase">{row.original.position}</span>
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
          <h2 className="text-2xl font-bold text-white">Homepage Banners</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage promotional banners</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all active:scale-[0.98]">
          <Plus size={18} /> Add Banner
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search banners..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredBanners} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingBanner ? 'Edit Banner' : 'Create Banner'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Title *</label>
            <input {...register('title')} placeholder="Banner title" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Link URL *</label>
            <input {...register('link')} placeholder="https://..." className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            {errors.link && <p className="text-red-400 text-xs mt-1">{errors.link.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Position</label>
              <select {...register('position')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] focus:border-[#8B5E3C] outline-none">
                <option value="hero" className="bg-[#1a0e05]">Hero</option>
                <option value="middle" className="bg-[#1a0e05]">Middle</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Status</label>
              <select {...register('status')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] focus:border-[#8B5E3C] outline-none">
                <option value="active" className="bg-[#1a0e05]">Active</option>
                <option value="inactive" className="bg-[#1a0e05]">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Banner Image</label>
            <div className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#8B5E3C]/30 rounded-xl bg-[#0a0503]/40">
              <Image size={24} className="text-[#8B5E3C] mb-2" />
              <span className="text-sm text-[#C4A882]">Upload 1920x600px image</span>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/25 text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-all text-sm font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] transition-all disabled:opacity-50">{isSubmitting ? 'Saving...' : (editingBanner ? 'Update' : 'Create')}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, banner: null })} onConfirm={confirmDelete} title="Delete Banner" message={`Delete "${deleteModal.banner?.title}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
