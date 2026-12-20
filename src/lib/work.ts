export interface Post { src: string; who: string; w?: number; h?: number }
export interface Site { src: string; who: string; where: string; whereDe: string; whereEn: string; href: string }

/** Posts we designed for clients. */
export const posts: Post[] = [
    { src: '/social/diamond-festat.webp', who: 'Restaurant Diamond' },
    { src: '/social/engy-a1.webp', who: 'Shkolla e gjuhëve ENGY' },
    { src: '/social/ura-peshk.webp', who: 'Restaurant Ura' },
    { src: '/social/autoani-audi.webp', who: 'AUTO ANI' },
    { src: '/social/medina-dhurata.webp', who: "Medina's Gift" },
    { src: '/social/deutschpunkt-klasa.webp', who: 'DeutschPunkt' },
    { src: '/social/deutschpunkt-femije.webp', who: 'DeutschPunkt' },
    { src: '/apex/ura-postim.webp', who: 'Restaurant Ura' },
];

/** Opened and checked on 20.12.2026. Leave a site out while something on it is broken. */
export const sites: Site[] = [
    { src: '/apex/faqe-luigi.webp', who: 'Luigi Taxi', where: 'Wiener Neustadt, Austri', whereDe: 'Wiener Neustadt, Österreich', whereEn: 'Wiener Neustadt, Austria', href: 'https://taxiluigi.at' },
    { src: '/apex/faqe-ani.webp', who: 'AUTO ANI', where: 'Mitrovicë', whereDe: 'Mitrovica, Kosovo', whereEn: 'Mitrovica, Kosovo', href: 'https://aniautosallon.com' },
    { src: '/apex/faqe-istanbul.webp', who: 'Istanbul Restaurant', where: 'Wels, Austri', whereDe: 'Wels, Österreich', whereEn: 'Wels, Austria', href: 'https://www.istanbulrestaurant.at' },
    { src: '/apex/faqe-miamon.webp', who: 'Mia Mon', where: 'Schlierbach, Austri', whereDe: 'Schlierbach, Österreich', whereEn: 'Schlierbach, Austria', href: 'https://www.miamon.at' },
    { src: '/apex/faqe-kiilto.webp', who: 'Kiilto & Loisto', where: 'Helsinki, Finlandë', whereDe: 'Helsinki, Finnland', whereEn: 'Helsinki, Finland', href: 'https://kiiltoloisto.fi' },
    { src: '/apex/faqe-topcars.webp', who: 'Top Cars', where: 'Mali i Zi', whereDe: 'Montenegro', whereEn: 'Montenegro', href: 'https://topcarsmne.com' },
    { src: '/apex/faqe-arbana.webp', who: 'Arbana Kabashi', where: 'Mitrovicë', whereDe: 'Mitrovica, Kosovo', whereEn: 'Mitrovica, Kosovo', href: 'https://arbanabeauty.com' },
    { src: '/apex/faqe-alum.webp', who: 'A Aluminium', where: 'Kosovë', whereDe: 'Kosovo', whereEn: 'Kosovo', href: 'https://www.aluminium2016.com' },
    { src: '/apex/faqe-pjese.webp', who: 'AUTO ANI Pjesë', where: 'Kosovë', whereDe: 'Kosovo', whereEn: 'Kosovo', href: 'https://pjese.aniautosallon.com' },
];

export const site = (who: string) => sites.find((x) => x.who === who)!;
