import React from 'react';
import type { NavLink, Service, GalleryImage, Testimonial } from './types';

// Heroicons - https://heroicons.com/
const GiftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
);

const MegaphoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-2.236 9.168-5.514C18.358 1.84 18.668 1.5 19 1.5v12c.332 0 .642-.34 1.168-.836C18.625 10.236 15.1 8 10.832 8H9a4.002 4.002 0 00-3.564 5.683z" />
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const RocketLaunchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-12 w-12 text-white">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a6 6 0 0 0-7.38-5.84m2.56 5.84L6.16 20.37m10.22-10.22L20.37 6.16M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Zm0 0a8.949 8.949 0 0 0 5.45-2.087m-10.9 0a8.949 8.949 0 0 1 5.45-2.087m0 0a8.949 8.949 0 0 0 5.45 2.087m-10.9 0a8.949 8.949 0 0 1-5.45 2.087m0 0a8.949 8.949 0 0 0-5.45-2.087m10.9 0a8.949 8.949 0 0 1-5.45-2.087" />
    </svg>
);

export const NAV_LINKS: NavLink[] = [
  { href: '#home', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang Kami' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#kontak', label: 'Kontak' },
];

export const SERVICES: Service[] = [
  {
    icon: <GiftIcon />,
    title: 'Dekorasi Balon Acara',
    description: 'Ubah venue Anda dengan dekorasi balon acara yang menakjubkan. Sempurna untuk pernikahan, ulang tahun, dan acara korporat dari vendor balon terpercaya.',
  },
  {
    icon: <MegaphoneIcon />,
    title: 'Balon Custom & Promosi',
    description: 'Tampilkan brand Anda dengan balon custom berkualitas tinggi. Efektif untuk grand opening, pameran, dan kampanye pemasaran.',
  },
  {
    icon: <SparklesIcon />,
    title: 'Supplier Balon Pesta',
    description: 'Kami adalah supplier balon pesta terlengkap. Menyediakan aneka balon latex, foil, dan aksesoris untuk kebutuhan eceran maupun grosir.',
  },
  {
    icon: <RocketLaunchIcon />,
    title: 'Balon Gas & Pelepasan',
    description: 'Ciptakan momen tak terlupakan dengan pelepasan balon gas. Layanan profesional kami memastikan keamanan dan efek visual yang dramatis.',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { seed: 'balon1', alt: 'Contoh dekorasi balon acara pernikahan mewah dari Alfa Balon' },
  { seed: 'balon2', alt: 'Inspirasi dekorasi dari supplier balon pesta untuk ulang tahun anak' },
  { seed: 'balon3', alt: 'Balon custom dengan logo untuk promosi brand ternama' },
  { seed: 'balon4', alt: 'Backdrop balon elegan, salah satu layanan vendor balon terbaik' },
  { seed: 'balon5', alt: 'Balon gate untuk event lari, contoh balon promosi efektif' },
  { seed: 'balon6', alt: 'Pelepasan balon gas meriah untuk peresmian gedung' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: 'Pelayanan Alfa Balon sangat profesional dan tepat waktu. Dekorasi balonnya membuat acara kami jadi lebih hidup dan meriah. Sangat direkomendasikan!',
        name: 'Andini Putri',
        company: 'Event Organizer Jakarta',
    },
    {
        quote: 'Balon gate untuk acara grand opening kami benar-benar jadi pusat perhatian. Kualitas balonnya bagus dan desainnya sesuai dengan permintaan. Terima kasih Alfa Balon!',
        name: 'Budi Santoso',
        company: 'Manager Retail Makmur Jaya',
    },
    {
        quote: 'Respon cepat dan sangat membantu dalam konsultasi desain. Hasilnya melebihi ekspektasi. Anak saya senang sekali dengan dekorasi balon ulang tahunnya.',
        name: 'Citra Lestari',
        company: 'Ibu Rumah Tangga',
    },
];