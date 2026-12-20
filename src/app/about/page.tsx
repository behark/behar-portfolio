import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Shell, Start, Top, Section } from '@/components/apex/blocks';
import s from '@/components/apex/apex.module.css';

export const metadata: Metadata = {
    title: 'Rreth nesh | Apex Agency',
    description: 'Apex Agency është biznesi i Behar Kabashit në Mitrovicë: rrjete sociale, Google dhe faqe interneti për bizneset lokale.',
    alternates: { canonical: '/about/' },
};

export default function Page() {
    return (
        <Shell>
            <Top
                title="Jam Behar Kabashi, nga Mitrovica"
                lede="Apex Agency është biznesi im. Kujdesem për rrjetet sociale, Google-in dhe faqet e bizneseve lokale."
                side={<Image className={s.portrait} src="/images/behar.webp" alt="Behar Kabashi" width={900} height={900} priority />}
            />
            <Section>
                <div className={s.plain}>
                    <p>Nga viti 2023 ndërtoj faqe interneti. Sot faqet e mia punojnë në Kosovë, Austri, Finlandë dhe Mal të Zi: taksi, restorante, auto sallone, lavazh dhe sallon bukurie.</p>
                    <p>Shpesh pronarët më thonin të njëjtën gjë: faqja është mirë, por në Facebook dhe Instagram nuk kemi kohë me postu. Prandaj tash e bëjmë edhe atë.</p>
                    <p>Në punë përdor edhe mjete me inteligjencë artificiale. Çdo postim dhe çdo faqe e kontrolloj vetë para se të dalë, dhe ti e sheh i pari.</p>
                    <p><Link href="/punet">Shiko punët tona</Link></p>
                    <p className={s.note}>Behar Kabashi B.I., i regjistruar në ARBK. Kodet e aktivitetit: 62.01, 63.11, 73.11 dhe 74.10.</p>
                </div>
            </Section>
            <Start />
        </Shell>
    );
}
