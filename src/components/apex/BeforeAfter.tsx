'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import s from './apex.module.css';

/** Phone photo and finished post of the same plate, lined up. The range input moves the edge. */
export function BeforeAfter() {
    const box = useRef<HTMLDivElement>(null);
    const range = useRef<HTMLInputElement>(null);
    const touched = useRef(false);

    const set = (v: number) => {
        box.current?.style.setProperty('--cut', `${v}%`);
        if (range.current) range.current.value = String(v);
    };

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let raf = 0;
        const start = performance.now();
        const run = (now: number) => {
            if (touched.current) return;
            const t = Math.min(1, Math.max(0, (now - start - 500) / 1400));
            const eased = 1 - Math.pow(1 - t, 3);
            set(96 - 51 * eased);
            if (t < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <figure className={s.compare}>
            <div className={s.compareBox} ref={box}>
                <Image src="/apex/ura-postim.webp" alt="Postimi i gatshëm për Restaurant Ura: Shije deti, e freskët" width={900} height={1125} priority />
                <div className={s.comparePhoto}>
                    <Image src="/apex/ura-foto.webp" alt="Fotoja e së njëjtës pjatë, e bërë me telefon" width={900} height={1125} priority />
                </div>
                <span className={s.compareEdge} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <input
                    ref={range}
                    type="range"
                    min={0}
                    max={100}
                    defaultValue={45}
                    aria-label="Krahaso foton nga telefoni me postimin e gatshëm"
                    onPointerDown={() => { touched.current = true; }}
                    onKeyDown={() => { touched.current = true; }}
                    onChange={(e) => { touched.current = true; set(Number(e.target.value)); }}
                />
            </div>
            <figcaption>
                <span>Fotoja nga telefoni</span>
                <span>Postimi gati</span>
            </figcaption>
        </figure>
    );
}
