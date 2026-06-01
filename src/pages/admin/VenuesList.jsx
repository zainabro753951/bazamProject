import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Eye, Trash2, MapPin, Users, Calendar } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import { venuesData } from '../../data/mockData'
import toast from 'react-hot-toast'

export default function VenuesList() {
  const navigate = useNavigate()
  const [venues, setVenues] = useState(venuesData)
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteModal, setDeleteModal] = useState({ open: false, venue: null })

  const filteredVenues = useMemo(() => {
    return venues.filter(v => !searchQuery || v.name.toLowerCase().includes(searchQuery.toLowerCase()) || v.city.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [venues, searchQuery])

  const handleDelete = (venue) => setDeleteModal({ open: true, venue })
  const confirmDelete = () => {
    if (deleteModal.venue) {
      setVenues(prev => prev.filter(v => v.id !== deleteModal.venue.id))
      toast.success('Venue deleted')
      setDeleteModal({ open: false, venue: null })
    }
  }

  const columns = [
    {
      accessorKey: 'image',
      header: '',
      cell: ({ row }) => <img src={row.original.image} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
    },
    {
      accessorKey: 'name',
      header: 'Venue Name',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.name}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">{row.original.address}</p>
        </div>
      ),
    },
    {
      accessorKey: 'city',
      header: 'City',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574]">{row.original.city}</span>
        </div>
      ),
    },
    {
      accessorKey: 'capacity',
      header: 'Capacity',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Users size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-medium">{row.original.capacity.toLocaleString()}</span>
        </div>
      ),
    },
    {
      accessorKey: 'eventsCount',
      header: 'Events',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-medium">{row.original.eventsCount}</span>
        </div>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/venues/edit/${row.original.id}`) }} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="Edit"><Edit2 size={14} /></button>
          <button onClick={(e) => { e.stopPropagation() }} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="View"><Eye size={14} /></button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row.original) }} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 hover:text-red-300 border border-red-500/25 transition-all" title="Delete"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Venues Management</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage event venues and locations</p>
        </div>
        <button onClick={() => navigate('/admin/venues/create')} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all duration-300 active:scale-[0.98]">
          <Plus size={18} /> Add Venue
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input type="text" placeholder="Search venues by name or city..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredVenues} columns={columns} enableSearch={false} />
      </motion.div>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, venue: null })} onConfirm={confirmDelete} title="Delete Venue" message={`Delete "${deleteModal.venue?.name}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
