import CartPage from '@/pages/cart/CartPage';
import CheckoutPage from '@/pages/CheckOut/CheckoutPage';
import EventDetailPage from '@/pages/Events/EventsDetailPage';
import EventsPage from '@/pages/Events/EventsPage';
import HomePage from '@/pages/home/HomePage';
import ListEventPage from '@/pages/listEvent/ListEventPage';
import OrderSuccessPage from '@/pages/orderSuccess/OrderSuccessPage';
import VenuesPage from '@/pages/veneus/VenuesPage';
import ProfilePage from '../pages/profile/ProfilePage';

const ClientRoutes = [
  {
    element: <HomePage />,
    path: '/',
  },
  {
    element: <EventsPage />,
    path: '/events',
  },
  {
    element: <EventDetailPage />,
    path: '/event/:slug',
  },

  {
    element: <VenuesPage />,
    path: '/venues',
  },
  {
    element: <ListEventPage />,
    path: '/list-event',
  },
  {
    element: <CartPage />,
    path: '/cart',
  },

  {
    element: <CheckoutPage />,
    path: '/checkout',
  },
  {
    element: <OrderSuccessPage />,
    path: '/order-success',
  },
  {
    element: <ProfilePage />,
    path: '/profile',
  },
];

export default ClientRoutes;
