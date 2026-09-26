import type { Metadata } from 'next';
import { PortfolioPageContent } from '@/components/PortfolioPageContent';

export const metadata: Metadata = {
    title: 'Portfolio | Behar Kabashi — Projekte të Realizuara',
    description:
        'Projekte të realizuara nga Behar Kabashi — faqe web, platforma SaaS dhe zgjidhje dixhitale për biznese në Kosovë dhe Austri.',
};

export default function Portfolio() {
    return <PortfolioPageContent />;
}