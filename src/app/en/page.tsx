import type { Metadata } from 'next';
import { IntlLanding } from '@/components/IntlLanding';

export const metadata: Metadata = {
    title: 'Websites for small businesses, from €180 | Apex Agency',
    description: 'Websites for restaurants, taxis, salons and car dealers. Client sites in Austria, Finland, Montenegro and Kosovo.',
    alternates: { canonical: '/en/', languages: { sq: '/', de: '/de/', en: '/en/' } },
};

export default function Page() {
    return (
        <IntlLanding
            locale="en"
            by="by Behar Kabashi"
            title="Websites for small businesses"
            lede="For restaurants, taxis, salons and car dealers. Customers find your prices, hours and location, and reach you with one tap."
            cta="Message on WhatsApp"
            msg="Hello! I am interested in a website. My business: "
            workTitle="Sites you can open now"
            factsTitle="What you get"
            facts={[
                { t: 'Made for phones', d: 'That is where most customers open your site, so we start there.' },
                { t: 'WhatsApp and phone', d: 'Always on screen, no searching for the number.' },
                { t: 'More than one language', d: 'German and English, for example, as on Luigi Taxi.' },
                { t: 'Care after launch', d: 'Hosting is included for the first year, and we keep making changes for you.' },
            ]}
            priceTitle="Prices"
            prices={[
                { name: 'Simple website', price: 'from €180', per: 'one time', text: 'One page with photos, services, hours, map and WhatsApp.' },
                { name: 'With online booking', price: 'from €700', per: 'one time', text: 'Customers book by themselves and get a confirmation by email or WhatsApp.' },
                { name: 'For agencies', price: '€30', per: 'per hour', text: 'Development and automation behind the scenes, under your name.' },
            ]}
            aboutTitle="Who you work with"
            about={[
                'I am Behar Kabashi from Mitrovica, Kosovo, with a registered business. I have been building websites since 2023, and you talk directly to me.',
                'I also use AI tools in my work. I check every site myself before it goes live.',
            ]}
        />
    );
}
