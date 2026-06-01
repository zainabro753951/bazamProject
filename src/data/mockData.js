export const statsData = {
  totalRevenue: 2500000,
  totalOrders: 1234,
  activeEvents: 45,
  totalUsers: 8920,
  revenueGrowth: 12,
  ordersGrowth: 8,
  eventsGrowth: -3,
  usersGrowth: 15,
}

export const salesChartData = [
  { name: '1 May', revenue: 45000, orders: 32 },
  { name: '3 May', revenue: 52000, orders: 38 },
  { name: '5 May', revenue: 38000, orders: 28 },
  { name: '7 May', revenue: 61000, orders: 45 },
  { name: '9 May', revenue: 55000, orders: 40 },
  { name: '11 May', revenue: 72000, orders: 52 },
  { name: '13 May', revenue: 48000, orders: 35 },
  { name: '15 May', revenue: 65000, orders: 48 },
  { name: '17 May', revenue: 58000, orders: 42 },
  { name: '19 May', revenue: 81000, orders: 58 },
  { name: '21 May', revenue: 67000, orders: 49 },
  { name: '23 May', revenue: 74000, orders: 54 },
  { name: '25 May', revenue: 89000, orders: 62 },
  { name: '27 May', revenue: 76000, orders: 55 },
  { name: '29 May', revenue: 92000, orders: 68 },
]

export const topEventsData = [
  { name: 'Jazz Night Karachi', tickets: 450 },
  { name: 'Sufi Music Festival', tickets: 380 },
  { name: 'Pottery Workshop', tickets: 320 },
  { name: 'Comedy Night Lahore', tickets: 290 },
  { name: 'Art Exhibition', tickets: 250 },
]

export const recentOrders = [
  { id: 'ORD-2024-001', customer: 'Ali Khan', event: 'Jazz Night Karachi', amount: 4500, status: 'paid', method: 'JazzCash', date: '2024-05-29' },
  { id: 'ORD-2024-002', customer: 'Sarah Ahmed', event: 'Sufi Music Festival', amount: 3200, status: 'paid', method: 'Easypaisa', date: '2024-05-29' },
  { id: 'ORD-2024-003', customer: 'Hassan Raza', event: 'Pottery Workshop', amount: 1500, status: 'pending', method: 'Card', date: '2024-05-28' },
  { id: 'ORD-2024-004', customer: 'Fatima Ali', event: 'Comedy Night Lahore', amount: 2800, status: 'paid', method: 'JazzCash', date: '2024-05-28' },
  { id: 'ORD-2024-005', customer: 'Usman Tariq', event: 'Art Exhibition', amount: 800, status: 'failed', method: 'Card', date: '2024-05-27' },
  { id: 'ORD-2024-006', customer: 'Ayesha Malik', event: 'Jazz Night Karachi', amount: 4500, status: 'paid', method: 'Easypaisa', date: '2024-05-27' },
  { id: 'ORD-2024-007', customer: 'Bilal Khan', event: 'Sufi Music Festival', amount: 3200, status: 'refunded', method: 'JazzCash', date: '2024-05-26' },
  { id: 'ORD-2024-008', customer: 'Mariam Hussain', event: 'Pottery Workshop', amount: 1500, status: 'paid', method: 'Card', date: '2024-05-26' },
  { id: 'ORD-2024-009', customer: 'Omar Farooq', event: 'Comedy Night Lahore', amount: 2800, status: 'pending', method: 'Easypaisa', date: '2024-05-25' },
  { id: 'ORD-2024-010', customer: 'Zara Sheikh', event: 'Art Exhibition', amount: 800, status: 'paid', method: 'JazzCash', date: '2024-05-25' },
]

