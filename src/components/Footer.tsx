import Link from 'next/link';
import { Mark, PHONE, TEL, WA_START } from './apex/shared';
import s from './apex/apex.module.css';

export function Footer() {
    return (
        <footer className={s.footer}>
            <div className={s.footerGrid}>
                <div>
                    <p className={s.footerBrand}><Mark size={26} />Apex Agency</p>
                    <address>
                        Dëshmorët e Kombit 53<br />
                        40000 Mitrovicë, Kosovë<br />
                        <a href={TEL}>{PHONE}</a><br />
                        <a href="mailto:info@beharkabashi.com">info@beharkabashi.com</a>
                    </address>
                </div>
                <div>
                    <h2>Shërbimet</h2>
                    <ul>
                        <li><Link href="/rrjete-sociale">Rrjete sociale</Link></li>
                        <li><Link href="/google">Profili në Google</Link></li>
                        <li><Link href="/faqe-interneti">Faqe interneti</Link></li>
                        <li><Link href="/restorant">Faqe për restorante</Link></li>
                        <li><Link href="/berber">Faqe për berberë dhe sallone</Link></li>
                        <li><Link href="/lavazh">Faqe për lavazhe</Link></li>
                    </ul>
                </div>
                <div>
                    <h2>Apex Agency</h2>
                    <ul>
                        <li><Link href="/punet">Punët tona</Link></li>
                        <li><Link href="/about">Rreth nesh</Link></li>
                        <li><Link href="/contact">Kontakt</Link></li>
                        <li><Link href="/de" hrefLang="de">Deutsch</Link></li>
                        <li><Link href="/en" hrefLang="en">English</Link></li>
                    </ul>
                </div>
                <div>
                    <h2>Na ndiq</h2>
                    <ul>
                        <li><a href="https://www.facebook.com/apexdigitalagency0" target="_blank" rel="noopener noreferrer">Facebook</a></li>
                        <li><a href="https://www.instagram.com/apexagency.ks" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        <li><a href={WA_START} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
                    </ul>
                </div>
            </div>
            <div className={s.legal}>
                <p>© {new Date().getFullYear()} Apex Agency. Behar Kabashi B.I., i regjistruar në ARBK.</p>
                <p>
                    <Link href="/privacy">Privatësia</Link>
                    <Link href="/terms">Kushtet</Link>
                    <Link href="/cookies">Cookies</Link>
                </p>
            </div>
        </footer>
    );
}
