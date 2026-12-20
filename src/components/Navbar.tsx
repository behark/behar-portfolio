'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Mark, WA_START, WaIcon } from './apex/shared';
import s from './apex/apex.module.css';

const items = [
    { href: '/rrjete-sociale', label: 'Rrjete sociale' },
    { href: '/google', label: 'Google' },
    { href: '/faqe-interneti', label: 'Faqe interneti' },
    { href: '/punet', label: 'Punët tona' },
    { href: '/contact', label: 'Kontakt' },
];

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className={s.header}>
            <nav className={s.nav} aria-label="Menyja kryesore">
                <Link href="/" className={s.brand} aria-label="Apex Agency, ballina">
                    <Mark />
                    <span>
                        Apex Agency
                        <small>nga Behar Kabashi</small>
                    </span>
                </Link>
                <button type="button" className={s.menuButton} aria-expanded={open} aria-controls="menyja" onClick={() => setOpen(!open)}>
                    {open ? 'Mbyll' : 'Menyja'}
                </button>
                <div id="menyja" className={`${s.links} ${open ? s.linksOpen : ''}`}>
                    {items.map((i) => (
                        <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>
                    ))}
                    <a className={s.navWa} href={WA_START} target="_blank" rel="noopener noreferrer"><WaIcon size={18} />WhatsApp</a>
                </div>
            </nav>
        </header>
    );
}
