import Image from 'next/image';
import type { ReactNode } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import type { Post, Site } from '@/lib/work';
import { PHONE, TEL, WA_START, WaIcon, wa } from './shared';
import s from './apex.module.css';

export function Shell({ children }: { children: ReactNode }) {
    return (
        <div className={s.page}>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
        </div>
    );
}

export function WaButton({ msg, children = 'Shkruaj në WhatsApp' }: { msg?: string; children?: ReactNode }) {
    return <a className={s.waButton} href={msg ? wa(msg) : WA_START} target="_blank" rel="noopener noreferrer"><WaIcon />{children}</a>;
}

/** Top of every inner page. `side` is the real thing the page is about, when there is one. */
export function Top({ title, lede, actions, side }: { title: string; lede?: ReactNode; actions?: ReactNode; side?: ReactNode }) {
    return (
        <section className={side ? `${s.top} ${s.topSplit}` : s.top}>
            <div className={s.topInner}>
                <div>
                    <h1>{title}</h1>
                    {lede && <p>{lede}</p>}
                    {actions && <div className={s.actions}>{actions}</div>}
                </div>
                {side}
            </div>
        </section>
    );
}

export function Section({ title, tone, id, children }: { title?: string; tone?: 'ice'; id?: string; children: ReactNode }) {
    return (
        <section id={id} className={tone === 'ice' ? `${s.section} ${s.ice}` : s.section}>
            <div className={s.wide}>{title && <h2>{title}</h2>}{children}</div>
        </section>
    );
}

export function PostGrid({ items, wrap }: { items: Post[]; wrap?: boolean }) {
    return (
        <ul className={wrap ? s.postWall : s.posts} tabIndex={wrap ? undefined : 0} aria-label={wrap ? undefined : 'Postime që i kemi bërë'}>
            {items.map((p) => (
                <li key={p.src}><Image src={p.src} alt={`Postim për ${p.who}`} width={800} height={1000} /><span>{p.who}</span></li>
            ))}
        </ul>
    );
}

export function SiteGrid({ items, lang = 'sq' }: { items: Site[]; lang?: 'sq' | 'de' | 'en' }) {
    const where = (x: Site) => (lang === 'de' ? x.whereDe : lang === 'en' ? x.whereEn : x.where);
    const alt = { sq: 'Faqja e', de: 'Website von', en: 'Website of' }[lang];
    return (
        <ul className={s.sites}>
            {items.map((p) => (
                <li key={p.href}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                        <Image src={p.src} alt={`${alt} ${p.who}`} width={1000} height={625} />
                        <strong>{p.who}</strong><span>{where(p)}</span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

/** A list of what you get: short bold line, one plain sentence. */
export function Facts({ items }: { items: { t: string; d: string }[] }) {
    return <dl className={s.facts}>{items.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>;
}

export interface PriceRow { name: string; price: string; per: string; text: string; link?: ReactNode }
export function PriceList({ items }: { items: PriceRow[] }) {
    return (
        <ul className={s.priceList}>
            {items.map((p) => (
                <li key={p.name}>
                    <h3>{p.name}</h3>
                    <p className={s.price}>{p.price} <small>{p.per}</small></p>
                    <p className={s.priceText}>{p.text}</p>
                    {p.link && <p className={s.priceLinks}>{p.link}</p>}
                </li>
            ))}
        </ul>
    );
}

export function Steps({ items }: { items: { t: string; d: string }[] }) {
    return <ol className={s.steps}>{items.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>)}</ol>;
}

export const START = [
    { t: 'Na shkruaj', d: 'Mjafton emri i biznesit në WhatsApp.' },
    { t: 'I bëjmë 2 postime falas', d: 'Me fotot, logon dhe ngjyrat e tua.' },
    { t: 'Ti vendos', d: 'Nëse të pëlqejnë, vazhdojmë. Nëse jo, nuk paguan asgjë.' },
];

/** Dark closing band: how we start + who you talk to. */
export function Start({ steps = START, msg }: { steps?: { t: string; d: string }[]; msg?: string }) {
    return (
        <section className={s.start}>
            <div className={s.wrap}>
                <div><h2>Si fillojmë</h2><Steps items={steps} /></div>
                <div className={s.person}>
                    <p>Jam Behari. Apex Agency është biznesi im në Mitrovicë. Kur na shkruan, flet drejt me mua.</p>
                    <a className={s.bigPhone} href={TEL}>{PHONE}</a>
                    <p className={s.hours}>E hënë deri të premte, 9:00 deri 18:00<br />Dëshmorët e Kombit 53, Mitrovicë</p>
                    <WaButton msg={msg} />
                </div>
            </div>
        </section>
    );
}
