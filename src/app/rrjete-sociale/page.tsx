import type { Metadata } from 'next';
import { SocialMediaLanding } from '@/components/SocialMediaLanding';

export const metadata: Metadata = {
    title: 'Menaxhim i rrjeteve sociale 100€/muaj | Behar Kabashi',
    description: 'Postime, reels dhe stories në shqip për biznese lokale në Kosovë. 2 postime provë falas. 100€ në muaj.',
    alternates: { canonical: 'https://www.beharkabashi.com/rrjete-sociale' },
};

export default function Page() {
    return <SocialMediaLanding />;
}
