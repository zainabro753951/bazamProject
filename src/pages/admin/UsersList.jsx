import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Eye, Ban, Trash2, UserCheck, Mail, Phone, ShoppingBag, Calendar } from 'lucide-react'
import DataTable from '../../components/ui/DataTable'
import ConfirmModal from '../../components/ui/ConfirmModal'
import Modal from '../../components/ui/Modal'
import { usersData } from '../../data/mockData'
import { formatDate } from '../../utils/format'
import toast from 'react-hot-toast'

export default function UsersList() {
  const [users, setUsers] = useState(usersData)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [viewModal, setViewModal] = useState({ open: false, user: null })
  const [blockModal, setBlockModal] = useState({ open: false, user: null })
  const [deleteModal, setDeleteModal] = useState({ open: false, user: null })

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesSearch = !searchQuery || u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !statusFilter || u.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [users, searchQuery, statusFilter])

  const handleBlock = (user) => {
    setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u))
    toast.success(`User ${user.status === 'active' ? 'blocked' : 'unblocked'}`)
    setBlockModal({ open: false, user: null })
  }

  const handleDelete = () => {
    if (deleteModal.user) {
      setUsers(prev => prev.filter(u => u.id !== deleteModal.user.id))
      toast.success('User deleted')
      setDeleteModal({ open: false, user: null })
    }
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'active': return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
      case 'blocked': return 'bg-red-500/15 text-red-400 border border-red-500/30'
      default: return 'bg-gray-500/15 text-gray-400 border border-gray-500/30'
    }
  }

  const columns = [
    {
      accessorKey: 'avatar',
      header: '',
      cell: ({ row }) => (
        <img src={row.original.avatar} alt="" className="w-12 h-12 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
      ),
    },
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <div>
          <p className="text-sm font-semibold text-white">{row.original.name}</p>
          <p className="text-xs text-[#8B5E3C] mt-0.5">{row.original.email}</p>
        </div>
      ),
    },
    {
      accessorKey: 'phone',
      header: 'Phone',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Phone size={13} className="text-[#8B5E3C]" />
          <span className="text-xs text-[#C4A882]">{row.original.phone}</span>
        </div>
      ),
    },
    {
      accessorKey: 'orders',
      header: 'Orders',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <ShoppingBag size={13} className="text-[#8B5E3C]" />
          <span className="text-sm text-[#D4A574] font-medium">{row.original.orders}</span>
        </div>
      ),
    },
    {
      accessorKey: 'joinedDate',
      header: 'Joined',
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Calendar size={13} className="text-[#8B5E3C]" />
          <span className="text-xs text-[#C4A882]">{formatDate(row.original.joinedDate)}</span>
        </div>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${getStatusStyle(row.original.status)}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${row.original.status === 'active' ? 'bg-emerald-400' : 'bg-red-400'}`} />
          {row.original.status.charAt(0).toUpperCase() + row.original.status.slice(1)}
        </span>
      ),
    },
    {
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <button onClick={() => setViewModal({ open: true, user: row.original })} className="p-2 rounded-lg bg-[#8B5E3C]/15 text-[#C4A882] hover:bg-[#8B5E3C]/30 hover:text-white border border-[#8B5E3C]/25 transition-all" title="View"><Eye size={14} /></button>
          <button onClick={() => setBlockModal({ open: true, user: row.original })} className="p-2 rounded-lg bg-amber-500/15 text-amber-400 hover:bg-amber-500/30 border border-amber-500/25 transition-all" title={row.original.status === 'active' ? 'Block' : 'Unblock'}>
            {row.original.status === 'active' ? <Ban size={14} /> : <UserCheck size={14} />}
          </button>
          <button onClick={() => setDeleteModal({ open: true, user: row.original })} className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 hover:text-red-300 border border-red-500/25 transition-all" title="Delete"><Trash2 size={14} /></button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-bold text-white">Users Management</h2>
        <p className="text-sm text-[#8B5E3C] mt-1">Manage registered users</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
            <input type="text" placeholder="Search users by name or email..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-white placeholder:text-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-2 focus:ring-[#8B5E3C]/20 outline-none transition-all text-sm" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2.5 bg-[#0a0503]/70 border border-[#8B5E3C]/30 rounded-xl text-[#D4A574] text-sm focus:border-[#8B5E3C] outline-none">
            <option value="" className="bg-[#1a0e05]">All Status</option>
            <option value="active" className="bg-[#1a0e05]">Active</option>
            <option value="blocked" className="bg-[#1a0e05]">Blocked</option>
          </select>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <DataTable data={filteredUsers} columns={columns} enableSearch={false} />
      </motion.div>

      <Modal isOpen={viewModal.open} onClose={() => setViewModal({ open: false, user: null })} title={viewModal.user?.name} size="md">
        {viewModal.user && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img src={viewModal.user.avatar} alt="" className="w-16 h-16 rounded-xl object-cover border-2 border-[#8B5E3C]/30" />
              <div>
                <p className="text-lg font-semibold text-white">{viewModal.user.name}</p>
                <p className="text-sm text-[#8B5E3C]">{viewModal.user.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="glass-card p-3 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium">Phone</p>
                <p className="text-sm text-white">{viewModal.user.phone}</p>
              </div>
              <div className="glass-card p-3 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium">Orders</p>
                <p className="text-sm text-white">{viewModal.user.orders}</p>
              </div>
              <div className="glass-card p-3 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium">Joined</p>
                <p className="text-sm text-white">{formatDate(viewModal.user.joinedDate)}</p>
              </div>
              <div className="glass-card p-3 border border-[#8B5E3C]/20">
                <p className="text-xs text-[#8B5E3C] font-medium">Status</p>
                <p className="text-sm text-white">{viewModal.user.status}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal isOpen={blockModal.open} onClose={() => setBlockModal({ open: false, user: null })} onConfirm={() => handleBlock(blockModal.user)} title={blockModal.user?.status === 'active' ? 'Block User' : 'Unblock User'} message={`Are you sure you want to ${blockModal.user?.status === 'active' ? 'block' : 'unblock'} ${blockModal.user?.name}?`} confirmText={blockModal.user?.status === 'active' ? 'Block' : 'Unblock'} type={blockModal.user?.status === 'active' ? 'danger' : 'primary'} />

      <ConfirmModal isOpen={deleteModal.open} onClose={() => setDeleteModal({ open: false, user: null })} onConfirm={handleDelete} title="Delete User" message={`Delete ${deleteModal.user?.name}? This cannot be undone.`} confirmText="Delete" type="danger" />
    </div>
  )
}
