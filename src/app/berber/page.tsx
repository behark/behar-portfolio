import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';
import { site } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Faqe interneti për berberë dhe sallone, nga 180 € | Apex Agency',
    description: 'Shërbimet, çmimet, galeria e punëve dhe terminet. Faqe për berberë dhe sallone në Kosovë.',
    alternates: { canonical: '/berber/' },
};

export default function Page() {
    return (
        <SectorLanding
            title="Më pak mesazhe, më shumë termine"
            lede="Çmimet, punët dhe orari janë në një vend. Klienti nuk të pyet për secilën gjë, veç e cakton terminin."
            facts={[
                { t: 'Çmimorja', d: 'E qartë, për secilin shërbim.' },
                { t: 'Galeria e punëve', d: 'Fotot më të mira, të renditura mirë.' },
                { t: 'Terminet', d: 'Me WhatsApp dhe telefon, ose me orare të lira në faqe.' },
                { t: 'Profili në Google', d: 'Lidhur me faqen, që të të gjejnë kur kërkojnë afër tyre.' },
            ]}
            example={site('Arbana Kabashi')}
            note="Sallon bukurie me çmime dhe galeri."
            bigger={{ name: 'Faqe me termine online', text: 'Klienti i sheh oraret e lira dhe e cakton vetë terminin.' }}
            msg="Përshëndetje! Dua një faqe për sallonin tim, që quhet: "
        />
    );
}
