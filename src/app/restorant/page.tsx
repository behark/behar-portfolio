import type { Metadata } from 'next';
import { SectorLanding } from '@/components/SectorLanding';

export const metadata: Metadata = {
    title: 'Faqe për restorante | Behar Kabashi',
    description: 'Faqe për restorante me meny, galeri dhe rezervim tavoline. Kam ndërtuar dy restorante në Austri dhe janë live sot.',
};

export default function Page() {
    return (
        <SectorLanding
            sector='restorante'
            headline='Restorant me meny online dhe rezervime — jo vetëm një faqe Facebook'
            intro='Faqe për restorante me meny, galeri dhe rezervim tavoline. Kam ndërtuar dy restorante në Austri dhe janë live sot.'
            painPoints={['Menyja vetëm në Facebook ose në foto të vjetra', 'Klientët telefonojnë për orare dhe çmime', 'Turistët nuk ju gjejnë në Google', 'Rezervimet humbin mes mesazheve']}
            includes={['Meny online që e ndryshoni lehtë', 'Rezervim tavoline ose kontakt i shpejtë', 'Galeri profesionale e ushqimit', 'Orare, lokacion dhe Google Maps', 'Faqe në dy gjuhë nëse ju duhet']}
            example={{ name: 'Istanbul Restaurant — Wels, Austri', url: 'https://www.istanbulrestaurant.at', image: '/projects/istanbulrestaurant.webp', note: 'Restorant në Austri: meny, galeri dhe kontakt, i optimizuar për telefon dhe për kërkim lokal. Live tani.' }}
            price='Nga 200 euro për faqe të thjeshtë, 700 euro me meny dhe rezervime.'
            whatsappText='Pershendetje Behar, kam nje restorant dhe dua nje faqe me meny online.'
        />
    );
}
