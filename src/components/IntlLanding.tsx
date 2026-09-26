'use client';

import Image from 'next/image';
import { projects } from '@/lib/projects';

export interface IntlCopy {
    locale: 'de' | 'en';
    title: string;
    subtitle: string;
    proof: string;
    workTitle: string;
    servicesTitle: string;
    services: string[];
    pricingTitle: string;
    pricing: string[];
    aboutTitle: string;
    about: string;
    contactTitle: string;
    contactLine: string;
    ctaWhatsApp: string;
    ctaEmail: string;
}

const clientIds = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function IntlLanding(c: IntlCopy) {
    const shown = projects.filter((p) => clientIds.includes(p.id));

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-sm">
                <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <a href="/" className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo-apex.svg" alt="" width={36} height={36} className="w-9 h-9 rounded-lg" />
                        <span className="font-bold text-gray-900 dark:text-white">Behar Kabashi</span>
                    </a>
                    <div className="flex items-center gap-3 text-sm font-medium">
                        <a href="/" className={c.locale === 'de' || c.locale === 'en' ? 'text-gray-500 hover:text-blue-600' : ''}>SQ</a>
                        <a href="/de" className={c.locale === 'de' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}>DE</a>
                        <a href="/en" className={c.locale === 'en' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}>EN</a>
                    </div>
                </nav>
            </header>

            <main>
                <section className="relative text-white">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: 'linear-gradient(135deg, rgba(8,10,16,0.92), rgba(15,23,42,0.88)), url("/hero-collage.jpg")' }}
                    />
                    <div className="relative mx-auto max-w-5xl px-4 py-24 text-center">
                        <h1 className="heading-xl mb-5 text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">{c.title}</h1>
                        <p className="body-lg text-white/95 max-w-3xl mx-auto mb-4">{c.subtitle}</p>
                        <p className="text-sm text-white/90 mb-8">{c.proof}</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href="https://wa.me/38349333019" target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">{c.ctaWhatsApp}</a>
                            <a href="mailto:info@beharkabashi.com" className="btn-secondary btn-secondary-light px-7 py-3">{c.ctaEmail}</a>
                        </div>
                    </div>
                </section>

                <section className="section-base bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="heading-md text-gray-900 dark:text-white mb-10 text-center">{c.workTitle}</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {shown.map((p) => (
                                <a
                                    key={p.id}
                                    href={p.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex flex-col h-full bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
                                >
                                    <div className="relative aspect-[16/10]">
                                        <Image src={p.image || '/hero-collage.jpg'} alt={p.title} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 33vw" />
                                    </div>
                                    <div className="p-5 flex flex-col flex-1">
                                        <h3 className="font-bold text-gray-900 dark:text-white mb-2">{p.title}</h3>
                                        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{p.technologies.join(' · ')}</p>
                                        <span className="mt-auto text-blue-600 dark:text-blue-400 text-sm font-semibold">{p.url.replace('https://', '')}</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section-base">
                    <div className="mx-auto max-w-5xl px-4 grid md:grid-cols-2 gap-10">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{c.servicesTitle}</h2>
                            <ul className="space-y-3">
                                {c.services.map((s) => (
                                    <li key={s} className="flex items-start text-gray-700 dark:text-gray-300">
                                        <span className="text-green-500 mr-3">✓</span>{s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{c.pricingTitle}</h2>
                            <ul className="space-y-3">
                                {c.pricing.map((s) => (
                                    <li key={s} className="text-gray-700 dark:text-gray-300">{s}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="section-base bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-3xl px-4 text-center">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{c.aboutTitle}</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-10">{c.about}</p>

                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{c.contactTitle}</h2>
                        <p className="text-gray-700 dark:text-gray-300 mb-6">{c.contactLine}</p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href="https://wa.me/38349333019" target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">{c.ctaWhatsApp}</a>
                            <a href="mailto:info@beharkabashi.com" className="btn-secondary px-7 py-3">info@beharkabashi.com</a>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
                Behar Kabashi · Mitrovicë, Kosovo · info@beharkabashi.com · +383 49 333 019
            </footer>
        </div>
    );
}
