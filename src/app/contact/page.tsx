import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/ContactPageContent';

export const metadata: Metadata = {
    title: 'Kontakt | Apex Agency — Zhvillim Web & IT',
    description:
        'Kontaktoni Apex Agency për oferta, bashkëpunime dhe zgjidhje dixhitale për biznesin tuaj.',
};

export default function Contact() {
    return <ContactPageContent />;
}