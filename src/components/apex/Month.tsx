import s from './apex.module.css';

type Kind = 'post' | 'story' | 'reel' | null;
const DAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];
// 8 posts, 8 stories, 2 reels: exactly what the 100 € package holds
const WEEK_A: Kind[] = ['story', 'post', null, 'story', 'post', null, null];
const WEEK_B: Kind[] = ['story', 'post', null, 'story', 'post', 'reel', null];
const MONTH = [WEEK_A, WEEK_B, WEEK_A, WEEK_B];
const NAMES = { post: 'Postim', story: 'Story', reel: 'Reel' };

export function Month() {
    return (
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
    );
}
