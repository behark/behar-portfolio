import type { Metadata } from 'next';
import Link from 'next/link';
import { Facts, PriceList, Section, Shell, SiteGrid, Start, Top, WaButton } from '@/components/apex/blocks';
import { SiteShot } from '@/components/apex/SiteShot';
import { site, sites } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Faqe interneti nga 180 € | Apex Agency',
    description: 'Faqe interneti për restorante, sallone, lavazhe dhe dyqane: foto, orar, hartë dhe WhatsApp. Hapen shpejt në telefon. Shiko faqet që i kemi ndërtuar.',
    alternates: { canonical: '/faqe-interneti/' },
};

const MSG = 'Përshëndetje! Dua një faqe interneti. Biznesi im quhet: ';

export default function Page() {
    return (
        <Shell>
            <Top
                title="Një faqe ku klienti gjen gjithçka"
                lede="Foto, çmime, orar dhe vendi në hartë. Me një klik të shkruan në WhatsApp ose të telefonon."
                actions={<WaButton msg={MSG} />}
                side={<SiteShot site={site('Luigi Taxi')} note="Klienti e llogarit vetë çmimin e rrugës." />}
            />
            <Section title="Çka është brenda">
                <Facts items={[
                    { t: 'E bërë për telefon', d: 'Shumica e klientëve e hapin në telefon, prandaj aty fillojmë.' },
                    { t: 'WhatsApp dhe telefon', d: 'Butoni është gjithmonë në ekran. Pa kërkuar numrin.' },
                    { t: 'Lidhur me Google', d: 'Vendi në hartë, orari dhe titujt që Google të kuptojë çka bën.' },
                    { t: 'Hostimi për vitin e parë', d: 'Është brenda në çmim, bashkë me lidhjen e sigurt.' },
                ]} />
            </Section>
            <Section title="Hape dhe provoje" tone="ice"><SiteGrid items={sites.filter((x) => x.who !== 'Luigi Taxi').slice(0, 6)} /></Section>
            <Section title="Çmimet">
                <PriceList items={[
                    { name: 'Faqe e thjeshtë', price: 'nga 180 €', per: 'një herë', text: 'Një faqe me foto, shërbime, orar, hartë dhe WhatsApp.' },
                    { name: 'Faqe me rezervime ose meny', price: 'nga 700 €', per: 'një herë', text: 'Klienti rezervon vetë ose e sheh menynë, dhe konfirmimi i vjen me email ose WhatsApp.' },
                ]} />
                <p className="mt-8">Shiko edhe faqet për <Link className="font-bold underline underline-offset-4" href="/restorant">restorante</Link>, <Link className="font-bold underline underline-offset-4" href="/berber">berberë dhe sallone</Link> dhe <Link className="font-bold underline underline-offset-4" href="/lavazh">lavazhe</Link>.</p>
            </Section>
            <Start
                steps={[
                    { t: 'Na shkruaj', d: 'Emri i biznesit dhe çka do të ketë faqja.' },
                    { t: 'E sheh faqen para se të dalë', d: 'Na thua çka të ndryshojmë.' },
                    { t: 'E lëshojmë', d: 'Me emrin tënd në internet, gati për klientë.' },
                ]}
                msg={MSG}
            />
        </Shell>
    );
}
