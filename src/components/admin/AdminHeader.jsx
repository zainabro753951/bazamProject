import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Check,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { notificationsData } from '../../data/mockData'

export default function AdminHeader({ pageTitle, onMenuClick }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [notifications, setNotifications] = useState(notificationsData)
  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unreadCount = notifications.filter(n => !n.read).length

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/admin/events?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  return (
    <header className="h-16 bg-[#1a0e05]/80 backdrop-blur-xl border-b border-[#8B5E3C]/20 sticky top-0 z-30 flex items-center justify-between px-4 lg:px-6">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-lg lg:text-xl font-bold text-white hidden sm:block">
          {pageTitle}
        </h1>
      </div>

      {/* Center - Search */}
      <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B5E3C]" />
          <input
            type="text"
            placeholder="Search events, users, orders..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a0503]/60 border border-[#8B5E3C]/20 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-[#8B5E3C]/50 focus:border-[#8B5E3C] focus:ring-1 focus:ring-[#8B5E3C]/30 outline-none transition-all duration-200"
          />
        </div>
      </form>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-[#C4A882] hover:bg-[#8B5E3C]/10 transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-full mt-2 w-80 glass-card shadow-2xl shadow-black/50 overflow-hidden"
              >
                <div className="p-4 border-b border-[#8B5E3C]/20 flex items-center justify-between">
                  <h3 className="font-semibold text-white">Notifications</h3>
                  <button
                    onClick={markAllRead}
                    className="text-xs text-[#8B5E3C] hover:text-[#D4A574] transition-colors"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markAsRead(notif.id)}
                      className={`p-3 border-b border-[#8B5E3C]/10 cursor-pointer hover:bg-[#8B5E3C]/5 transition-colors ${
                        !notif.read ? 'bg-[#8B5E3C]/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {!notif.read && (
                          <div className="w-2 h-2 rounded-full bg-[#8B5E3C] mt-1.5 flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{notif.title}</p>
                          <p className="text-xs text-[#C4A882] mt-0.5">{notif.message}</p>
                          <p className="text-xs text-[#8B5E3C] mt-1">{notif.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#8B5E3C]/10 transition-colors"
          >
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover border border-[#8B5E3C]/30"
            />
            <span className="hidden sm:block text-sm font-medium text-[#D4A574]">{user?.name}</span>
            <ChevronDown size={14} className="text-[#8B5E3C] hidden sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 top-full mt-2 w-56 glass-card shadow-2xl shadow-black/50 overflow-hidden"
              >
                <div className="p-4 border-b border-[#8B5E3C]/20">
                  <p className="font-semibold text-white">{user?.name}</p>
                  <p className="text-xs text-[#C4A882]">{user?.email}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => { navigate('/admin/settings'); setShowProfile(false) }}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-colors"
                  >
                    <User size={16} />
                    <span>Profile</span>
                  </button>
                  <button
                    onClick={() => { navigate('/admin/settings'); setShowProfile(false) }}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white transition-colors"
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </button>
                  <div className="border-t border-[#8B5E3C]/20 mt-1 pt-1">
                    <button
                      onClick={() => { logout(); setShowProfile(false) }}
                      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
