import type { Metadata } from 'next';
import { ContactForm } from '@/components/apex/ContactForm';
import { Section, Shell, Top } from '@/components/apex/blocks';
import { PHONE, TEL } from '@/components/apex/shared';
import s from '@/components/apex/apex.module.css';

export const metadata: Metadata = {
    title: 'Kontakt | Apex Agency',
    description: 'WhatsApp dhe telefon 049 333 019. Dëshmorët e Kombit 53, Mitrovicë. E hënë deri të premte, 9:00 deri 18:00.',
    alternates: { canonical: '/contact/' },
};

export default function Page() {
    return (
        <Shell>
            <Top title="Na shkruaj ose na thirr" lede="Na trego emrin e biznesit dhe çka të duhet. Përgjigjen e merr nga Behari." />
            <Section>
                <div className={s.contact}>
                    <div><h2>Shkruaje këtu</h2><ContactForm /></div>
                    <div>
                        <h2>Ose direkt</h2>
                        <address>
                            <a className={s.bigPhone} href={TEL}>{PHONE}</a>
                            <p><a className="underline underline-offset-4" href="mailto:info@beharkabashi.com">info@beharkabashi.com</a></p>
                            <p>E hënë deri të premte<br />9:00 deri 18:00</p>
                            <p>Dëshmorët e Kombit 53<br />40000 Mitrovicë<br /><a className="font-bold underline underline-offset-4" href="https://www.google.com/maps?cid=17936039430425927577" target="_blank" rel="noopener noreferrer">Hape në Google Maps</a></p>
                        </address>
                    </div>
                </div>
            </Section>
        </Shell>
    );
}
