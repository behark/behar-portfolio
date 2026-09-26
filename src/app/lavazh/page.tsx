import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';

export const metadata: Metadata = {
    title: 'Faqe me rezervime për lavazhe | Behar Kabashi',
    description: 'Ndërtoj faqe për lavazhe ku klienti zgjedh shërbimin dhe orarin, dhe konfirmimi i shkon automatikisht me WhatsApp dhe email. Punon prej një viti për një lavazh në Helsinki.',
};

export default function Page() {
    return (
        <SectorLanding
            sector='lavazhe'
            headline='Lavazh me rezervime online — klientët zgjedhin orarin vetë'
            intro='Ndërtoj faqe për lavazhe ku klienti zgjedh shërbimin dhe orarin, dhe konfirmimi i shkon automatikisht me WhatsApp dhe email. Punon prej një viti për një lavazh në Helsinki.'
            painPoints={['Telefoni bie gjatë punës dhe ju duhet të ndaleni', 'Terminet shkruhen në letër ose në kokë', 'Klientët vijnë kur ju jeni plot', 'Nuk dini sa klientë ju humbin pas orarit']}
            includes={['Rezervim online 24/7, edhe kur jeni duke punuar', 'Konfirmim automatik me WhatsApp dhe email', 'Lista e shërbimeve me çmime dhe kohëzgjatje', "Profil Google Maps i rregulluar që t'ju gjejnë", 'Faqe e shpejtë në telefon']}
            example={{ name: 'Kiilto & Loisto — Helsinki', url: 'https://kiiltoloisto.fi', image: '/projects/kiiltoloisto.webp', note: 'Lavazh në Helsinki. Klienti zgjedh shërbimin dhe orarin, rezervimi ruhet në databazë dhe konfirmimi shkon automatikisht. Live rreth një vit.' }}
            price='Nga 200 euro për faqe të thjeshtë, 700 euro me sistem rezervimesh.'
            whatsappText='Pershendetje Behar, kam nje lavazh dhe dua nje faqe me rezervime online.'
        />
    );
}
