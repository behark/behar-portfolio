import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.beharkabashi.com';

    const pages: [string, number][] = [['', 1], ['rrjete-sociale', 0.9], ['google', 0.9], ['faqe-interneti', 0.9], ['punet', 0.8], ['restorant', 0.7], ['berber', 0.7], ['lavazh', 0.7], ['about', 0.6], ['contact', 0.6], ['de', 0.6], ['en', 0.6]];

    return pages.map(([path, priority]) => ({ url: path ? `${baseUrl}/${path}/` : `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'monthly', priority }));
}
