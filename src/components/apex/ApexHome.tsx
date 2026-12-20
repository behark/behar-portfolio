import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BeforeAfter } from './BeforeAfter';
import { PHONE, TEL, WA_START, WaIcon, wa } from './shared';
import s from './apex.module.css';

type Kind = 'post' | 'story' | 'reel' | null;
const DAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];
// 8 posts, 8 stories, 2 reels: exactly what the 100 € package holds
const WEEK_A: Kind[] = ['story', 'post', null, 'story', 'post', null, null];
const WEEK_B: Kind[] = ['story', 'post', null, 'story', 'post', 'reel', null];
const MONTH = [WEEK_A, WEEK_B, WEEK_A, WEEK_B];
const NAMES = { post: 'Postim', story: 'Story', reel: 'Reel' };

const prices = [
    { name: 'Rrjete sociale', price: '100 €', per: 'në muaj', text: '8 postime, 8 stories dhe 2 reels në Facebook dhe Instagram. Brenda janë edhe profili në Google dhe QR kodi për vlerësime.', href: '/rrjete-sociale', link: 'Shiko paketën', msg: 'Përshëndetje! Më intereson paketa mujore 100 €. Biznesi im quhet: ' },
    { name: 'Vetëm Google', price: '40 €', per: 'në muaj', text: 'Orari, fotot dhe përshkrimi në rregull, postime të reja, përgjigje në vlerësime dhe QR kod për klientët.', msg: 'Përshëndetje! Më intereson paketa Google 40 €. Biznesi im quhet: ' },
    { name: 'Reklama', price: '+50 €', per: 'në muaj', text: 'I bëjmë reklamat dhe i përcjellim. Buxhetin e reklamës e cakton ti dhe paguhet ndaras.', msg: 'Përshëndetje! Dua të di më shumë për reklamat. Biznesi im quhet: ' },
    { name: 'Faqe interneti', price: 'nga 180 €', per: 'një herë', text: 'Faqe me foto, orar, hartë dhe buton për WhatsApp. Hapet shpejt edhe në telefon.', msg: 'Përshëndetje! Dua një faqe interneti. Biznesi im quhet: ' },
];

const posts = [
    { src: '/social/diamond-festat.webp', who: 'Restaurant Diamond' },
    { src: '/social/engy-a1.webp', who: 'Shkolla e gjuhëve ENGY' },
    { src: '/social/ura-peshk.webp', who: 'Restaurant Ura' },
    { src: '/social/autoani-audi.webp', who: 'AUTO ANI' },
    { src: '/social/medina-dhurata.webp', who: "Medina's Gift" },
];

const sites = [
    { src: '/apex/faqe-luigi.webp', who: 'Luigi Taxi', where: 'Wiener Neustadt, Austri', href: 'https://taxiluigi.at' },
    { src: '/apex/faqe-ani.webp', who: 'AUTO ANI', where: 'Mitrovicë', href: 'https://aniautosallon.com' },
    { src: '/apex/faqe-istanbul.webp', who: 'Istanbul Restaurant', where: 'Wels, Austri', href: 'https://www.istanbulrestaurant.at' },
    { src: '/apex/faqe-miamon.webp', who: 'Mia Mon', where: 'Schlierbach, Austri', href: 'https://www.miamon.at' },
];

const steps = [
    { t: 'Na shkruaj', d: 'Mjafton emri i biznesit në WhatsApp.' },
    { t: 'I bëjmë 2 postime falas', d: 'Me fotot, logon dhe ngjyrat e tua.' },
    { t: 'Ti vendos', d: 'Nëse të pëlqejnë, vazhdojmë. Nëse jo, nuk paguan asgjë.' },
];

