import Link from 'next/link';
import { Shell, Top } from '@/components/apex/blocks';
import s from '@/components/apex/apex.module.css';

export default function NotFound() {
    return <Shell><Top title="Kjo faqe nuk është këtu" lede="Mund të jetë zhvendosur. Fillo nga ballina, ose na shkruaj në WhatsApp." actions={<Link className={s.quietButton} href="/">Shko te ballina</Link>} /></Shell>;
}
