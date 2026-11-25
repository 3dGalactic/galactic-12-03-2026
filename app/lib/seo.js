// Shared helper so every page gets its own title, description, canonical URL
// and social tags. Child-page `openGraph` / `twitter` replace the layout's
// versions entirely in Next.js, so the default share image is re-added here.
const SITE_URL = 'https://galactic-3d.com';
const DEFAULT_IMAGE = `${SITE_URL}/articles/aerospace-future.png`;

export function buildMetadata({ title, description, path }) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Galactic 3D`;
  return {
    title, // layout.js template appends " | Galactic 3D"
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: 'Galactic 3D',
      locale: 'en_IN',
      type: 'website',
      images: [{ url: DEFAULT_IMAGE, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [DEFAULT_IMAGE],
      creator: '@Galactic3D',
    },
  };
}