export function ApexHome() {
    return (
        <div className={s.page}>
            <Navbar />
            <main id="main-content">
                <section className={s.hero}>
                    <div className={s.heroInner}>
                        <div className={s.heroText}>
                            <h1>Ti puno.<br /><span>Ne postojmë.</span></h1>
                            <p>Kujdesemi për Facebook-un, Instagramin dhe Google-in e biznesit tënd. Dy postimet e para i bëjmë falas.</p>
                            <div className={s.actions}>
                                <a className={s.waButton} href={WA_START} target="_blank" rel="noopener noreferrer"><WaIcon />Shkruaj në WhatsApp</a>
                                <a className={s.quietButton} href="#cmimet">Shiko çmimet</a>
                            </div>
                        </div>
                        <BeforeAfter />
                    </div>
                </section>

                <section className={s.month}>
                    <div className={s.wrap}>
                        <div className={s.monthText}>
                            <h2>Një muaj me ne</h2>
                            <p>Çdo javë del diçka e re, edhe kur ti nuk ke kohë. Na dërgon foto nga telefoni, ose vijmë dhe i bëjmë vetë.</p>
                            <dl className={s.legend}>
                                <div><dt><i className={s.post} />8 postime</dt><dd>me logon, ngjyrat dhe numrin tënd</dd></div>
                                <div><dt><i className={s.story} />8 stories</dt><dd>që klientët të të shohin shpesh</dd></div>
                                <div><dt><i className={s.reel} />2 reels</dt><dd>video të shkurtra me muzikë dhe tekst</dd></div>
                            </dl>
                        </div>
                        <table className={s.calendar}>
                            <caption>Shembull i një muaji</caption>
                            <thead><tr>{DAYS.map((d) => <th key={d} scope="col">{d}</th>)}</tr></thead>
                            <tbody>
                                {MONTH.map((week, w) => (
                                    <tr key={w}>{week.map((k, d) => <td key={d}>{k && <i className={s[k]}><span className={s.srOnly}>{NAMES[k]}</span></i>}</td>)}</tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="punet" className={s.work}>
                    <div className={s.wide}>
                        <h2>Postime që i kemi bërë</h2>
                        <ul className={s.posts} tabIndex={0} aria-label="Postime që i kemi bërë">
                            {posts.map((p) => (
                                <li key={p.src}><Image src={p.src} alt={`Postim për ${p.who}`} width={800} height={1000} /><span>{p.who}</span></li>
                            ))}
                        </ul>
                        <h2>Faqe që mund t&apos;i hapësh tani</h2>
                        <ul className={s.sites}>
                            {sites.map((p) => (
                                <li key={p.href}>
                                    <a href={p.href} target="_blank" rel="noopener noreferrer">
                                        <Image src={p.src} alt={`Faqja e ${p.who}`} width={1000} height={625} />
                                        <strong>{p.who}</strong><span>{p.where}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className={s.more}>Deri tani kemi ndërtuar mbi 100 projekte. <Link href="/portfolio">Shiko edhe të tjera</Link></p>
                    </div>
                </section>

                <section id="cmimet" className={s.prices}>
                    <div className={s.narrow}>
                        <h2>Çmimet</h2>
                        <ul>
                            {prices.map((p) => (
                                <li key={p.name}>
                                    <h3>{p.name}</h3>
                                    <p className={s.price}>{p.price} <small>{p.per}</small></p>
                                    <p className={s.priceText}>{p.text}</p>
                                    <p className={s.priceLinks}>
                                        {p.href && <Link href={p.href}>{p.link}</Link>}
                                        <a href={wa(p.msg)} target="_blank" rel="noopener noreferrer">Pyet në WhatsApp</a>
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={s.start}>
                    <div className={s.wrap}>
                        <div>
                            <h2>Si fillojmë</h2>
                            <ol className={s.steps}>
                                {steps.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>)}
                            </ol>
                        </div>
                        <div className={s.person}>
                            <p>Jam Behari. Apex Agency është biznesi im në Mitrovicë. Kur na shkruan, flet drejt me mua.</p>
                            <a className={s.bigPhone} href={TEL}>{PHONE}</a>
                            <p className={s.hours}>E hënë deri të premte, 9:00 deri 18:00<br />Dëshmorët e Kombit 53, Mitrovicë</p>
                            <a className={s.waButton} href={WA_START} target="_blank" rel="noopener noreferrer"><WaIcon />Shkruaj në WhatsApp</a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
