export function StructuredData() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.beharkabashi.com';
    const offer = (name: string, price: string) => ({ '@type': 'Offer', name, price, priceCurrency: 'EUR' });

    const business = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'Apex Agency',
        legalName: 'Behar Kabashi B.I.',
        founder: { '@type': 'Person', name: 'Behar Kabashi' },
        url: siteUrl,
        telephone: '+38349333019',
        email: 'info@beharkabashi.com',
        address: { '@type': 'PostalAddress', streetAddress: 'Dëshmorët e Kombit 53', postalCode: '40000', addressLocality: 'Mitrovicë', addressCountry: 'XK' },
        openingHours: 'Mo-Fr 09:00-18:00',
        areaServed: { '@type': 'Country', name: 'Kosovo' },
        priceRange: '€40-€180',
        sameAs: ['https://www.facebook.com/apexdigitalagency0', 'https://www.instagram.com/apexagency.ks'],
        makesOffer: [offer('Rrjete sociale, paketa mujore', '100'), offer('Vetëm Google, në muaj', '40'), offer('Faqe interneti, nga', '180')],
    };

    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />;
}