export const eventsData = [
  { id: 1, title: 'Jazz Night Karachi', slug: 'jazz-night-karachi', date: '2024-06-15', time: '20:00', venue: 'Mövenpick Hotel', category: 'Concerts', ticketsSold: 450, totalTickets: 500, status: 'published', featured: true, image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=100&h=100&fit=crop' },
  { id: 2, title: 'Sufi Music Festival', slug: 'sufi-music-festival', date: '2024-06-20', time: '19:00', venue: 'Alhamra Arts Council', category: 'Concerts', ticketsSold: 380, totalTickets: 400, status: 'published', featured: true, image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop' },
  { id: 3, title: 'Pottery Workshop', slug: 'pottery-workshop', date: '2024-06-22', time: '14:00', venue: 'TDF Ghar', category: 'Workshops', ticketsSold: 320, totalTickets: 350, status: 'published', featured: false, image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=100&h=100&fit=crop' },
  { id: 4, title: 'Comedy Night Lahore', slug: 'comedy-night-lahore', date: '2024-06-25', time: '21:00', venue: 'Packages Mall', category: 'Theater', ticketsSold: 290, totalTickets: 300, status: 'published', featured: false, image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=100&h=100&fit=crop' },
  { id: 5, title: 'Art Exhibition', slug: 'art-exhibition', date: '2024-06-28', time: '10:00', venue: 'VM Art Gallery', category: 'Art', ticketsSold: 250, totalTickets: 300, status: 'draft', featured: false, image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=100&h=100&fit=crop' },
  { id: 6, title: 'Cricket Tournament', slug: 'cricket-tournament', date: '2024-07-01', time: '16:00', venue: 'National Stadium', category: 'Sports', ticketsSold: 0, totalTickets: 1000, status: 'draft', featured: false, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=100&h=100&fit=crop' },
]

export const venuesData = [
  { id: 1, name: 'Mövenpick Hotel', city: 'Karachi', address: 'Club Road, Karachi', capacity: 500, eventsCount: 12, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&h=100&fit=crop' },
  { id: 2, name: 'Alhamra Arts Council', city: 'Lahore', address: 'The Mall, Lahore', capacity: 400, eventsCount: 8, image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=100&h=100&fit=crop' },
  { id: 3, name: 'TDF Ghar', city: 'Karachi', address: 'Old Clifton, Karachi', capacity: 350, eventsCount: 15, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=100&h=100&fit=crop' },
  { id: 4, name: 'Packages Mall', city: 'Lahore', address: 'Walton Road, Lahore', capacity: 300, eventsCount: 6, image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop' },
  { id: 5, name: 'VM Art Gallery', city: 'Karachi', address: 'Rangoonwala Center, Karachi', capacity: 300, eventsCount: 10, image: 'https://images.unsplash.com/photo-1578926288207-a90a5366759d?w=100&h=100&fit=crop' },
]

export const categoriesData = [
  { id: 1, name: 'Concerts', slug: 'concerts', icon: 'Music', eventsCount: 25, color: '#8B5E3C' },
  { id: 2, name: 'Theater', slug: 'theater', icon: 'Drama', eventsCount: 18, color: '#6B4226' },
  { id: 3, name: 'Workshops', slug: 'workshops', icon: 'Wrench', eventsCount: 32, color: '#C4A882' },
  { id: 4, name: 'Sports', slug: 'sports', icon: 'Trophy', eventsCount: 12, color: '#D4A574' },
  { id: 5, name: 'Art', slug: 'art', icon: 'Palette', eventsCount: 20, color: '#A0522D' },
]

export const artistsData = [
  { id: 1, name: 'Ali Zafar', category: 'Music', events: 15, rating: 4.8, verified: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 2, name: 'Atif Aslam', category: 'Music', events: 20, rating: 4.9, verified: true, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 3, name: 'Shoaib Akhtar', category: 'Sports', events: 8, rating: 4.5, verified: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { id: 4, name: 'Fawad Khan', category: 'Theater', events: 12, rating: 4.7, verified: false, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { id: 5, name: 'Mehwish Hayat', category: 'Theater', events: 10, rating: 4.6, verified: true, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
]

export const ticketsData = [
  { id: 'TKT-001', event: 'Jazz Night Karachi', holder: 'Ali Khan', type: 'VIP', status: 'valid', checkInTime: null },
  { id: 'TKT-002', event: 'Jazz Night Karachi', holder: 'Sarah Ahmed', type: 'General', status: 'used', checkInTime: '2024-06-15T20:15:00' },
  { id: 'TKT-003', event: 'Sufi Music Festival', holder: 'Hassan Raza', type: 'VIP', status: 'valid', checkInTime: null },
  { id: 'TKT-004', event: 'Pottery Workshop', holder: 'Fatima Ali', type: 'Standard', status: 'cancelled', checkInTime: null },
  { id: 'TKT-005', event: 'Comedy Night Lahore', holder: 'Usman Tariq', type: 'General', status: 'valid', checkInTime: null },
]

export const usersData = [
  { id: 1, name: 'Ali Khan', email: 'ali.khan@email.com', phone: '+92-300-1234567', orders: 12, joinedDate: '2024-01-15', status: 'active', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: 2, name: 'Sarah Ahmed', email: 'sarah.ahmed@email.com', phone: '+92-301-2345678', orders: 8, joinedDate: '2024-02-20', status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: 3, name: 'Hassan Raza', email: 'hassan.raza@email.com', phone: '+92-302-3456789', orders: 5, joinedDate: '2024-03-10', status: 'blocked', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { id: 4, name: 'Fatima Ali', email: 'fatima.ali@email.com', phone: '+92-303-4567890', orders: 15, joinedDate: '2023-12-05', status: 'active', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { id: 5, name: 'Usman Tariq', email: 'usman.tariq@email.com', phone: '+92-304-5678901', orders: 3, joinedDate: '2024-04-01', status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
]

export const organizersData = [
  { id: 1, name: 'EventPro Pakistan', email: 'contact@eventpro.pk', events: 25, revenue: 1500000, commission: 15, status: 'approved' },
  { id: 2, name: 'Lahore Events', email: 'info@lahoreevents.pk', events: 18, revenue: 980000, commission: 12, status: 'approved' },
  { id: 3, name: 'Karachi Nights', email: 'hello@karachinights.pk', events: 12, revenue: 650000, commission: 10, status: 'pending' },
  { id: 4, name: 'Culture Connect', email: 'team@cultureconnect.pk', events: 8, revenue: 420000, commission: 15, status: 'suspended' },
]

export const bannersData = [
  { id: 1, title: 'Summer Festival 2024', link: '/events/summer-festival', position: 'hero', status: 'active', image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=200&fit=crop' },
  { id: 2, title: 'Workshop Week', link: '/workshops', position: 'middle', status: 'active', image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=200&fit=crop' },
  { id: 3, title: 'New Year Gala', link: '/events/new-year-gala', position: 'hero', status: 'inactive', image: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=400&h=200&fit=crop' },
]

export const couponsData = [
  { id: 1, code: 'SUMMER24', discount: 20, type: 'percentage', usage: 45, usageLimit: 100, expiry: '2024-08-31', status: 'active' },
  { id: 2, code: 'WELCOME50', discount: 500, type: 'fixed', usage: 120, usageLimit: 200, expiry: '2024-12-31', status: 'active' },
  { id: 3, code: 'EARLYBIRD', discount: 15, type: 'percentage', usage: 30, usageLimit: 50, expiry: '2024-06-15', status: 'inactive' },
]

export const notificationsData = [
  { id: 1, title: 'New order received', message: 'Order #ORD-2024-011 from Ayesha Malik', time: '2 min ago', read: false, type: 'order' },
  { id: 2, title: 'Event published', message: 'Cricket Tournament is now live', time: '15 min ago', read: false, type: 'event' },
  { id: 3, title: 'Payment failed', message: 'Order #ORD-2024-005 payment failed', time: '1 hour ago', read: true, type: 'payment' },
  { id: 4, title: 'New user registered', message: 'Zara Sheikh joined Bazm.inn', time: '2 hours ago', read: true, type: 'user' },
  { id: 5, title: 'Refund processed', message: 'Refund for Order #ORD-2024-007 completed', time: '3 hours ago', read: true, type: 'refund' },
]

export const revenueByCategory = [
  { name: 'Concerts', value: 850000 },
  { name: 'Theater', value: 620000 },
  { name: 'Workshops', value: 480000 },
  { name: 'Sports', value: 350000 },
  { name: 'Art', value: 200000 },
]

export const salesReportData = [
  { event: 'Jazz Night Karachi', tickets: 450, revenue: 2025000, avgPrice: 4500, date: '2024-06-15' },
  { event: 'Sufi Music Festival', tickets: 380, revenue: 1216000, avgPrice: 3200, date: '2024-06-20' },
  { event: 'Pottery Workshop', tickets: 320, revenue: 480000, avgPrice: 1500, date: '2024-06-22' },
  { event: 'Comedy Night Lahore', tickets: 290, revenue: 812000, avgPrice: 2800, date: '2024-06-25' },
  { event: 'Art Exhibition', tickets: 250, revenue: 200000, avgPrice: 800, date: '2024-06-28' },
]
