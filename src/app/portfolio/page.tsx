import type { Metadata } from 'next';
import { PortfolioPageContent } from '@/components/PortfolioPageContent';

export const metadata: Metadata = {
    title: 'Portfolio | Apex Agency — Projekte të Realizuara',
    description:
        'Projekte të realizuara nga Apex Agency — faqe web, platforma SaaS dhe zgjidhje dixhitale për biznese në Kosovë dhe Austri.',
};

export default function Portfolio() {
    return <PortfolioPageContent />;
}