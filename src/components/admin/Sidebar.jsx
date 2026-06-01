import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Calendar,
  GraduationCap,
  MapPin,
  Grid3x3,
  Users,
  ShoppingBag,
  Ticket,
  CreditCard,
  RefreshCw,
  User,
  Briefcase,
  Image,
  Percent,
  Mail,
  BarChart3,
  TrendingUp,
  Settings,
  Wallet,
  LogOut,
  ChevronDown,
  ChevronRight,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const menuSections = [
  {
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    ],
  },
  {
    title: 'Content Management',
    items: [
      { label: 'Events', icon: Calendar, path: '/admin/events' },
      { label: 'Workshops', icon: GraduationCap, path: '/admin/workshops' },
      { label: 'Venues', icon: MapPin, path: '/admin/venues' },
      { label: 'Categories', icon: Grid3x3, path: '/admin/categories' },
      { label: 'Artists/Instructors', icon: Users, path: '/admin/artists' },
    ],
  },
  {
    title: 'Booking Management',
    items: [
      { label: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
      { label: 'Tickets', icon: Ticket, path: '/admin/tickets' },
      { label: 'Payments', icon: CreditCard, path: '/admin/payments' },
      { label: 'Refunds', icon: RefreshCw, path: '/admin/refunds' },
    ],
  },
  {
    title: 'User Management',
    items: [
      { label: 'Users', icon: User, path: '/admin/users' },
      { label: 'Organizers', icon: Briefcase, path: '/admin/organizers' },
    ],
  },
  {
    title: 'Marketing',
    items: [
      { label: 'Banners', icon: Image, path: '/admin/banners' },
      { label: 'Coupons', icon: Percent, path: '/admin/coupons' },
      { label: 'Email Campaigns', icon: Mail, path: '/admin/campaigns' },
    ],
  },
  {
    title: 'Reports & Analytics',
    items: [
      { label: 'Sales Report', icon: BarChart3, path: '/admin/reports/sales' },
      { label: 'Event Analytics', icon: TrendingUp, path: '/admin/reports/events' },
    ],
  },
  {
    title: 'Settings',
    items: [
      { label: 'Site Settings', icon: Settings, path: '/admin/settings' },
      { label: 'Payment Gateway', icon: Wallet, path: '/admin/settings/payment' },
    ],
  },
]

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const { logout } = useAuth()
  const [expandedSections, setExpandedSections] = useState(
    menuSections.map(() => true)
  )

  const toggleSection = (index) => {
    setExpandedSections(prev => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
  }

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin'
    return location.pathname.startsWith(path)
  }

  return (
    <aside
      className={`fixed left-0 top-0 h-full w-64 bg-[#0f0602] border-r border-[#8B5E3C]/20 z-30 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-[#8B5E3C]/20 flex items-center justify-between">
          <NavLink to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8B5E3C] to-[#6B4226] flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-[#D4A574] to-[#C4A882] bg-clip-text text-transparent">
              Bazm.inn Admin
            </span>
          </NavLink>
          <button 
            onClick={onClose}
            className="lg:hidden text-[#C4A882] hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {menuSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-2">
              {section.title && (
                <button
                  onClick={() => toggleSection(sectionIndex)}
                  className="flex items-center justify-between w-full px-3 py-2 text-xs font-semibold text-[#8B5E3C] uppercase tracking-wider hover:text-[#D4A574] transition-colors"
                >
                  <span>{section.title}</span>
                  {expandedSections[sectionIndex] ? (
                    <ChevronDown size={14} />
                  ) : (
                    <ChevronRight size={14} />
                  )}
                </button>
              )}
              <AnimatePresence>
                {expandedSections[sectionIndex] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    {section.items.map((item) => {
                      const active = isActive(item.path)
                      const Icon = item.icon
                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={() => onClose()}
                          className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 mb-0.5 ${
                            active
                              ? 'bg-[#8B5E3C]/20 border-l-4 border-[#8B5E3C] text-white'
                              : 'text-[#C4A882] hover:bg-[#8B5E3C]/10 hover:text-white border-l-4 border-transparent'
                          }`}
                        >
                          <Icon size={18} className={active ? 'text-[#D4A574]' : ''} />
                          <span>{item.label}</span>
                        </NavLink>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-[#8B5E3C]/20">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
