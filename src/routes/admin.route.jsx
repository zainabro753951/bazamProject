import Dashboard from '@/pages/admin/Dashboard'
import EventsList from '@/pages/admin/EventsList'
import EventForm from '@/pages/admin/EventForm'
import WorkshopsList from '@/pages/admin/WorkshopsList'
import WorkshopForm from '@/pages/admin/WorkshopForm'
import VenuesList from '@/pages/admin/VenuesList'
import VenueForm from '@/pages/admin/VenueForm'
import CategoriesList from '@/pages/admin/CategoriesList'
import ArtistsList from '@/pages/admin/ArtistsList'
import OrdersList from '@/pages/admin/OrdersList'
import TicketsList from '@/pages/admin/TicketsList'
import UsersList from '@/pages/admin/UsersList'
import OrganizersList from '@/pages/admin/OrganizersList'
import BannersList from '@/pages/admin/BannersList'
import CouponsList from '@/pages/admin/CouponsList'
import SalesReport from '@/pages/admin/reports/SalesReport'
import EventAnalytics from '@/pages/admin/reports/EventAnalytics'
import SiteSettings from '@/pages/admin/settings/SiteSettings'
import PaymentSettings from '@/pages/admin/settings/PaymentSettings'

export const adminRoutes = [
  { index: true, element: <Dashboard /> },

  { path: "events", element: <EventsList /> },
  { path: "events/create", element: <EventForm /> },
  { path: "events/edit/:id", element: <EventForm /> },

  { path: "workshops", element: <WorkshopsList /> },
  { path: "workshops/create", element: <WorkshopForm /> },
  { path: "workshops/edit/:id", element: <WorkshopForm /> },

  { path: "venues", element: <VenuesList /> },
  { path: "venues/create", element: <VenueForm /> },
  { path: "venues/edit/:id", element: <VenueForm /> },

  { path: "categories", element: <CategoriesList /> },
  { path: "artists", element: <ArtistsList /> },
  { path: "orders", element: <OrdersList /> },
  { path: "tickets", element: <TicketsList /> },
  { path: "users", element: <UsersList /> },
  { path: "organizers", element: <OrganizersList /> },
  { path: "banners", element: <BannersList /> },
  { path: "coupons", element: <CouponsList /> },

  { path: "reports/sales", element: <SalesReport /> },
  { path: "reports/events", element: <EventAnalytics /> },

  { path: "settings", element: <SiteSettings /> },
  { path: "settings/payment", element: <PaymentSettings /> },
];