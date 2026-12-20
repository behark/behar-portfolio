import Link from 'next/link';
import { posts, sites } from '@/lib/work';
import { BeforeAfter } from './BeforeAfter';
import { Month } from './Month';
import { PostGrid, PriceList, Shell, SiteGrid, Start, WaButton } from './blocks';
import { wa } from './shared';
import s from './apex.module.css';

const ask = (msg: string) => <a href={wa(msg)} target="_blank" rel="noopener noreferrer">Pyet në WhatsApp</a>;

const prices = [
    { name: 'Rrjete sociale', price: '100 €', per: 'në muaj', text: '8 postime, 8 stories dhe 2 reels në Facebook dhe Instagram. Brenda janë edhe profili në Google dhe QR kodi për vlerësime.', link: <><Link href="/rrjete-sociale">Shiko paketën</Link>{ask('Përshëndetje! Më intereson paketa mujore 100 €. Biznesi im quhet: ')}</> },
    { name: 'Vetëm Google', price: '40 €', per: 'në muaj', text: 'Orari, fotot dhe përshkrimi në rregull, postime të reja, përgjigje në vlerësime dhe QR kod për klientët.', link: <><Link href="/google">Shiko çka bëjmë</Link>{ask('Përshëndetje! Më intereson paketa Google 40 €. Biznesi im quhet: ')}</> },
    { name: 'Reklama', price: '+50 €', per: 'në muaj', text: 'I bëjmë reklamat dhe i përcjellim. Buxhetin e reklamës e cakton ti dhe paguhet ndaras.', link: ask('Përshëndetje! Dua të di më shumë për reklamat. Biznesi im quhet: ') },
    { name: 'Faqe interneti', price: 'nga 180 €', per: 'një herë', text: 'Faqe me foto, orar, hartë dhe buton për WhatsApp. Hapet shpejt edhe në telefon.', link: <><Link href="/faqe-interneti">Shiko faqet</Link>{ask('Përshëndetje! Dua një faqe interneti. Biznesi im quhet: ')}</> },
];

export function ApexHome() {
    return (
        <Shell>
            <section className={s.hero}>
                <div className={s.heroInner}>
                    <div className={s.heroText}>
                        <h1>Ti puno.<br /><span>Ne postojmë.</span></h1>
                        <p>Kujdesemi për Facebook-un, Instagramin dhe Google-in e biznesit tënd. Dy postimet e para i bëjmë falas.</p>
                        <div className={s.actions}>
                            <WaButton />
                            <a className={s.quietButton} href="#cmimet">Shiko çmimet</a>
                        </div>
                    </div>
                    <BeforeAfter />
                </div>
            </section>
            <Month />
            <section id="punet" className={s.work}>
                <div className={s.wide}>
                    <h2>Postime që i kemi bërë</h2>
                    <PostGrid items={posts.slice(0, 5)} />
                    <h2>Faqe që mund t&apos;i hapësh tani</h2>
                    <SiteGrid items={sites.slice(0, 4)} />
                    <p className={s.more}>Deri tani kemi ndërtuar mbi 100 projekte. <Link href="/punet">Shiko edhe të tjera</Link></p>
                </div>
            </section>
            <section id="cmimet" className={s.prices}>
                <div className={s.narrow}><h2>Çmimet</h2><PriceList items={prices} /></div>
            </section>
            <Start />
        </Shell>
    );
}
