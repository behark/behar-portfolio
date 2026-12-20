import { Facts, PriceList, Section, Shell, Start, Top, WaButton } from './apex/blocks';
import { SiteShot } from './apex/SiteShot';
import type { Site } from '@/lib/work';

interface SectorProps {
    title: string;
    lede: string;
    facts: { t: string; d: string }[];
    example: Site;
    note: string;
    bigger: { name: string; text: string };
    msg: string;
}

export function SectorLanding(p: SectorProps) {
    return (
        <Shell>
            <Top title={p.title} lede={p.lede} actions={<WaButton msg={p.msg} />} side={<SiteShot site={p.example} note={p.note} />} />
            <Section title="Çka merr"><Facts items={p.facts} /></Section>
            <Section title="Çmimet" tone="ice">
                <PriceList items={[
                    { name: 'Faqe e thjeshtë', price: 'nga 180 €', per: 'një herë', text: 'Foto, shërbime, orar, hartë dhe WhatsApp.' },
                    { ...p.bigger, price: 'nga 700 €', per: 'një herë' },
                ]} />
            </Section>
            <Start
                steps={[
                    { t: 'Na shkruaj', d: 'Emri i biznesit dhe çka ofron.' },
                    { t: 'E sheh faqen para se të dalë', d: 'Na thua çka të ndryshojmë.' },
                    { t: 'E lëshojmë', d: 'Me emrin tënd në internet, gati për klientë.' },
                ]}
                msg={p.msg}
            />
        </Shell>
    );
}
