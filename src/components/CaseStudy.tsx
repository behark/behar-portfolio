'use client';

import Image from 'next/image';
import Link from 'next/link';

export function CaseStudy() {
    return (
        <section className="section-base bg-white dark:bg-gray-900 transition-colors">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="inline-block text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-3">
                        Rast studimi
                    </span>
                    <h2 className="heading-md text-gray-900 dark:text-white">
                        Nga telefonata në rezervime automatike
                    </h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700">
                        <Image
                            src="/projects/kiiltoloisto.webp"
                            alt="Kiilto & Loisto — sistemi i rezervimeve online"
                            fill
                            className="object-cover object-top"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                            Kiilto &amp; Loisto — lavazh në Helsinki
                        </h3>

                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>Problemi:</strong> çdo rezervim vinte me telefon. Pronari ndalonte punën
                            për t&apos;u përgjigjur, dhe termini shkruhej me dorë.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-4">
                            <strong>Zgjidhja:</strong> klienti zgjedh shërbimin dhe orarin në faqe. Rezervimi
                            ruhet në PostgreSQL (Prisma), dhe konfirmimi shkon automatikisht me email dhe
                            WhatsApp përmes Twilio. Next.js, TypeScript, Vercel.
                        </p>
                        <p className="text-gray-700 dark:text-gray-300 mb-6">
                            <strong>Rezultati:</strong> rezervime 24/7 pa telefonata, konfirmim i menjëhershëm,
                            dhe sistemi punon prej rreth një viti pa ndërprerje.
                        </p>

                        <div className="flex flex-wrap gap-3">
                            <a
                                href="https://kiiltoloisto.fi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary px-6 py-3"
                            >
                                Hape faqen live
                            </a>
                            <Link href="/portfolio" className="btn-secondary px-6 py-3">
                                Shiko 9 faqet e tjera
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
