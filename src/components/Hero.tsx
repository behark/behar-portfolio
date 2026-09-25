'use client';

import { content } from '@/lib/content';
import Link from 'next/link';

export function Hero() {
    const backgroundImage = '/hero-collage.jpg';

    return (
        <section className="relative overflow-hidden text-white min-h-[600px] md:min-h-[700px]">
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-500"
                style={{
                    backgroundImage: `linear-gradient(135deg, rgba(8, 10, 16, 0.92), rgba(15, 23, 42, 0.88)), url("${backgroundImage}")`,
                }}
            />
            <div className="absolute inset-0">
                <div className="absolute top-16 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-28 animate-fadeIn">
                <div className="text-center max-w-4xl mx-auto">
                    <h1 className="heading-xl mb-6 font-display text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                        {content.home.hero.title}
                    </h1>
                    <p className="body-lg mb-8 text-white/95 max-w-3xl mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                        {content.home.hero.subtitle}
                    </p>
                    <p className="mb-8 text-sm md:text-base text-white/90 font-medium">
                        9 faqe live për klientë në Kosovë, Austri dhe Finlandë
                    </p>
                    <div className="space-y-3 sm:space-y-0 sm:flex sm:justify-center sm:gap-4">
                        <Link
                            href="/portfolio"
                            className="btn-primary text-lg px-8 py-3"
                        >
                            {content.home.hero.cta}
                        </Link>
                        <Link
                            href="/contact"
                            className="btn-secondary btn-secondary-light text-lg px-8 py-3"
                        >
                            {content.home.hero.ctaSecondary}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
