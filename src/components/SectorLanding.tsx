'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export interface SectorProps {
    sector: string;          // "lavazhe"
    headline: string;
    intro: string;
    painPoints: string[];
    includes: string[];
    example: { name: string; url: string; image: string; note: string };
    price: string;
    whatsappText: string;
}

export function SectorLanding(p: SectorProps) {
    const wa = `https://wa.me/38349333019?text=${encodeURIComponent(p.whatsappText)}`;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Navbar />
            <main id="main-content">
                <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
                        <span className="inline-block text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-3">
                            Për {p.sector}
                        </span>
                        <h1 className="heading-xl text-gray-900 dark:text-white mb-5">{p.headline}</h1>
                        <p className="body-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">{p.intro}</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">
                                Shkruani në WhatsApp
                            </a>
                            <a href="tel:+38349333019" className="btn-secondary px-7 py-3">
                                Telefono: 049 333 019
                            </a>
                        </div>
                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">{p.price}</p>
                    </div>
                </section>

                <section className="section-base">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">A ju ndodh kjo?</h2>
                            <ul className="space-y-3">
                                {p.painPoints.map((t) => (
                                    <li key={t} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <span className="text-red-500 mr-3">✕</span>{t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Çfarë merrni</h2>
                            <ul className="space-y-3">
                                {p.includes.map((t) => (
                                    <li key={t} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <span className="text-green-500 mr-3">✓</span>{t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="section-base bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
                            Shembull i vërtetë, live tani
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
                                <Image src={p.example.image} alt={p.example.name} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{p.example.name}</h3>
                                <p className="text-gray-700 dark:text-gray-300 mb-5">{p.example.note}</p>
                                <a href={p.example.url} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3">
                                    Hape faqen live
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section-base">
                    <div className="mx-auto max-w-3xl px-4 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Si fillojmë</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-6">
                            Më shkruani në WhatsApp emrin e biznesit dhe shërbimet që ofroni. Ju kthej një propozim
                            brenda ditës, dhe nëse pajtoheni, faqja është gati brenda javës.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">Shkruani në WhatsApp</a>
                            <Link href="/portfolio" className="btn-secondary px-7 py-3">Shiko 9 faqet e tjera</Link>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
