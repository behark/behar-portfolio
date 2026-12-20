'use client';

import { useState } from 'react';
import { WaIcon, wa } from './shared';
import s from './apex.module.css';

/** No server: the form writes the WhatsApp message, the visitor sends it. */
export function ContactForm() {
    const [name, setName] = useState('');
    const [need, setNeed] = useState('');

    return (
        <form
            className={s.form}
            onSubmit={(e) => {
                e.preventDefault();
                window.open(wa(`Përshëndetje! Biznesi im: ${name.trim()}\n${need.trim()}`), '_blank', 'noopener');
            }}
        >
            <label htmlFor="biznesi">Emri i biznesit</label>
            <input id="biznesi" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="organization" />
            <label htmlFor="nevoja">Çka të duhet?</label>
            <textarea id="nevoja" rows={4} value={need} onChange={(e) => setNeed(e.target.value)} required />
            <button type="submit" className={s.waButton}><WaIcon />Hape në WhatsApp</button>
            <p>Mesazhi hapet i shkruar në WhatsApp. Dërgohet vetëm kur ta shtypësh ti.</p>
        </form>
    );
}
