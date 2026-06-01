import { Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './Sidebar'
import AdminHeader from './AdminHeader'
import { motion, AnimatePresence } from 'framer-motion'

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/events': 'Events Management',
  '/admin/events/create': 'Create Event',
  '/admin/workshops': 'Workshops Management',
  '/admin/workshops/create': 'Create Workshop',
  '/admin/venues': 'Venues Management',
  '/admin/venues/create': 'Create Venue',
  '/admin/categories': 'Categories',
  '/admin/artists': 'Artists & Instructors',
  '/admin/orders': 'Orders Management',
  '/admin/tickets': 'Tickets Management',
  '/admin/users': 'Users Management',
  '/admin/organizers': 'Organizers',
  '/admin/banners': 'Banners',
  '/admin/coupons': 'Coupons',
  '/admin/reports/sales': 'Sales Report',
  '/admin/reports/events': 'Event Analytics',
  '/admin/settings': 'Site Settings',
  '/admin/settings/payment': 'Payment Settings',
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const pageTitle = pageTitles[location.pathname] || 'Admin Panel'

  return (
    <div className="flex min-h-screen bg-[#0a0503]">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col ml-0 lg:ml-64 transition-all duration-300">
        <AdminHeader 
          pageTitle={pageTitle} 
          onMenuClick={() => setSidebarOpen(true)} 
        />

        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
