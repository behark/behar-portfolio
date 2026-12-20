'use client';

import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const WA = `https://wa.me/38349333019?text=${encodeURIComponent(
    'Pershendetje Behar, dua te di me shume per menaxhimin e rrjeteve sociale.'
)}`;

const samples = [
    { src: '/social/diamond-festat.webp', client: 'Restaurant Diamond', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/ura-peshk.webp', client: 'Restaurant Ura', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/engy-a1.webp', client: 'ENGY', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/autoani-audi.webp', client: 'AUTO ANI', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/deutschpunkt-klasa.webp', client: 'DeutschPunkt', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/medina-dhurata.webp', client: "Medina's Gift", kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/autoani-c220-story.webp', client: 'AUTO ANI', kind: 'Story', w: 800, h: 1422 },
    { src: '/social/deutschpunkt-a1.webp', client: 'DeutschPunkt', kind: 'Postim', w: 800, h: 1000 },
    { src: '/social/medina-porosit.webp', client: "Medina's Gift", kind: 'Story', w: 800, h: 1422 },
];

const packages = [
    {
        name: 'Paketa mujore',
        price: '100€',
        note: 'në muaj',
        items: ['8 postime të dizajnuara', '8 stories', '2 reels nga videot tuaja', 'Tekste në shqip', 'Instagram + Facebook', 'Profili juaj në Google + QR për vlerësime', 'Raport i shkurtër çdo muaj'],
        highlight: true,
    },
    {
        name: 'Vetëm Google',
        price: '40€',
        note: 'në muaj',
        items: ['Profili në Google i rregulluar: orari, fotot, përshkrimi', 'Foto dhe postime të reja çdo muaj', 'QR kod që klientët t\'ju lënë vlerësim', 'Përgjigje në vlerësime'],
        highlight: false,
    },
];

const steps = [
    { t: 'Më shkruani', d: 'Emrin e biznesit dhe linkun e faqes suaj në Instagram ose Facebook.' },
    { t: '2 postime falas', d: 'Me fotot tuaja ju bëj 2 postime provë, që ta shihni cilësinë para se të paguani.' },
    { t: 'Fillojmë', d: 'Ju më dërgoni foto ose video çdo javë, unë kujdesem për dizajnin, tekstet dhe postimin.' },
];

export function SocialMediaLanding() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
            <Navbar />
            <main id="main-content">
                <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
                        <span className="inline-block text-sm font-semibold tracking-wide text-blue-600 dark:text-blue-400 uppercase mb-3">
                            Menaxhim i rrjeteve sociale
                        </span>
                        <h1 className="heading-xl text-gray-900 dark:text-white mb-5">
                            Faqja juaj në Instagram dhe Facebook, aktive çdo javë
                        </h1>
                        <p className="body-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                            Postime, reels dhe stories në shqip për biznese lokale. Ju merreni me klientët, unë me rrjetet sociale.
                        </p>
                        <div className="flex flex-wrap justify-center gap-3">
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">
                                Kërko 2 postime falas
                            </a>
                            <a href="tel:+38349333019" className="btn-secondary px-7 py-3">
                                Telefono: 049 333 019
                            </a>
                        </div>
                        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">100€ në muaj. Pa kontratë afatgjatë.</p>
                    </div>
                </section>

                <section className="section-base">
                    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">Punë të vërteta</h2>
                        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
                            Postime dhe stories që kemi bërë për biznese në Mitrovicë.
                        </p>
                        <div className="columns-2 md:columns-3 gap-4 [&>figure]:mb-4">
                            {samples.map((s) => (
                                <figure key={s.src} className="break-inside-avoid rounded-xl overflow-hidden shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                                    <Image src={s.src} alt={`${s.kind} për ${s.client}`} width={s.w} height={s.h} className="w-full h-auto" sizes="(max-width: 768px) 50vw, 33vw" />
                                    <figcaption className="px-3 py-2 text-sm text-gray-600 dark:text-gray-300">
                                        <span className="font-semibold text-gray-900 dark:text-white">{s.client}</span> · {s.kind}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="section-base bg-white dark:bg-gray-900">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Paketat</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {packages.map((p) => (
                                <div
                                    key={p.name}
                                    className={`rounded-2xl p-6 border ${p.highlight ? 'border-blue-600 shadow-lg' : 'border-gray-200 dark:border-gray-700'} bg-gray-50 dark:bg-gray-800`}
                                >
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{p.name}</h3>
                                    <p className="mt-2 mb-4">
                                        <span className="text-4xl font-extrabold text-gray-900 dark:text-white">{p.price}</span>
                                        <span className="text-gray-500 dark:text-gray-400 ml-1">{p.note}</span>
                                    </p>
                                    <ul className="space-y-2">
                                        {p.items.map((i) => (
                                            <li key={i} className="flex items-start text-gray-700 dark:text-gray-300">
                                                <span className="text-green-500 mr-3">✓</span>{i}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                        <p className="mt-6 text-center text-gray-700 dark:text-gray-300">
                            Reklama në Facebook dhe Instagram: +50€ në muaj (buxheti i reklamës paguhet veç). Faqe interneti: nga 180€.
                        </p>
                        <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                            Pagesa çdo muaj paraprakisht. Mund ta ndërprisni kur të doni.
                        </p>
                    </div>
                </section>

                <section className="section-base">
                    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">Si fillojmë</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            {steps.map((s, i) => (
                                <div key={s.t} className="rounded-xl p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                                    <div className="text-blue-600 dark:text-blue-400 font-bold mb-2">{i + 1}.</div>
                                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">{s.t}</h3>
                                    <p className="text-gray-700 dark:text-gray-300">{s.d}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 text-center">
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary px-7 py-3">
                                Shkruani në WhatsApp
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
