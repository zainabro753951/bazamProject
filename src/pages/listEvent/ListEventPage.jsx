import { Helmet } from 'react-helmet-async';
import ListEventPageClient from './ListEventPageClient';

// ─── SEO Metadata Config ───────────────────────────────────────────
const LIST_EVENT_SEO = {
  title: 'List Your Event | Bazm.inn',
  description:
    'List your concert, workshop, or event on Bazm.inn and reach thousands of attendees across Pakistan. Zero listing fees. Instant payouts.',
  keywords: [
    'list event pakistan',
    'sell tickets online',
    'event organizer pakistan',
    'bazm.inn list event',
  ],
  ogTitle: 'List Your Event | Bazm.inn',
  ogDescription: 'Reach thousands of attendees. Zero listing fees. Instant payouts.',
  ogType: 'website',
  canonical: 'https://bazm.inn/list-event',
};

export default function ListEventPage() {
  return (
    <>
      <Helmet>
        {/* Basic Meta Tags */}
        <title>{LIST_EVENT_SEO.title}</title>
        <meta name="description" content={LIST_EVENT_SEO.description} />
        <meta name="keywords" content={LIST_EVENT_SEO.keywords.join(', ')} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content={LIST_EVENT_SEO.ogType} />
        <meta property="og:title" content={LIST_EVENT_SEO.ogTitle} />
        <meta property="og:description" content={LIST_EVENT_SEO.ogDescription} />
        <meta property="og:url" content={LIST_EVENT_SEO.canonical} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={LIST_EVENT_SEO.ogTitle} />
        <meta name="twitter:description" content={LIST_EVENT_SEO.ogDescription} />

        {/* Canonical URL */}
        <link rel="canonical" href={LIST_EVENT_SEO.canonical} />

        {/* Structured Data (Optional but recommended for SEO) */}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: LIST_EVENT_SEO.title,
            description: LIST_EVENT_SEO.description,
            publisher: {
              '@type': 'Organization',
              name: 'Bazm.inn',
              url: 'https://bazm.inn',
            },
          })}
        </script>
      </Helmet>

      {/* Render Client Component */}
      <ListEventPageClient />
    </>
  );
}
