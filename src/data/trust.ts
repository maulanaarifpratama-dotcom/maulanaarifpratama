/**
 * People, places, brands and channels for the trust layer of the home page.
 * Only photos the owner holds locally and facts checked in this repo's notes.
 * Last verified 2026-11-27.
 */

import portrait from "../assets/people/portrait-formal.jpg";
import tiktokSummit from "../assets/people/tiktok-summit.jpg";
import waSummit from "../assets/people/whatsapp-summit.jpg";
import googleHq from "../assets/people/google.jpg";

import logoImpactory from "../assets/logos/impactory.png";
import logoBisabaik from "../assets/logos/bisabaik-dark.png";
import logoHalalpro from "../assets/logos/halalpro.png";
import logoMusclefirst from "../assets/logos/musclefirst.webp";
import logoLittlechamp from "../assets/logos/littlechamp.png";
import logoImmersia from "../assets/logos/immersia.png";
import logoPalestina from "../assets/logos/palestina.png";
import logoRfdental from "../assets/logos/rfdental.webp";

export const about = {
  portrait,
  portraitAlt: "Maulana Arif Pratama, formal portrait",
  lines: [
    "Twelve years in digital marketing, six of them leading multi-brand teams.",
    "Founder of Impactory and advisor to Bisa Baik Bersama, a foundation that runs CSR and humanitarian programmes.",
    "Based in Depok, working with brands, clinics, NGOs and buyers abroad.",
  ],
};

/** Where to find me. Numbers only where a profile was read on the date given. */
export const channels: { label: string; href: string; count?: string; checked?: string }[] = [
  { label: "Instagram", href: "https://www.instagram.com/arifpratamadigital/", count: "13.6K", checked: "14 Nov 2026" },
  { label: "TikTok", href: "https://www.tiktok.com/@diskonhebat", count: "48.8K", checked: "5 Nov 2026" },
  { label: "Facebook", href: "https://www.facebook.com/maulana.pratama/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maulana-arif-pratama" },
  { label: "YouTube", href: "https://www.youtube.com/@impactoryindonesia" },
  { label: "GitHub", href: "https://github.com/maulanaarifpratama-dotcom" },
];

export type Moment = { img: ImageMetadata; alt: string; title: string; where: string };

/** Rooms I was in. Only photos with me in them. */
export const moments: Moment[] = [
  { img: tiktokSummit, alt: "Maulana at the TikTok Shoppertainment Summit event map", title: "TikTok Shoppertainment Summit", where: "Jakarta, 2023. Invited for five top-performing TikTok Shop products at Muscle First." },
  { img: waSummit, alt: "Maulana at the WhatsApp Business Summit Indonesia 2024 wall", title: "WhatsApp Business Summit Indonesia", where: "Jakarta, 2024. The API and automation work behind LittleChamp and Halal Pro." },
  { img: googleHq, alt: "Maulana at the Google office entrance", title: "Google APAC office", where: "Singapore. Google Ads partner sessions." },
];

export type Brand = { name: string; logo?: ImageMetadata; note: string };

/** Brands with a logo on file, shown as a logo row. */
export const brandLogos: Brand[] = [
  { name: "Impactory", logo: logoImpactory, note: "Founder" },
  { name: "Bisa Baik Bersama", logo: logoBisabaik, note: "Founder and advisor" },
  { name: "Halal Pro", logo: logoHalalpro, note: "Growth and brand lead" },
  { name: "Muscle First", logo: logoMusclefirst, note: "Brand manager" },
  { name: "LittleChamp Daycare", logo: logoLittlechamp, note: "Growth lead" },
  { name: "Immersia", logo: logoImmersia, note: "Partnership and marketing" },
  { name: "Palestina.id", logo: logoPalestina, note: "Brand and content" },
  { name: "RF Dental Care", logo: logoRfdental, note: "Website and acquisition" },
];

/** Every brand I have handled, grouped by sector. Names only, no invented logos. */
export const brandSectors: { sector: string; brands: string[] }[] = [
  { sector: "Humanitarian and NGO", brands: ["ACT Foundation and Global Qurban", "PPPA Daarul Qur'an", "Bisa Baik Bersama", "PalestinaID", "Save the Children Indonesia (SAPA)", "Yayasan Rumah Pembangunan Berkelanjutan"] },
  { sector: "Health, supplements and clinics", brands: ["Muscle First", "Halal Pro", "Wellspaces", "RF Dental Care", "drg. Andri Kusbandi"] },
  { sector: "Education and childcare", brands: ["LittleChamp Daycare", "KuliahdiTurki, StudydiTurki, BelajardiTurki"] },
  { sector: "Impact, CSR and consulting", brands: ["Impactory", "Immersia Impact Consulting", "PT Bukit Asam grant campaign", "MUSIAD Indonesia"] },
  { sector: "Commerce and consumer", brands: ["PasarBaik", "Adev Natural Indonesia", "Faeyza Bouquet", "Isra Amanah Internasional", "Resin Indonesia", "Shilla at Sawangan", "Biru Marmara Travel"] },
];
