'use client';

import { useState } from 'react';
import { WaIcon, wa } from './shared';
import s from './apex.module.css';

const ITEMS = ['Orari është i saktë', 'Numri i telefonit hapet me një klik', 'Ka foto të reja nga ky vit', 'Vendi në hartë është i saktë', 'Ka vlerësime të reja këtë muaj', 'Çdo vlerësim ka përgjigje'];

/** Owners open their own Google profile and tick what is fine. The message carries what is missing. */
export function GoogleCheck() {
    const [ok, setOk] = useState<string[]>([]);
    const missing = ITEMS.filter((x) => !ok.includes(x));
    const msg = missing.length
        ? `Përshëndetje! E kontrollova profilin tim në Google dhe këto nuk janë në rregull:\n${missing.map((x) => `- ${x}`).join('\n')}\nBiznesi im quhet: `
        : 'Përshëndetje! Profili im në Google është në rregull, por dua ta mbaj ashtu. Biznesi im quhet: ';

    return (
        <form className={s.check} onSubmit={(e) => e.preventDefault()}>
            <fieldset>
                <legend>Kontrolloje profilin tënd</legend>
                <p>Kërko biznesin tënd në Google dhe shëno çka është në rregull.</p>
                {ITEMS.map((x) => (
                    <label key={x}>
                        <input type="checkbox" checked={ok.includes(x)} onChange={() => setOk(ok.includes(x) ? ok.filter((y) => y !== x) : [...ok, x])} />
                        {x}
                    </label>
                ))}
            </fieldset>
            <p className={s.checkResult} aria-live="polite"><strong>{ok.length} nga {ITEMS.length}</strong> në rregull</p>
            <a className={s.waButton} href={wa(msg)} target="_blank" rel="noopener noreferrer"><WaIcon />{missing.length ? 'Na dërgo çka mungon' : 'Shkruaj në WhatsApp'}</a>
        </form>
    );
}
