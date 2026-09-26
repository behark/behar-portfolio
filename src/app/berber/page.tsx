import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';

export const metadata: Metadata = {
    title: 'Faqe me rezervime për berberë dhe sallone | Behar Kabashi',
    description: 'Faqe ku klienti sheh oraret e lira dhe rezervon vetë. Ju shihni terminet në telefon, dhe konfirmimi shkon automatikisht.',
};

export default function Page() {
    return (
        <SectorLanding
            sector='berberë dhe sallone'
            headline='Berber me termine online — pa mesazhe në Instagram gjithë ditën'
            intro='Faqe ku klienti sheh oraret e lira dhe rezervon vetë. Ju shihni terminet në telefon, dhe konfirmimi shkon automatikisht.'
            painPoints={['Mesazhe në Instagram dhe WhatsApp gjatë gjithë ditës', 'Klientë që nuk paraqiten pa lajmëruar', "Nuk keni vend ku t'i tregoni çmimet dhe punët tuaja", 'Klientët e rinj nuk ju gjejnë në Google']}
            includes={['Termine online me oraret e lira', 'Konfirmim automatik dhe kujtesë para termini', 'Galeri e punëve tuaja', 'Çmimore e qartë', 'Profil Google Maps i rregulluar']}
            example={{ name: 'GentleCutx', url: 'https://gentlecutx.com', image: '/projects/gentlecutx.webp', note: 'Faqe premium për berber, me rezervime online dhe dizajn të errët. Live tani.' }}
            price='Nga 200 euro për faqe të thjeshtë, 700 euro me termine online.'
            whatsappText='Pershendetje Behar, kam nje berber/sallon dhe dua nje faqe me termine online.'
        />
    );
}
