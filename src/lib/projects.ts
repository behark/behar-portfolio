export interface Project {
    id: string;
    title: string;
    description: string;
    url: string;
    image?: string;
    technologies: string[];
    category: string;
    language: string;
    results?: string;
}

export const projects: Project[] = [
    {
        id: '1',
        title: 'Kiilto & Loisto — Lavazh, Helsinki',
        description: 'Sistem rezervimesh online: klienti zgjedh shërbimin dhe orarin, rezervimi ruhet në databazë dhe konfirmimi shkon automatikisht me email dhe WhatsApp.',
        url: 'https://kiiltoloisto.fi',
        image: '/projects/kiiltoloisto.webp',
        technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Twilio', 'Vercel'],
        category: 'Booking & Rezervime',
        language: 'Finnish',
        results: 'Live rreth një vit — pronari nuk konfirmon më rezervime me telefon'
    },
    {
        id: '2',
        title: 'Luigi Taxi — Wiener Neustadt',
        description: 'Faqe dygjuhëshe DE/EN me llogaritje automatike të çmimit sipas distancës përmes Google Maps API.',
        url: 'https://taxiluigi.at',
        image: '/projects/taxiluigi.webp',
        technologies: ['Next.js', 'TypeScript', 'Google Maps API', 'Vercel'],
        category: 'Transport',
        language: 'German',
        results: 'Live — kërkesa për çmim drejtpërdrejt nga faqja'
    },
    {
        id: '3',
        title: 'GentleCutx — Berber',
        description: 'Faqe premium me rezervime online për berber, dizajn i errët dhe orare të disponueshme.',
        url: 'https://gentlecutx.com',
        image: '/projects/gentlecutx.webp',
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
        category: 'Booking & Rezervime',
        language: 'English',
        results: 'Live — rezervime online 24/7'
    },
    {
        id: '4',
        title: 'Istanbul Restaurant — Wels, Austri',
        description: 'Faqe restoranti me meny, galeri dhe kontakt, e optimizuar për telefon dhe për kërkim lokal.',
        url: 'https://www.istanbulrestaurant.at',
        image: '/projects/istanbulrestaurant.webp',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'SEO'],
        category: 'Restorant',
        language: 'German',
        results: 'Live në Austri'
    },
    {
        id: '5',
        title: 'Mia Mon — Restorant, Schlierbach',
        description: 'Faqe për restorant me kuzhinë kroate: meny, orare dhe rezervime me kontakt të drejtpërdrejtë.',
        url: 'https://www.miamon.at',
        image: '/projects/miamon.webp',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        category: 'Restorant',
        language: 'German',
        results: 'Live në Austri'
    },
    {
        id: '6',
        title: 'A Aluminium — Dyer, dritare & vitrina',
        description: 'Faqe prezantuese për prodhues dyersh dhe dritaresh, partner i autorizuar REHAU, me katalog produktesh dhe kërkesë oferte.',
        url: 'https://www.aluminium2016.com',
        image: '/projects/aluminium2016.webp',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        category: 'Prodhim',
        language: 'Albanian',
        results: 'Live — kërkesa ofertash online'
    },
    {
        id: '7',
        title: 'Xhela — Auto polir & ngjyrosje, Mitrovicë',
        description: 'Faqe shërbimesh për auto-polir dhe ngjyrosje, me galeri para/pas dhe kontakt WhatsApp.',
        url: 'https://www.autoxhela.com',
        image: '/projects/autoxhela.webp',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        category: 'Auto',
        language: 'Albanian',
        results: 'Live në Mitrovicë'
    },
    {
        id: '8',
        title: 'Auto Ani Pjesë — Pjesë auto nga Europa',
        description: 'Katalog online i pjesëve të automjeteve me kërkim dhe porosi përmes kontaktit.',
        url: 'https://pjese.aniautosallon.com',
        image: '/projects/pjese.webp',
        technologies: ['Next.js', 'TypeScript', 'Supabase'],
        category: 'E-Commerce',
        language: 'Albanian',
        results: 'Live — katalog i kërkueshëm'
    },
    {
        id: '9',
        title: 'Kroi Auto Center — Auto sallon',
        description: 'Faqe për auto sallon me listim automjetesh dhe kontakt, e migruar nga WordPress.',
        url: 'https://kroiautocenter.fi',
        image: '/projects/kroiautocenter.webp',
        technologies: ['Next.js', 'TypeScript', 'Vercel'],
        category: 'Auto',
        language: 'Finnish',
        results: 'Live në Finlandë'
    },
    {
        id: '8',
        title: 'Platformë Streaming (IPTV)',
        description: 'Platformë e imja: menaxhim abonimesh, aktivizim me MAC dhe panel administrativ.',
        url: 'https://iptv-platform-sable.vercel.app',
        image: '',
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Neon'],
        category: 'Produkt',
        language: 'Albanian',
        results: 'Projekt i imi — jo punë klienti'
    },
    {
        id: '9',
        title: 'n8n workflows (open source)',
        description: 'Dy workflow-e n8n të gatshme: webhook → kualifikim me Claude → SMS/CRM, dhe skaner tregu → Telegram.',
        url: 'https://github.com/behark/n8n-workflows',
        image: '',
        technologies: ['n8n', 'Claude API', 'Twilio', 'Webhooks'],
        category: 'Automatizim',
        language: 'English',
        results: 'Kod publik në GitHub'
    },
];
