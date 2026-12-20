import type { Metadata } from 'next';
import { GoogleCheck } from '@/components/apex/GoogleCheck';
import { Facts, PriceList, Section, Shell, Start, Top } from '@/components/apex/blocks';

export const metadata: Metadata = {
    title: 'Profili i biznesit në Google, 40 € në muaj | Apex Agency',
    description: 'Orari, fotot dhe përshkrimi në rregull, postime të reja, përgjigje në vlerësime dhe QR kod për klientët. Kontrollin e parë e bëjmë falas.',
    alternates: { canonical: '/google/' },
};

export default function Page() {
    return (
        <Shell>
            <Top
                title="Kur të kërkojnë në Google, çka shohin?"
                lede="Orar i vjetër, foto të errëta, vlerësime pa përgjigje. Klienti e sheh këtë para se të të telefonojë. Ne e rregullojmë dhe e mbajmë në rregull."
                side={<GoogleCheck />}
            />
            <Section title="Çka bëjmë çdo muaj">
                <Facts items={[
                    { t: 'Të dhënat në rregull', d: 'Orari, edhe për festa, numri, adresa, vendi në hartë dhe përshkrimi.' },
                    { t: 'Foto dhe postime të reja', d: 'Që profili të duket i gjallë, jo i lënë pas dore.' },
                    { t: 'QR kod për vlerësime', d: 'E vendos në tavolinë ose te arka. Klienti e skanon dhe shkruan mendimin e vet.' },
                    { t: 'Përgjigje në vlerësime', d: 'Edhe për ato që nuk janë të mira. Përgjigjen e sheh ti e para.' },
                ]} />
                <p className="mt-10 max-w-2xl">Nuk blejmë vlerësime dhe nuk japim dhurata për to, sepse Google i fshin dhe mund ta bllokojë profilin. Edhe vendin e parë në Google nuk ta premton dot askush.</p>
            </Section>
            <Section title="Çmimi" tone="ice">
                <PriceList items={[{ name: 'Vetëm Google', price: '40 €', per: 'në muaj', text: 'Te paketa mujore prej 100 € për rrjete sociale, Google është brenda dhe nuk paguhet ndaras.' }]} />
            </Section>
            <Start
                steps={[
                    { t: 'Na shkruaj', d: 'Mjafton emri i biznesit në WhatsApp.' },
                    { t: 'E kontrollojmë profilin falas', d: 'Të tregojmë çka është në rregull dhe çka mungon.' },
                    { t: 'Ti vendos', d: 'Mund t’i rregullosh vetë, ose na e lë neve për 40 € në muaj.' },
                ]}
                msg="Përshëndetje! Dua kontrollin falas të profilit në Google. Biznesi im quhet: "
            />
        </Shell>
    );
}
