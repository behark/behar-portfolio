import type { Metadata } from 'next';
import { IntlLanding } from '@/components/IntlLanding';

export const metadata: Metadata = {
    title: 'Behar Kabashi — Web Developer & Automation, Kosovo',
    description:
        'Websites with online booking for small businesses, plus automation with n8n, Python and the Claude/OpenAI APIs. Nine client sites live in Kosovo, Austria and Finland.',
    alternates: { canonical: '/en' },
};

export default function Page() {
    return (
        <IntlLanding
            locale="en"
            title="Websites with online booking — live within a week"
            subtitle="Customers book themselves and the confirmation goes out automatically by WhatsApp and email. I build sites that bring customers, not just sites that look good."
            proof="Nine client sites live in Kosovo, Austria and Finland"
            workTitle="Client work that is live today"
            servicesTitle="What I do"
            services={[
                'Websites with online booking (slots, availability, confirmations)',
                'Automatic WhatsApp and email confirmations (Twilio)',
                'Automation: n8n, Python, webhooks, REST APIs',
                'AI in real workflows: Claude and OpenAI APIs with strict output checks',
                'Google Maps profile and local search',
                'Hosting, maintenance and support after launch',
            ]}
            pricingTitle="Pricing"
            pricing={[
                '€200 — one-page site + Google Maps profile, ready in 48 hours',
                '€700 — full site with online booking and automatic confirmation',
                '€2,000+ — custom systems, dashboards, integrations',
                '€30/hour — white-label work for agencies',
            ]}
            aboutTitle="About me"
            about="I am Behar Kabashi, a self-taught full-stack developer from Mitrovicë, Kosovo, with a registered business. I have been building since 2023 and also run eight Python services 24/7 on my own Linux server. Stack: Next.js, React, TypeScript, Node.js, PostgreSQL, Python. I work AI-assisted every day and test everything myself before it ships."
            contactTitle="Contact"
            contactLine="Tell me briefly what you need — you will get an answer the same day."
            ctaWhatsApp="Message on WhatsApp"
            ctaEmail="Send an email"
        />
    );
}
