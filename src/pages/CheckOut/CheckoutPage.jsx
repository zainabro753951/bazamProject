import { Helmet } from 'react-helmet-async';
import CheckoutPageClient from './CheckoutPageClient';

// ─── SEO Metadata Config ───────────────────────────────────────────
const CHECKOUT_SEO = {
  title: "Checkout | Bazm.inn",
  description: "Complete your secure checkout for event tickets on Bazm.inn. Multiple payment options including Card, JazzCash, Easypaisa, and Bank Transfer.",
  keywords: ["checkout", "payment", "tickets", "bazm.inn", "secure payment"],
  ogTitle: "Checkout | Bazm.inn",
  ogDescription: "Complete your secure checkout for event tickets.",
  ogType: "website",
  canonical: "https://bazm.inn/checkout",
};

export default function CheckoutPage() {
  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>{CHECKOUT_SEO.title}</title>
        <meta name="description" content={CHECKOUT_SEO.description} />
        <meta name="keywords" content={CHECKOUT_SEO.keywords.join(', ')} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content={CHECKOUT_SEO.ogType} />
        <meta property="og:title" content={CHECKOUT_SEO.ogTitle} />
        <meta property="og:description" content={CHECKOUT_SEO.ogDescription} />
        <meta property="og:url" content={CHECKOUT_SEO.canonical} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={CHECKOUT_SEO.ogTitle} />
        <meta name="twitter:description" content={CHECKOUT_SEO.ogDescription} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={CHECKOUT_SEO.canonical} />
        
        {/* Structured Data for Checkout (Optional but recommended) */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CheckoutPage",
            "name": CHECKOUT_SEO.title,
            "description": CHECKOUT_SEO.description,
            "publisher": {
              "@type": "Organization",
              "name": "Bazm.inn",
              "url": "https://bazm.inn"
            },
            "potentialAction": {
              "@type": "BuyAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://bazm.inn/checkout"
              }
            }
          })}
        </script>
      </Helmet>
      
      {/* Render Client Component */}
      <CheckoutPageClient />
    </>
  );
}