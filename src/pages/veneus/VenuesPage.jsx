import { Helmet } from 'react-helmet-async';
import VenuesPageClient from './VenuesPageClient';

// ─── SEO Metadata ──────────────────────────────────────────────────
const VENUES_SEO = {
  title: 'Event Venues in Pakistan | Bazm.inn',
  description:
    'Browse top event venues, auditoriums, stadiums, banquet halls, and theaters across Karachi, Lahore, Islamabad, and more cities in Pakistan.',
  keywords: [
    'event venues pakistan',
    'concert venues karachi',
    'wedding halls lahore',
    'conference centers islamabad',
    'bazm.inn venues',
  ],
  ogTitle: 'Event Venues in Pakistan | Bazm.inn',
  ogDescription: "Discover the perfect venue for your next event across Pakistan's major cities.",
  ogType: 'website',
  canonical: 'https://bazm.inn/venues',
};

export default function VenuesPage() {
  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>{VENUES_SEO.title}</title>
        <meta name="description" content={VENUES_SEO.description} />
        <meta name="keywords" content={VENUES_SEO.keywords.join(', ')} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content={VENUES_SEO.ogType} />
        <meta property="og:title" content={VENUES_SEO.ogTitle} />
        <meta property="og:description" content={VENUES_SEO.ogDescription} />
        <meta property="og:url" content={VENUES_SEO.canonical} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={VENUES_SEO.ogTitle} />
        <meta name="twitter:description" content={VENUES_SEO.ogDescription} />

        {/* Canonical URL */}
        <link rel="canonical" href={VENUES_SEO.canonical} />
      </Helmet>

      {/* Render Client Component */}
      <VenuesPageClient />
    </>
  );
}
