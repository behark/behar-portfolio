import type { Metadata } from 'next';
import { ContactPageContent } from '@/components/ContactPageContent';

export const metadata: Metadata = {
    title: 'Kontakt | Behar Kabashi — Zhvillim Web & IT',
    description:
        'Kontaktoni Behar Kabashi për oferta, bashkëpunime dhe zgjidhje dixhitale për biznesin tuaj.',
};

export default function Contact() {
    return <ContactPageContent />;
}