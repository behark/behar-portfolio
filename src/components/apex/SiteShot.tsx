import Image from 'next/image';
import type { Site } from '@/lib/work';
import s from './apex.module.css';

export function SiteShot({ site, note }: { site: Site; note: string }) {
    return (
        <a className={s.topShot} href={site.href} target="_blank" rel="noopener noreferrer">
            <Image src={site.src} alt={`Faqja e ${site.who}`} width={1000} height={625} priority />
            <span>{site.who}, {site.where}. {note}</span>
        </a>
    );
}
