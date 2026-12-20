import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';
import { site } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Faqe interneti për lavazhe, nga 180 € | Apex Agency',
    description: 'Shërbimet, çmimet dhe terminet në një faqe. Shiko faqen që e kemi ndërtuar për një lavazh në Helsinki.',
    alternates: { canonical: '/lavazh/' },
};

export default function Page() {
    return (
        <SectorLanding
            title="Terminet pa e ndalur punën"
            lede="Klienti i sheh shërbimet, çmimet dhe sa zgjasin. Pastaj e cakton terminin me WhatsApp, telefon ose direkt në faqe."
            facts={[
                { t: 'Shërbimet me çmime', d: 'Edhe sa zgjat secili, që klienti ta dijë para se të vijë.' },
                { t: 'Termine', d: 'Me WhatsApp dhe telefon, ose me sistem rezervimesh në faqe.' },
                { t: 'Ndizet dhe fiket', d: 'Kur ke shumë punë, rezervimet në faqe i ndalim me një buton.' },
                { t: 'Profili në Google', d: 'Vendi në hartë dhe orari, që të të gjejnë lehtë.' },
            ]}
            example={site('Kiilto & Loisto')}
            note="Këtë sezon terminet i merr me telefon dhe WhatsApp."
            bigger={{ name: 'Faqe me rezervime online', text: 'Klienti zgjedh shërbimin dhe orarin, dhe konfirmimi i vjen me email ose WhatsApp.' }}
            msg="Përshëndetje! Dua një faqe për lavazhin tim, që quhet: "
        />
    );
}
