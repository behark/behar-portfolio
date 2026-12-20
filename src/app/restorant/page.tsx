import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';
import { site } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Faqe interneti për restorante, nga 180 € | Apex Agency',
    description: 'Meny online, foto, orar dhe rezervim tavoline. Dy restorante në Austri i kanë faqet tona në punë sot.',
    alternates: { canonical: '/restorant/' },
};

export default function Page() {
    return (
        <SectorLanding
            title="Menyja jote, në telefonin e klientit"
            lede="Klienti e sheh menynë, fotot dhe orarin para se të vijë. Për tavolinë të shkruan me një klik."
            facts={[
                { t: 'Meny online', d: 'Me çmime që ndryshohen lehtë, pa shtypur letra të reja.' },
                { t: 'Rezervim tavoline', d: 'Me WhatsApp, telefon ose direkt në faqe.' },
                { t: 'Foto të ushqimit', d: 'Nga telefoni yt, ose vijmë dhe i bëjmë vetë.' },
                { t: 'Në dy gjuhë', d: 'Nëse ke mysafirë nga diaspora ose turistë.' },
            ]}
            example={site('Istanbul Restaurant')}
            note="Meny e plotë dhe porosi me WhatsApp."
            bigger={{ name: 'Faqe me meny dhe rezervime', text: 'Menyja e plotë dhe rezervimi i tavolinës në faqe.' }}
            msg="Përshëndetje! Dua një faqe për restorantin tim, që quhet: "
        />
    );
}
