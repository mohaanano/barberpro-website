import type { MetadataRoute } from 'next';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://barberpro.vercel.app';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['ar','fr','en'].map((l) => ({ url: `${SITE}/${l}`, lastModified: new Date(), alternates: { languages: { ar: `${SITE}/ar`, fr: `${SITE}/fr`, en: `${SITE}/en` } } }));
}
