import type { Metadata } from 'next';
import { ApexHome } from '@/components/apex/ApexHome';

export const metadata: Metadata = {
    alternates: { canonical: '/', languages: { sq: '/', de: '/de/', en: '/en/' } },
};

export default function Home() {
  return <ApexHome />;
}
