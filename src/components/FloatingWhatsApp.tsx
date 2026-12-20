import { WA_START, WaIcon } from './apex/shared';
import s from './apex/apex.module.css';

export function FloatingWhatsApp() {
    return (
        <a href={WA_START} target="_blank" rel="noopener noreferrer" aria-label="Shkruaj në WhatsApp" className={s.float}>
            <WaIcon size={28} />
        </a>
    );
}
