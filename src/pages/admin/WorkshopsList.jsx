import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Filter, Edit2, Eye, Copy, Trash2, CheckSquare, Square, Calendar, MapPin, GraduationCap } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import { eventsData } from '../../data/mockData'
import { formatDate } from '../../utils/format'
import toast from 'react-hot-toast'

export default function WorkshopsList() {
  const navigate = useNavigate()
  const [workshops, setWorkshops] = useState(eventsData.filter(e => e.category === 'Workshops'))
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedRows, setSelectedRows] = useState([])
  const [deleteModal, setDeleteModal] = useState({ open: false, workshop: null })
  const [showFilters, setShowFilters] = useState(false)

  const filteredWorkshops = useMemo(() => {
    return workshops.filter(w => {
      const matchesSearch = !searchQuery || w.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !statusFilter || w.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [workshops, searchQuery, statusFilter])

  const handleDelete = (workshop) => setDeleteModal({ open: true, workshop })
  const confirmDelete = () => {
    if (deleteModal.workshop) {
      setWorkshops(prev => prev.filter(w => w.id !== deleteModal.workshop.id))
      toast.success('Workshop deleted successfully')
      setDeleteModal({ open: false, workshop: null })
    }
  }

  const handleDuplicate = (workshop) => {
    const newWorkshop = { ...workshop, id: Math.max(...workshops.map(w => w.id)) + 1, title: `${workshop.title} (Copy)`, slug: `${workshop.slug}-copy`, status: 'draft', ticketsSold: 0 }
    setWorkshops(prev => [newWorkshop, ...prev])
    toast.success('Workshop duplicated successfully')
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'published': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'draft': return 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const columns = [
    {
      id: 'select',
      header: ({ table }) => (
        <button onClick={() => table.toggleAllPageRowsSelected()} className="p-1 rounded hover:bg-[#8B5E3C]/20 transition-colors">
          {table.getIsAllPageRowsSelected() ? <CheckSquare size={18} className="text-[#D4A574]" /> : <Square size={18} className="text-[#8B5E3C]" />}
        </button>
      ),
      cell: ({ row }) => (
        <button onClick={(e) => { e.stopPropagation(); row.toggleSelected() }} className="p-1 rounded hover:bg-[#8B5E3C]/20 transition-colors">
          {row.getIsSelected() ? <CheckSquare size={18} className="text-[#D4A574]" /> : <Square size={18} className="text-[#8B5E3C]" />}
        </button>
      ),
    },
    {
      accessorKey: 'image',
      header: '',
      cell: ({ row }) => (
        <img src={row.original.image} alt={row.original.title} className="w-12 h-12 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
      ),
    },
    {
      accessorKey: 'title',
      header: 'Workshop Name',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.title}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">/{row.original.slug}</p>
        </div>
      ),
    },
    {
      accessorKey: 'date',
      header: 'Date',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574]">{formatDate(row.original.date)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'venue',
      header: 'Venue',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <MapPin size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574]">{row.original.venue}</span>
        </div>
      ),
    },
    {
      accessorKey: 'ticketsSold',
      header: 'Seats Booked',
      cell: ({ row }) => {
        const pct = Math.round((row.original.ticketsSold / row.original.totalTickets) * 100)
        return (
          <div className="w-28">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#D4A574] font-medium">{row.original.ticketsSold}</span>
              <span className="text-[#8B5E3C]">/ {row.original.totalTickets}</span>
            </div>
            <div className="w-full h-1.5 bg-[#0a0503] rounded-full overflow-hidden border border-[#8B5E3C]/20">
              <div className="h-full rounded-full bg-gradient-to-r from-[#8B5E3C] to-[#D4A574]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${getStatusStyle(row.original.status)}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${row.original.status === 'published' ? 'bg-emerald-400' : 'bg-amber-400'}`} />
          {row.original.status.charAt(0).toUpperCase() + row.original.status.slice(1)}
        </span>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/workshops/edit/${row.original.id}`) }} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="Edit"><Edit2 size={14} /></button>
          <button onClick={(e) => { e.stopPropagation() }} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="View"><Eye size={14} /></button>
          <button onClick={(e) => { e.stopPropagation(); handleDuplicate(row.original) }} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="Duplicate"><Copy size={14} /></button>
          <button onClick={(e) => { e.stopPropagation(); handleDelete(row.original) }} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 hover:text-red-300 border border-red-500/25 transition-all" title="Delete"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Workshops Management</h2>
          <p className="text-sm text-[#8B5E3C] mt-1">Manage workshops and skill-building sessions</p>
        </div>
        <button onClick={() => navigate('/admin/workshops/create')} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B5E3C] to-[#6B4226] text-white font-semibold text-sm hover:from-[#A07850] hover:to-[#8B5E3C] shadow-[0_8px_30px_rgba(139,94,60,0.35)] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(139,94,60,0.5)] active:scale-[0.98]">
          <Plus size={18} /> Add New Workshop
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
            <input type="text" placeholder="Search workshops..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${showFilters ? 'bg-[#8B5E3C]/25 text-[#D4A574] border-[#8B5E3C]/50' : 'bg-[#0a0503]/60 text-[#C4A882] border-[#8B5E3C]/25 hover:border-[#8B5E3C]/40'}`}>
            <Filter size={15} /> Filters {statusFilter && <span className="w-5 h-5 rounded-full bg-[#D4A574] text-[#0a0503] text-xs font-bold flex items-center justify-center">1</span>}
          </button>
        </div>
        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="mt-3 pt-3 border-t border-[#8B5E3C]/15">
                <label className="text-xs text-[#8B5E3C] font-medium mb-1.5 block">Status</label>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full sm:w-48 px-3 py-2 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] text-sm focus:border-[#8B5E3C] outline-none">
                  <option value="" className="bg-[#1a0e05]">All Status</option>
                  <option value="published" className="bg-[#1a0e05]">Published</option>
                  <option value="draft" className="bg-[#1a0e05]">Draft</option>
                </select>
              </div>
              {statusFilter && <button onClick={() => setStatusFilter('')} className="mt-2 text-xs text-[#8B5E3C] hover:text-[#D4A574] transition-colors font-medium">Clear filter</button>}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedRows.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center gap-3 glass-card p-3 border-l-4 border-l-[#D4A574]">
            <span className="text-sm text-[#D4A574] font-semibold">{selectedRows.length} selected</span>
            <div className="w-px h-5 bg-[#8B5E3C]/30" />
            <button onClick={() => { setWorkshops(prev => prev.filter(w => !selectedRows.includes(w.id))); setSelectedRows([]); toast.success('Deleted') }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 border border-red-500/25 text-xs font-semibold transition-all"><Trash2 size={13} /> Delete</button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredWorkshops} columns={columns} enableSearch={false} enableRowSelection={true} selectedRows={selectedRows} onSelectionChange={setSelectedRows} />
      </motion.div>

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, workshop: null })} onConfirm={confirmDelete} title="Delete Workshop" message={`Delete "${deleteModal.workshop?.title}"?`} confirmText="Delete" type="danger" />
    </div>
  )
}
