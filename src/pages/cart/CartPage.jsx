import { Helmet } from 'react-helmet-async';
import CartPageClient from './CartPageClient';

// ─── SEO Metadata Config ───────────────────────────────────────────
const CART_SEO = {
  title: 'Your Cart | Bazm.inn',
  description: 'Review your event tickets and proceed to secure checkout on Bazm.inn.',
  keywords: ['cart', 'tickets', 'checkout', 'bazm.inn'],
  ogTitle: 'Your Cart | Bazm.inn',
  ogDescription: 'Review your event tickets before checkout.',
  ogType: 'website',
  canonical: 'https://bazm.inn/cart',
};

export default function CartPage() {
  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>{CART_SEO.title}</title>
        <meta name="description" content={CART_SEO.description} />
        <meta name="keywords" content={CART_SEO.keywords.join(', ')} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content={CART_SEO.ogType} />
        <meta property="og:title" content={CART_SEO.ogTitle} />
        <meta property="og:description" content={CART_SEO.ogDescription} />
        <meta property="og:url" content={CART_SEO.canonical} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CART_SEO.ogTitle} />
        <meta name="twitter:description" content={CART_SEO.ogDescription} />

        {/* Canonical URL */}
        <link rel="canonical" href={CART_SEO.canonical} />

        {/* Structured Data for Cart (Optional) */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: CART_SEO.title,
            description: CART_SEO.description,
            publisher: {
              '@type': 'Organization',
              name: 'Bazm.inn',
              url: 'https://bazm.inn',
            },
          })}
        </script>
      </Helmet>

      {/* Render Client Component */}
      <CartPageClient />
    </>
  );
}
