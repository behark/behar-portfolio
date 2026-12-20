'use client';

import { useEffect } from 'react';
import { Shell, Top, WaButton } from '@/components/apex/blocks';
import s from '@/components/apex/apex.module.css';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
    useEffect(() => { console.error(error); }, [error]);

    return (
        <Shell>
            <Top
                title="Faqja nuk u hap"
                lede="Provo edhe një herë. Nëse nuk hapet, na shkruaj në WhatsApp."
                actions={<><button type="button" className={s.quietButton} onClick={reset}>Provo përsëri</button><WaButton /></>}
            />
        </Shell>
    );
}
