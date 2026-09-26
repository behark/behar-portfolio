import type { Metadata } from 'next';
import { IntlLanding } from '@/components/IntlLanding';

export const metadata: Metadata = {
    title: 'Behar Kabashi — Webentwicklung & Online-Buchungssysteme',
    description:
        'Websites mit Online-Buchung für kleine Unternehmen: Restaurants, Autowäsche, Friseure, Taxi. Neun Kundenseiten live in Kosovo, Österreich und Finnland.',
    alternates: { canonical: '/de' },
};

export default function Page() {
    return (
        <IntlLanding
            locale="de"
            title="Websites mit Online-Buchung — fertig in einer Woche"
            subtitle="Ihre Kunden buchen selbst, die Bestätigung geht automatisch per WhatsApp und E-Mail raus. Ich baue Websites, die Kunden bringen — nicht nur schön aussehen."
            proof="Neun Kundenseiten live in Kosovo, Österreich und Finnland"
            workTitle="Kundenprojekte, die heute live sind"
            servicesTitle="Was ich mache"
            services={[
                'Websites mit Online-Buchung (Termine, Slots, Bestätigungen)',
                'Automatische Bestätigungen per WhatsApp und E-Mail (Twilio)',
                'Zweisprachige Seiten (DE/EN) für österreichische Kunden',
                'Google-Maps-Profil und lokale Suche',
                'Anbindung an APIs und bestehende Systeme',
                'Wartung, Hosting und Support nach dem Launch',
            ]}
            pricingTitle="Preise"
            pricing={[
                '200 € — einseitige Website + Google-Maps-Profil, in 48 Stunden',
                '700 € — komplette Website mit Online-Buchung und automatischer Bestätigung',
                'Ab 2.000 € — individuelle Systeme, Dashboards, Integrationen',
                '30 €/Stunde — Zusammenarbeit mit Agenturen (White Label)',
            ]}
            aboutTitle="Über mich"
            about="Ich bin Behar Kabashi, selbstständiger Full-Stack-Entwickler aus Mitrovica im Kosovo, registriertes Gewerbe. Ich baue seit 2023 und betreibe außerdem acht Python-Dienste rund um die Uhr auf meinem eigenen Linux-Server. Stack: Next.js, React, TypeScript, Node.js, PostgreSQL, Python. Ich arbeite täglich KI-gestützt und teste alles selbst, bevor es live geht."
            contactTitle="Kontakt"
            contactLine="Schreiben Sie mir kurz, worum es geht — Sie bekommen noch am selben Tag eine Antwort."
            ctaWhatsApp="Auf WhatsApp schreiben"
            ctaEmail="E-Mail senden"
        />
    );
}
