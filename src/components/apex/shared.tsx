export const PHONE = '049 333 019';
export const TEL = 'tel:+38349333019';

export const wa = (text: string) => `https://wa.me/38349333019?text=${encodeURIComponent(text)}`;
export const WA_START = wa('Përshëndetje! Dua të di më shumë për shërbimet e Apex Agency. Biznesi im quhet: ');

export function Mark({ size = 30 }: { size?: number }) {
    return (
        <svg viewBox="0 0 44 44" width={size} height={size} aria-hidden="true">
            <path d="M7 36 L22 8 L37 36 Z" fill="none" stroke="#4c8dff" strokeWidth="6" strokeLinejoin="round" />
        </svg>
    );
}

export function WaIcon({ size = 20 }: { size?: number }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.400-2.900c-.2-.4.200-.4.700-1.300a.5.500 0 0 0 0-.400l-.8-1.800c-.2-.5-.4-.400-.6-.400h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5.100 5.100 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.700 2.700 0 0 0 1.700-1.200 2.200 2.200 0 0 0 .2-1.200c-.1-.1-.3-.2-.6-.300Z" />
        </svg>
    );
}
