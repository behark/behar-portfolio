import Link from 'next/link';
import { sites } from '@/lib/work';
import { Facts, PriceList, Section, SiteGrid, Top, WaButton, type PriceRow } from './apex/blocks';
import { Mark, PHONE } from './apex/shared';
import s from './apex/apex.module.css';

export interface IntlCopy {
    locale: 'de' | 'en';
    by: string;
    title: string;
    lede: string;
    cta: string;
    msg: string;
    workTitle: string;
    factsTitle: string;
    facts: { t: string; d: string }[];
    priceTitle: string;
    prices: PriceRow[];
    aboutTitle: string;
    about: string[];
}

export function IntlLanding(c: IntlCopy) {
    return (
        <div className={s.page} lang={c.locale}>
            <header className={s.header}>
                <nav className={s.nav}>
                    <Link href={`/${c.locale}`} className={s.brand}><Mark /><span>Apex Agency<small>{c.by}</small></span></Link>
                    <div className={s.langs}>
                        <Link href="/" hrefLang="sq">Shqip</Link>
                        <Link href="/de" hrefLang="de" aria-current={c.locale === 'de' ? 'page' : undefined}>Deutsch</Link>
                        <Link href="/en" hrefLang="en" aria-current={c.locale === 'en' ? 'page' : undefined}>English</Link>
                    </div>
                </nav>
            </header>
            <main id="main-content">
                <Top title={c.title} lede={c.lede} actions={<><WaButton msg={c.msg}>{c.cta}</WaButton><a className={s.quietButton} href="mailto:info@beharkabashi.com">info@beharkabashi.com</a></>} />
                <Section title={c.workTitle} tone="ice"><SiteGrid items={sites} lang={c.locale} /></Section>
                <Section title={c.factsTitle}><Facts items={c.facts} /></Section>
                <Section title={c.priceTitle} tone="ice"><PriceList items={c.prices} /></Section>
                <Section title={c.aboutTitle}><div className={s.plain}>{c.about.map((x) => <p key={x}>{x}</p>)}<p><WaButton msg={c.msg}>{c.cta}</WaButton></p></div></Section>
            </main>
            <footer className={s.footer}>
                <div className={s.legal}>
                    <p>© {new Date().getFullYear()} Apex Agency, Behar Kabashi B.I.<br />Dëshmorët e Kombit 53, 40000 Mitrovica, Kosovo</p>
                    <p><a href="tel:+38349333019">+383 {PHONE.slice(1)}</a></p>
                </div>
            </footer>
        </div>
    );
}
