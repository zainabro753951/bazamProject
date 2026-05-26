import { Helmet } from 'react-helmet-async';
import OrderSuccessPageClient from './OrderSuccessPageClient';

// ─── SEO Metadata Config ───────────────────────────────────────────
const ORDER_SUCCESS_SEO = {
  title: 'Order Confirmed | Bazm.inn',
  description:
    'Your tickets have been confirmed. Download your tickets and QR codes for venue entry.',
  robots: 'noindex', // ✅ Important: Don't index order confirmation pages
  ogTitle: 'Order Confirmed | Bazm.inn',
  ogDescription: 'Your tickets have been confirmed successfully.',
  ogType: 'website',
  canonical: 'https://bazm.inn/order-success',
};

export default function OrderSuccessPage() {
  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>{ORDER_SUCCESS_SEO.title}</title>
        <meta name="description" content={ORDER_SUCCESS_SEO.description} />

        {/* ✅ Robots: noindex - Important for order pages */}
        <meta name="robots" content={ORDER_SUCCESS_SEO.robots} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content={ORDER_SUCCESS_SEO.ogType} />
        <meta property="og:title" content={ORDER_SUCCESS_SEO.ogTitle} />
        <meta property="og:description" content={ORDER_SUCCESS_SEO.ogDescription} />
        <meta property="og:url" content={ORDER_SUCCESS_SEO.canonical} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ORDER_SUCCESS_SEO.ogTitle} />
        <meta name="twitter:description" content={ORDER_SUCCESS_SEO.ogDescription} />

        {/* Canonical URL */}
        <link rel="canonical" href={ORDER_SUCCESS_SEO.canonical} />

        {/* ✅ Structured Data for Order Confirmation */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'OrderConfirmed',
            name: ORDER_SUCCESS_SEO.title,
            description: ORDER_SUCCESS_SEO.description,
            publisher: {
              '@type': 'Organization',
              name: 'Bazm.inn',
              url: 'https://bazm.inn',
            },
          })}
        </script>
      </Helmet>

      {/* Render Client Component */}
      <OrderSuccessPageClient />
    </>
  );
}
