import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Star, CheckCircle2, User } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Modal from '../../components/ui/Modal'
import { artistsData } from '../../data/mockData'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const artistSchema = z.object({
  name: z.string().min(2, 'Name required'),
  category: z.string().min(1, 'Category required'),
  bio: z.string().min(20, 'Bio must be at least 20 characters'),
  verified: z.boolean().default(false),
})

export default function ArtistsList() {
  const [artists, setArtists] = useState(artistsData)
  const [searchQuery, setSearchQuery] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingArtist, setEditingArtist] = useState(null)
  const [deleteModal, setDeleteModal] = useState({ open: false, artist: null })

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(artistSchema),
  })

  const filteredArtists = useMemo(() => {
    return artists.filter(a => !searchQuery || a.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [artists, searchQuery])

  const openCreate = () => {
    setEditingArtist(null)
    reset({ name: '', category: '', bio: '', verified: false })
    setModalOpen(true)
  }

  const openEdit = (artist) => {
    setEditingArtist(artist)
    reset({ name: artist.name, category: artist.category, bio: 'Artist bio here...', verified: artist.verified })
    setModalOpen(true)
  }

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    if (editingArtist) {
      setArtists(prev => prev.map(a => a.id === editingArtist.id ? { ...a, ...data } : a))
      toast.success('Artist updated')
    } else {
      setArtists(prev => [...prev, { id: Math.max(...prev.map(a => a.id)) + 1, ...data, events: 0, rating: 0, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }])
      toast.success('Artist created')
    }
    setModalOpen(false)
  }

  const handleDelete = (artist) => setDeleteModal({ open: true, artist })
  const confirmDelete = () => {
    if (deleteModal.artist) {
      setArtists(prev => prev.filter(a => a.id !== deleteModal.artist.id))
      toast.success('Artist deleted')
      setDeleteModal({ open: false, artist: null })
    }
  }

  const columns = [
    {
      accessorKey: 'avatar',
      header: '',
      cell: ({ row }) => (
        <div className="relative">
          <img src={row.original.avatar} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
          {row.original.verified && (
            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center border-2 border-[#1a0e05]">
              <CheckCircle2 size={10} className="text-white" />
            </div>
          )}
        </div>
      ),
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.name}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">{row.original.category}</p>
        </div>
      ),
    },
    {
      accessorKey: 'events',
      header: 'Events',
      cell: ({ row }) => (
        <span className="text-sm text-[#D4A574] font-medium">{row.original.events} events</span>
      ),
    },
    {
      accessorKey: 'rating',
      header: 'Rating',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Star size={14} className="text-amber-400 fill-amber-400" />
          <span className="text-sm text-[#D4A574] font-semibold">{row.original.rating}</span>
        </div>
      ),
    },
    {
      accessorKey: 'verified',
      header: 'Verified',
      cell: ({ row }) => (
        row.original.verified
          ? <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-semibold"><CheckCircle2 size={12} /> Verified</span>
          : <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gray-500/15 text-gray-400 border border-gray-500/30 text-xs font-semibold">Unverified</span>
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
          <h2 className="text-2xl font-bold text-white">Artists & Instructors</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage performers, artists, and workshop instructors</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all active:scale-[0.98]">
          <Plus size={18} /> Add Artist
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search artists..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredArtists} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingArtist ? 'Edit Artist' : 'Create Artist'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Name *</label>
            <input {...register('name')} placeholder="Artist name" className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all" />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Category *</label>
            <select {...register('category')} className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] focus:border-[#8B5E3C] outline-none">
              <option value="" className="bg-[#1a0e05]">Select category</option>
              <option value="Music" className="bg-[#1a0e05]">Music</option>
              <option value="Theater" className="bg-[#1a0e05]">Theater</option>
              <option value="Sports" className="bg-[#1a0e05]">Sports</option>
              <option value="Art" className="bg-[#1a0e05]">Art</option>
            </select>
            {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#C4A882] mb-1.5">Bio *</label>
            <textarea {...register('bio')} rows={4} placeholder="Artist biography..." className="w-full px-4 py-3 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all resize-none" />
            {errors.bio && <p className="text-red-400 text-xs mt-1">{errors.bio.message}</p>}
          </div>
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" {...register('verified')} className="w-4 h-4 rounded border-2 border-[#8B5E3C]/40 accent-[#8B5E3C] cursor-pointer" />
              <span className="text-sm text-[#D4A574]">Verified Artist</span>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-[#0a0503]/60 border border-[#8B5E3C]/25 text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-all text-sm font-medium">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] transition-all disabled:opacity-50">{isSubmitting ? 'Saving...' : (editingArtist ? 'Update' : 'Create')}</button>
          </div>
        </form>
      </Modal>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, artist: null })} onConfirm={confirmDelete} title="Delete Artist" message={`Delete "${deleteModal.artist?.name}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
