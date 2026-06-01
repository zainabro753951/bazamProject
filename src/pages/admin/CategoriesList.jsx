import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Palette, GripVertical } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Modal from '../../components/ui/Modal'
import { categoriesData } from '../../data/mockData'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const categorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  slug: z.string().min(2, 'Slug required'),
  description: z.string().optional(),
  color: z.string().optional(),
})

export default function CategoriesList() {
  const [categories, setCategories] = useState(categoriesData)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deleteModal, setDeleteModal] = useState({ open: false, category: null })

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(categorySchema),
  })

  const filteredCategories = useMemo(() => {
    return categories.filter(c => !searchQuery || c.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [categories, searchQuery])

  const openCreate = () => {
    setEditingCategory(null)
    reset({ name: '', slug: '', description: '', color: '#8B5E3C' })
    setModalOpen(true)
  }

  const openEdit = (category) => {
    setEditingCategory(category)
    reset({ name: category.name, slug: category.slug, description: '', color: category.color })
    setModalOpen(true)
  }

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (editingCategory) {
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, ...data } : c))
      toast.success('Category updated')
    } else {
      setCategories(prev => [...prev, { id: Math.max(...prev.map(c => c.id)) + 1, ...data, icon: 'Grid3x3', eventsCount: 0 }])
      toast.success('Category created')
    }
    setModalOpen(false)
  }

  const handleDelete = (category) => setDeleteModal({ open: true, category })
  const confirmDelete = () => {
    if (deleteModal.category) {
      setCategories(prev => prev.filter(c => c.id !== deleteModal.category.id))
      toast.success('Category deleted')
      setDeleteModal({ open: false, category: null })
    }
  }

  const columns = [
    {
      accessorKey: 'color',
      header: '',
      cell: ({ row }) => (
        <div className="w-10 h-10 rounded-xl flex items-center justify-center border-2 border-[#8B5E3C]/30" style={{ backgroundColor: row.original.color + '25' }}>
          <Palette size={16} style={{ color: row.original.color }} />
        </div>
      ),
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.name}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">/{row.original.slug}</p>
        </div>
      ),
    },
    {
      accessorKey: 'eventsCount',
      header: 'Events',
      cell: ({ row }) => (
        <span className="text-sm text-[#D4A574] font-medium">{row.original.eventsCount} events</span>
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
          <h2 className="text-2xl font-bold text-white">Categories</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage event categories</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all active:scale-[0.98]">
          <Plus size={18} /> Add Category
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search categories..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredCategories} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingCategory ? 'Edit Category' : 'Create Category'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Name *</label>
            <input {...register('name')} placeholder="Category name" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Slug *</label>
            <input {...register('slug')} placeholder="category-slug" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all font-mono text-sm" />
            {errors.slug && <p className="text-red-400 text-xs mt-1">{errors.slug.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Color</label>
            <div className="flex items-center gap-3">
              <input type="color" {...register('color')} className="w-14 h-10 rounded-xl bg-transparent border border-[#8B5E3C]/30 cursor-pointer" />
              <span className="text-xs text-[#8B5E3C]">Pick a color for this category</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Description</label>
            <textarea {...register('description')} rows={3} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/25 text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-all text-sm font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] transition-all disabled:opacity-50">{isSubmitting ? 'Saving...' : (editingCategory ? 'Update' : 'Create')}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, category: null })} onConfirm={confirmDelete} title="Delete Category" message={`Delete "${deleteModal.category?.name}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
