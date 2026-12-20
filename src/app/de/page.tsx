import type { Metadata } from 'next';
import { IntlLanding } from '@/components/IntlLanding';

export const metadata: Metadata = {
    title: 'Websites für kleine Unternehmen, ab 180 € | Apex Agency',
    description: 'Websites für Restaurants, Taxis, Salons und Autohäuser. Kundenseiten in Österreich, Finnland, Montenegro und im Kosovo.',
    alternates: { canonical: '/de/', languages: { sq: '/', de: '/de/', en: '/en/' } },
};

export default function Page() {
    return (
        <IntlLanding
            locale="de"
            by="von Behar Kabashi"
            title="Websites für kleine Unternehmen"
            lede="Für Restaurants, Taxis, Salons und Autohäuser. Ihre Kunden finden Preise, Öffnungszeiten und Standort und melden sich mit einem Klick."
            cta="Auf WhatsApp schreiben"
            msg="Guten Tag! Ich interessiere mich für eine Website. Mein Unternehmen: "
            workTitle="Seiten, die Sie jetzt öffnen können"
            factsTitle="Was Sie bekommen"
            facts={[
                { t: 'Für das Handy gemacht', d: 'Dort öffnen die meisten Kunden Ihre Seite, also beginnen wir dort.' },
                { t: 'WhatsApp und Telefon', d: 'Immer sichtbar, ohne die Nummer zu suchen.' },
                { t: 'Zweisprachig', d: 'Zum Beispiel Deutsch und Englisch, wie bei Luigi Taxi.' },
                { t: 'Betreuung', d: 'Hosting im ersten Jahr inklusive. Änderungen machen wir auch nach dem Start.' },
            ]}
            priceTitle="Preise"
            prices={[
                { name: 'Einfache Website', price: 'ab 180 €', per: 'einmalig', text: 'Eine Seite mit Fotos, Leistungen, Öffnungszeiten, Karte und WhatsApp.' },
                { name: 'Mit Online-Buchung', price: 'ab 700 €', per: 'einmalig', text: 'Kunden buchen selbst und bekommen eine Bestätigung per E-Mail oder WhatsApp.' },
                { name: 'Für Agenturen', price: '30 €', per: 'pro Stunde', text: 'Umsetzung im Hintergrund, unter Ihrem Namen.' },
            ]}
            aboutTitle="Wer dahinter steht"
            about={[
                'Ich bin Behar Kabashi aus Mitrovica im Kosovo, mit eingetragenem Gewerbe. Seit 2023 baue ich Websites. Sie sprechen direkt mit mir, auf Deutsch oder Englisch.',
                'Bei der Arbeit nutze ich auch KI-Werkzeuge. Jede Seite prüfe ich selbst, bevor sie online geht.',
            ]}
        />
    );
}
