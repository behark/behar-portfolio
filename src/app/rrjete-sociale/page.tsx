import type { Metadata } from 'next';
import { Month } from '@/components/apex/Month';
import { Facts, PostGrid, PriceList, Section, Shell, Start, Top, WaButton } from '@/components/apex/blocks';
import { posts } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Menaxhim i rrjeteve sociale, 100 € në muaj | Apex Agency',
    description: '8 postime, 8 stories dhe 2 reels çdo muaj në Facebook dhe Instagram, me tekste në shqip. Dy postimet e para falas. Mitrovicë, Kosovë.',
    alternates: { canonical: '/rrjete-sociale/' },
};

const MSG = 'Përshëndetje! Dua 2 postimet falas. Biznesi im quhet: ';

export default function Page() {
    return (
        <Shell>
            <Top
                title="Facebook dhe Instagram, aktiv çdo javë"
                lede="Ti merresh me klientët, ne me postimet. I sheh para se të dalin, dhe asgjë nuk postohet pa të pëlqyer ty."
                actions={<WaButton msg={MSG}>Kërko 2 postime falas</WaButton>}
            />
            <Month />
            <Section title="Postime që i kemi bërë" tone="ice"><PostGrid items={posts} wrap /></Section>
            <Section title="Çka është brenda">
                <Facts items={[
                    { t: 'Dizajn për biznesin tënd', d: 'Me logon, ngjyrat dhe numrin tënd. Jo shabllon i njëjtë për të gjithë.' },
                    { t: 'Tekste në shqip', d: 'I shkruajmë ne. Ti vetëm i lexon dhe na thua po ose jo.' },
                    { t: 'Postimi', d: 'E postojmë ne në Facebook dhe Instagram, ose ta dërgojmë gati në WhatsApp.' },
                    { t: 'Profili në Google', d: 'Orari, fotot dhe përshkrimi në rregull, dhe një QR kod që klientët të lënë vlerësim.' },
                    { t: 'Foto dhe video', d: 'Na dërgon ato që i ke në telefon. Nëse nuk ke, vijmë dhe i bëjmë vetë.' },
                    { t: 'Raport çdo muaj', d: 'I shkurtër: sa veta të kanë parë dhe cili postim ka ecur më mirë.' },
                ]} />
            </Section>
            <Section title="Çmimi" tone="ice">
                <PriceList items={[
                    { name: 'Paketa mujore', price: '100 €', per: 'në muaj', text: 'Krejt çka shkruan më lart. Paguhet në fillim të muajit dhe mund ta ndalësh kur të duash.' },
                    { name: 'Reklama në Facebook dhe Instagram', price: '+50 €', per: 'në muaj', text: 'I bëjmë reklamat dhe i përcjellim. Buxhetin e reklamës e cakton ti dhe paguhet ndaras.' },
                ]} />
            </Section>
            <Start msg={MSG} />
        </Shell>
    );
}
