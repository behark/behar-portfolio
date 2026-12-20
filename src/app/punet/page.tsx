import type { Metadata } from 'next';
import { PostGrid, Section, Shell, SiteGrid, Start, Top } from '@/components/apex/blocks';
import { posts, sites } from '@/lib/work';

export const metadata: Metadata = {
    title: 'Punët tona | Apex Agency',
    description: 'Postime për Restaurant Diamond, ENGY, Restaurant Ura dhe AUTO ANI, dhe faqe interneti në Kosovë, Austri, Finlandë dhe Mal të Zi.',
    alternates: { canonical: '/punet/' },
};

export default function Page() {
    return (
        <Shell>
            <Top title="Punët tona" lede="Postime që i kemi bërë për klientët, dhe faqe që mund t’i hapësh e t’i provosh vetë." />
            <Section title="Postime"><PostGrid items={posts} wrap /></Section>
            <Section title="Faqe interneti" tone="ice"><SiteGrid items={sites} /></Section>
            <Start />
        </Shell>
    );
}
