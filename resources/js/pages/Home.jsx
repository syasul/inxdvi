import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ConsultationForm from '../components/ConsultationForm';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';
import {
    Check,
    X,
    MessageSquare,
    ChevronDown,
    ArrowRight,
    ExternalLink,
    Layers,
    AlertCircle,
    Compass,
    PenTool,
    Code2,
    Rocket,
    Cpu,
    ShoppingBag,
    BarChart3,
} from 'lucide-react';

const DEFAULT_PROBLEMS = [
    {
        title: 'Order Tercecer di Chat',
        desc: 'Pesan masuk dari WhatsApp dan media sosial menumpuk, membuat calon pembeli lama menunggu balasan atau terlewat.',
    },
    {
        title: 'Rekap Manual Rawan Selisih',
        desc: 'Catatan penjualan, stok barang, dan laporan harian masih disalin manual sehingga memakan waktu dan sering tidak cocok.',
    },
    {
        title: 'Bisnis Sulit Ditemukan Online',
        desc: 'Saat calon pelanggan mencari produk atau jasa di Google, usaha Anda belum muncul dengan halaman resmi yang meyakinkan.',
    },
];

const DEFAULT_SOLUTIONS = [
    {
        title: 'Website & Alur Order Terstruktur',
        desc: 'Halaman resmi bisnis yang menampilkan layanan, katalog, dan tombol order langsung ke WhatsApp atau form terdata rapi.',
        tag: 'Menjawab Order Tercecer',
    },
    {
        title: 'Aplikasi Kasir & Rekap Otomatis',
        desc: 'Pencatatan transaksi, stok, dan laporan harian tersimpan otomatis dalam satu dashboard yang bisa dipantau kapan saja.',
        tag: 'Menjawab Rekap Manual',
    },
    {
        title: 'Fondasi SEO & Performa Cepat',
        desc: 'Struktur halaman ramah mesin pencari, mobile-friendly, dan cepat dibuka agar usaha Anda lebih mudah ditemukan di Google.',
        tag: 'Menjawab Sulit Ditemukan',
    },
];

const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Konsultasi',
        desc: 'Diskusi kebutuhan bisnis, alur operasional, dan target yang ingin dicapai.',
        icon: Compass,
    },
    {
        step: '02',
        title: 'Desain',
        desc: 'Penyusunan struktur halaman, alur pengguna, dan tampilan antarmuka sebelum dibangun.',
        icon: PenTool,
    },
    {
        step: '03',
        title: 'Pembangunan',
        desc: 'Pengembangan website atau aplikasi beserta pengujian di perangkat mobile dan desktop.',
        icon: Code2,
    },
    {
        step: '04',
        title: 'Serah Terima',
        desc: 'Peluncuran sistem, panduan penggunaan untuk tim Anda, serta penyerahan akses penuh.',
        icon: Rocket,
    },
];

const DEFAULT_FAQS = [
    {
        id: 'faq-harga',
        question: 'Bagaimana penentuan harga pembuatan website atau aplikasi?',
        answer: 'Biaya menyesuaikan ruang lingkup fitur, jumlah halaman/modul, dan integrasi yang dibutuhkan. Setelah konsultasi awal, kami berikan rincian estimasi yang transparan sebelum pengerjaan dimulai.',
    },
    {
        id: 'faq-waktu',
        question: 'Berapa lama waktu pengerjaannya?',
        answer: 'Durasi pengerjaan bergantung pada kompleksitas sistem. Website profil bisnis umumnya lebih cepat dibandingkan aplikasi operasional atau kasir custom dengan banyak modul.',
    },
    {
        id: 'faq-revisi',
        question: 'Apakah tersedia revisi selama proses pengerjaan?',
        answer: 'Ya, revisi dilakukan bertahap mulai dari tahap desain hingga uji coba sebelum peluncuran sesuai ruang lingkup yang disepakati bersama.',
    },
    {
        id: 'faq-garansi',
        question: 'Bagaimana dengan garansi setelah sistem selesai?',
        answer: 'Setelah serah terima, kami menyediakan masa pemeliharaan untuk perbaikan bug teknis sesuai kesepakatan proyek agar sistem berjalan stabil.',
    },
    {
        id: 'faq-kode',
        question: 'Siapa pemilik kode sumber (source code) dan datanya?',
        answer: 'Setelah proyek selesai dan dilunasi, kepemilikan penuh atas kode sumber, domain, dan seluruh data bisnis sepenuhnya menjadi milik Anda.',
    },
];

const FALLBACK_DEMOS = [
    {
        id: 'demo-pos',
        title: 'Kasir & Stok Retail (Data Contoh)',
        industry: 'Retail & F&B',
        description: 'Simulasi pencatatan transaksi kasir, pemantauan stok barang, dan rekap laporan harian otomatis.',
        url: '/demo',
        icon: ShoppingBag,
    },
    {
        id: 'demo-dashboard',
        title: 'Dashboard Operasional Usaha (Data Contoh)',
        industry: 'Multi-Cabang & Jasa',
        description: 'Contoh panel owner untuk memantau ringkasan order, status pekerjaan, dan performa cabang.',
        url: '/demo',
        icon: BarChart3,
    },
    {
        id: 'demo-wa',
        title: 'Sistem Order & Katalog Web (Data Contoh)',
        industry: 'UMKM & Layanan',
        description: 'Contoh website bisnis dengan katalog produk, form konsultasi, dan integrasi order ke WhatsApp.',
        url: '/demo',
        icon: Cpu,
    },
];

export default function Home({ services, packages, faqs, appDemos, settings, homeContents }) {
    const [activeFaq, setActiveFaq] = useState(0);
    const [parallaxY, setParallaxY] = useState(0);
    const [horizontalX, setHorizontalX] = useState(0);
    const [horizontalProgress, setHorizontalProgress] = useState(0);
    const horizontalSectionRef = useRef(null);
    const horizontalViewportRef = useRef(null);
    const horizontalTrackRef = useRef(null);

    // Respect prefers-reduced-motion for scroll-reveal, parallax, and horizontal scroll
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const elements = document.querySelectorAll('.reveal-fade-up');

        if (prefersReduced || !('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('is-visible'));
        } else {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12 }
            );
            elements.forEach((el) => observer.observe(el));
        }

        if (prefersReduced) return;

        let rafId = null;
        const handleScroll = () => {
            if (rafId) return;
            rafId = window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                setParallaxY(Math.min(scrollY * 0.12, 48));

                const section = horizontalSectionRef.current;
                const viewport = horizontalViewportRef.current;
                const track = horizontalTrackRef.current;

                if (section && viewport && track && window.innerWidth >= 1024) {
                    const rect = section.getBoundingClientRect();
                    const scrollable = section.offsetHeight - window.innerHeight;
                    const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
                    if (scrollable > 0) {
                        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
                        setHorizontalProgress(progress);
                        setHorizontalX(progress * maxShift);
                    }
                } else {
                    setHorizontalX(0);
                    setHorizontalProgress(0);
                }
                rafId = null;
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, []);

    const whatsappNumber = settings?.whatsapp_number || '6281330012100';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo INXDVI, saya ingin konsultasi gratis pembuatan website atau aplikasi bisnis.')}`;

    const pageTitle = 'INXDVI — Web & Aplikasi untuk Bisnismu';
    const pageDesc = 'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom dari INXDVI.';

    // Verified data flags (keep hidden publicly until real data is provided by owner)
    const verifiedClientLogos = Array.isArray(homeContents?.verified_client_logos)
        ? homeContents.verified_client_logos
        : [];
    const verifiedProjectsCount = homeContents?.verified_projects_count || null;
    const verifiedCaseStudy = homeContents?.verified_case_study || null;
    const showPackagePrices = homeContents?.show_package_prices === '1';

    const solutionCards =
        services && services.length >= 3 ? services.slice(0, 3) : DEFAULT_SOLUTIONS;

    const demoCards =
        appDemos && appDemos.length >= 3
            ? appDemos.slice(0, 3)
            : [
                  ...(appDemos || []),
                  ...FALLBACK_DEMOS.slice(0, Math.max(0, 3 - (appDemos?.length || 0))),
              ];

    const faqItems = faqs && faqs.length > 0 ? faqs : DEFAULT_FAQS;

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-clip">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href="https://inxdvi.com/" />
            </Helmet>

            <Navbar settings={settings} />

            {/* 1. HERO SECTION */}
            <header className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 retro-grid border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-sm font-bold text-slate-900">
                            <span className="w-2.5 h-2.5 bg-blue-600 border border-slate-900 shrink-0"></span>
                            <span>Jasa Pembuatan Website &amp; Aplikasi Bisnis</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.12]">
                            Web &amp; aplikasi yang bikin bisnismu lebih gampang dapat order
                        </h1>

                        <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl">
                            Kami membantu bisnis membangun website, aplikasi kasir, dan sistem operasional custom agar calon pembeli mudah menemukan usaha Anda dan order masuk lebih rapi.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'hero_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'hero_cta' });
                                }}
                                className="px-7 py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2.5"
                            >
                                <MessageSquare size={20} />
                                <span>Konsultasi Gratis</span>
                            </a>

                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'hero_cta' })}
                                className="px-7 py-4 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                            >
                                <span>Coba Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    <div
                        className="lg:col-span-5 will-change-transform"
                        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
                    >
                        <div className="bg-white border-2 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
                            {/* Retro Browser Chrome */}
                            <div className="px-4 py-2.5 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-rose-400 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-amber-300 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-emerald-400 border border-slate-900"></span>
                                </div>
                                <span className="px-3 py-0.5 bg-white border border-slate-900 text-xs font-bold text-slate-700">
                                    inxdvi.com
                                </span>
                            </div>
                            <div className="p-3 bg-white">
                                <img
                                    src="/images/hero_workspace.webp"
                                    alt="Mockup dashboard web dan aplikasi INXDVI"
                                    width="1024"
                                    height="1024"
                                    fetchPriority="high"
                                    className="w-full h-auto object-cover border border-slate-900"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Capability Ticker Strip */}
            <div className="bg-slate-900 text-white py-3 border-b-2 border-slate-900 overflow-hidden" aria-hidden="true">
                <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-sm font-bold tracking-wide">
                    <span>WEBSITE BISNIS</span>
                    <span className="text-blue-400">•</span>
                    <span>APLIKASI KASIR &amp; STOK</span>
                    <span className="text-blue-400">•</span>
                    <span>DASHBOARD OPERASIONAL</span>
                    <span className="text-blue-400">•</span>
                    <span>INTEGRASI WHATSAPP</span>
                    <span className="text-blue-400">•</span>
                    <span>SISTEM CUSTOM SESUAI ALUR USAHA</span>
                    <span className="text-blue-400">•</span>
                    <span>WEBSITE BISNIS</span>
                    <span className="text-blue-400">•</span>
                    <span>APLIKASI KASIR &amp; STOK</span>
                    <span className="text-blue-400">•</span>
                    <span>DASHBOARD OPERASIONAL</span>
                    <span className="text-blue-400">•</span>
                    <span>INTEGRASI WHATSAPP</span>
                    <span className="text-blue-400">•</span>
                    <span>SISTEM CUSTOM SESUAI ALUR USAHA</span>
                </div>
            </div>

            {/* 2. BUKTI SINGKAT (Disembunyikan di publik sampai [ISI: logo klien & jumlah proyek asli] tersedia) */}
            {(verifiedClientLogos.length > 0 || verifiedProjectsCount) && (
                <section aria-label="Bukti Singkat Klien" className="py-12 px-4 sm:px-6 bg-white border-b-2 border-slate-900 reveal-fade-up">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                        {verifiedProjectsCount && (
                            <p className="text-base font-bold text-slate-900">
                                Dipercaya pada {verifiedProjectsCount} proyek bisnis
                            </p>
                        )}
                        {verifiedClientLogos.length > 0 && (
                            <div className="flex flex-wrap items-center justify-center gap-6">
                                {verifiedClientLogos.map((logo, idx) => (
                                    <img
                                        key={idx}
                                        src={logo.url}
                                        alt={logo.name}
                                        loading="lazy"
                                        className="h-10 w-auto object-contain"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* 3. MASALAH (#masalah) */}
            <section id="masalah" className="py-20 px-4 sm:px-6 bg-[#FAF6EE] border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-12 space-y-3 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Masalah Umum Bisnis
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Kendala yang Sering Menghambat Order Masuk
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Banyak usaha sebenarnya sudah punya produk bagus, tetapi kehilangan peluang order karena alur operasionalnya masih tercecer.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DEFAULT_PROBLEMS.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white border-2 border-slate-900 p-6 sm:p-7 shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 transition-transform reveal-fade-up space-y-4 relative"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="w-11 h-11 bg-rose-50 border-2 border-slate-900 flex items-center justify-center text-rose-600">
                                        <AlertCircle size={22} />
                                    </div>
                                    <span className="text-sm font-bold text-slate-400">
                                        0{idx + 1}
                                    </span>
                                </div>
                                <h3 className="text-xl font-display font-bold text-slate-900">
                                    {item.title}
                                </h3>
                                <p className="text-base text-slate-700 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SOLUSI (#solusi) - Pinned Left Column + Scrolling Cards */}
            <section id="solusi" className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Solusi Kami
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Setiap Masalah Dijawab Sistem yang Tepat Guna
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Kami merancang website dan aplikasi sesuai kebutuhan nyata usaha Anda agar lebih mudah dikelola dan siap menerima order.
                        </p>
                        <div className="pt-2">
                            <a
                                href="#konsultasi"
                                className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all"
                            >
                                <span>Diskusikan Solusi</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-6">
                        {solutionCards.map((item, idx) => (
                            <div
                                key={item.id || idx}
                                className="bg-[#FDFBF7] border-2 border-slate-900 p-6 sm:p-8 shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 transition-transform reveal-fade-up flex flex-col justify-between space-y-5"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="w-12 h-12 bg-blue-600 text-white border-2 border-slate-900 flex items-center justify-center shrink-0">
                                        <Layers size={22} />
                                    </div>
                                    <span className="px-3 py-1 bg-white border border-slate-900 text-sm font-bold text-blue-600">
                                        {item.tag || DEFAULT_SOLUTIONS[idx]?.tag || 'Solusi Terintegrasi'}
                                    </span>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                                        {item.title}
                                    </h3>
                                    <p className="text-base text-slate-700 leading-relaxed">
                                        {item.description || item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. DEMO UNGGULAN (3 Kartu) */}
            <section className="py-20 px-4 sm:px-6 bg-[#FDFBF7] border-b-2 border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-fade-up">
                        <div className="max-w-2xl space-y-3">
                            <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                Demo Unggulan
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                                Lihat Cara Kerja Sistem Sebelum Memesan
                            </h2>
                            <p className="text-base text-slate-700 leading-relaxed">
                                Semua demo menggunakan data contoh agar Anda bisa langsung mencoba alur sistem tanpa risiko.
                            </p>
                        </div>
                        <a
                            href="/demo"
                            onClick={() => trackGaEvent('open_demo', { source: 'home_section_link' })}
                            className="inline-flex items-center gap-2 text-base font-bold text-blue-600 hover:underline shrink-0"
                        >
                            <span>Lihat Semua Demo</span>
                            <ArrowRight size={18} />
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {demoCards.map((demo, idx) => {
                            const IconComp = demo.icon || Cpu;
                            const isExternal = demo.url && demo.url.startsWith('http');
                            return (
                                <div
                                    key={demo.id || idx}
                                    className="bg-white border-2 border-slate-900 p-6 sm:p-7 shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-1 transition-transform reveal-fade-up flex flex-col justify-between space-y-6"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <div className="w-10 h-10 bg-blue-50 border-2 border-slate-900 flex items-center justify-center text-blue-600">
                                                <IconComp size={20} />
                                            </div>
                                            {demo.industry && (
                                                <span className="px-3 py-1 bg-[#FAF6EE] border border-slate-900 text-sm font-bold text-slate-800">
                                                    {demo.industry}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-display font-bold text-slate-900">
                                            {demo.title}
                                        </h3>
                                        <p className="text-base text-slate-700 leading-relaxed">
                                            {demo.description}
                                        </p>
                                    </div>

                                    <a
                                        href={isExternal ? demo.url : '/demo'}
                                        target={isExternal ? '_blank' : undefined}
                                        rel={isExternal ? 'noopener noreferrer' : undefined}
                                        onClick={() =>
                                            trackGaEvent('open_demo', {
                                                demo_title: demo.title,
                                                source: 'home_demo_card',
                                            })
                                        }
                                        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all flex items-center justify-center gap-2"
                                    >
                                        <span>Coba Demo</span>
                                        <ExternalLink size={16} />
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. STUDI KASUS (Disembunyikan di publik sampai [ISI: studi kasus asli] tersedia) */}
            {verifiedCaseStudy && (
                <section className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900 reveal-fade-up">
                    <div className="max-w-5xl mx-auto bg-[#FAF6EE] border-2 border-slate-900 p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Studi Kasus
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                            {verifiedCaseStudy.title}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Masalah</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.problem}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Solusi</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.solution}</p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">Hasil</h3>
                                <p className="text-base text-slate-700">{verifiedCaseStudy.result}</p>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* 7. PROSES KERJA - Pinned Horizontal Scroll (Desktop) & Swipe Track (Mobile) */}
            <section
                ref={horizontalSectionRef}
                className="bg-white border-b-2 border-slate-900 lg:h-[220vh] relative"
            >
                <div className="lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center py-20 lg:py-0 px-4 sm:px-6 overflow-hidden">
                    <div className="max-w-7xl mx-auto w-full space-y-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div className="max-w-2xl space-y-3">
                                <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                    Proses Kerja
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                                    4 Tahap Pengerjaan yang Jelas &amp; Terukur
                                </h2>
                            </div>
                            <div className="hidden lg:flex items-center gap-3">
                                <span className="text-sm font-bold text-slate-600">Geser ke bawah untuk melihat alur</span>
                                <div className="w-32 h-2.5 bg-[#FAF6EE] border border-slate-900 overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 transition-transform duration-75 origin-left"
                                        style={{ transform: `scaleX(${Math.max(0.15, horizontalProgress)})` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile: horizontal snap-scroll; Desktop: scroll-driven horizontal translate */}
                        <div
                            ref={horizontalViewportRef}
                            className="overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory"
                        >
                            <div
                                ref={horizontalTrackRef}
                                className="flex lg:w-max gap-6 will-change-transform transition-transform duration-75 ease-out"
                                style={{
                                    transform: horizontalX > 0 ? `translate3d(-${horizontalX}px, 0, 0)` : undefined,
                                }}
                            >
                                {PROCESS_STEPS.map((item) => {
                                    const IconComp = item.icon;
                                    return (
                                        <div
                                            key={item.step}
                                            className="w-[82vw] sm:w-[320px] lg:w-[380px] shrink-0 snap-start bg-[#FDFBF7] border-2 border-slate-900 p-7 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between space-y-6"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="px-3.5 py-1 bg-blue-600 text-white border border-slate-900 text-sm font-bold">
                                                    Tahap {item.step}
                                                </span>
                                                <div className="w-11 h-11 bg-white border-2 border-slate-900 flex items-center justify-center">
                                                    <IconComp size={22} className="text-slate-900" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <h3 className="text-2xl font-display font-bold text-slate-900">
                                                    {item.title}
                                                </h3>
                                                <p className="text-base text-slate-700 leading-relaxed">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. PAKET (#penawaran) */}
            {packages && packages.length > 0 && (
                <section id="penawaran" className="py-20 px-4 sm:px-6 bg-[#FAF6EE] border-b-2 border-slate-900">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 reveal-fade-up">
                            <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                Pilihan Paket
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                                Pilih Skema yang Sesuai Skala Usaha Anda
                            </h2>
                            <p className="text-base text-slate-700 leading-relaxed">
                                Setiap paket dapat disesuaikan dengan kebutuhan fitur usaha Anda.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {packages.slice(0, 3).map((pkg) => (
                                <div
                                    key={pkg.id}
                                    className={`p-7 bg-white border-2 border-slate-900 flex flex-col justify-between space-y-6 reveal-fade-up relative ${
                                        pkg.is_popular
                                            ? 'shadow-[7px_7px_0px_0px_rgba(37,99,235,1)]'
                                            : 'shadow-[5px_5px_0px_0px_rgba(15,23,42,1)]'
                                    }`}
                                >
                                    <div className="space-y-5">
                                        <div>
                                            {pkg.is_popular && (
                                                <span className="inline-block mb-2 px-3 py-1 bg-blue-600 text-white text-sm font-bold border border-slate-900">
                                                    Paling Banyak Dipilih
                                                </span>
                                            )}
                                            <h3 className="text-2xl font-display font-bold text-slate-900">
                                                {pkg.name}
                                            </h3>
                                            <p className="text-base text-slate-600 mt-1">
                                                {pkg.tagline}
                                            </p>
                                        </div>

                                        {/* Harga hanya ditampilkan bila [ISI] harga resmi sudah dikonfirmasi */}
                                        <div className="py-3 border-y-2 border-slate-900/15">
                                            {showPackagePrices && !pkg.is_custom && pkg.price_monthly ? (
                                                <p className="text-2xl font-bold text-slate-900">
                                                    Rp {Number(pkg.price_monthly).toLocaleString('id-ID')}
                                                    <span className="text-base font-medium text-slate-600"> /bln</span>
                                                </p>
                                            ) : (
                                                <p className="text-lg font-bold text-slate-900">
                                                    Estimasi Harga via Konsultasi
                                                </p>
                                            )}
                                        </div>

                                        <ul className="space-y-3 text-base text-slate-700">
                                            {pkg.features?.map((feat) => (
                                                <li key={feat.id} className="flex items-start gap-2.5">
                                                    {feat.is_included ? (
                                                        <Check size={18} className="text-emerald-600 shrink-0 mt-1" />
                                                    ) : (
                                                        <X size={18} className="text-slate-400 shrink-0 mt-1" />
                                                    )}
                                                    <span className={feat.is_included ? 'text-slate-800' : 'text-slate-400 line-through'}>
                                                        {feat.feature}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo INXDVI, saya tertarik konsultasi paket ${pkg.name}.`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                            trackPixelEvent('Lead', { content_name: pkg.name });
                                            trackGaEvent('click_package', { package_name: pkg.name });
                                        }}
                                        className={`block w-full py-3.5 px-4 text-center text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all ${
                                            pkg.is_popular
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                                : 'bg-white hover:bg-slate-50 text-slate-900'
                                        }`}
                                    >
                                        Tanya Paket {pkg.name}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 9. FAQ */}
            <section className="py-20 px-4 sm:px-6 bg-white border-b-2 border-slate-900">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center space-y-3 mb-12 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Pertanyaan Umum
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900">
                            Hal yang Sering Ditanyakan
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {faqItems.map((faq, i) => (
                            <div
                                key={faq.id || i}
                                className="bg-[#FDFBF7] border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    aria-expanded={activeFaq === i}
                                    className="w-full p-5 text-left flex justify-between items-center gap-4 text-slate-900 font-bold text-base cursor-pointer"
                                >
                                    <span>{faq.question}</span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-blue-600 shrink-0 transition-transform duration-200 ${
                                            activeFaq === i ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                {activeFaq === i && (
                                    <div className="p-5 pt-0 text-base text-slate-700 leading-relaxed border-t border-slate-900/10">
                                        <p className="pt-4">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. AJAKAN PENUTUP & FORM 3 ISIAN (#konsultasi) */}
            <section id="konsultasi" className="py-20 px-4 sm:px-6 bg-[#FAF6EE]">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    <div className="lg:col-span-5 space-y-5 reveal-fade-up">
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                            Mulai Diskusi
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            Siap Bikin Bisnismu Lebih Mudah Dapat Order?
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Isi form singkat di samping atau langsung chat via WhatsApp. Kami bantu petakan solusi yang paling pas untuk tahap bisnis Anda saat ini.
                        </p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                                trackPixelEvent('Contact', { position: 'closing_cta' });
                                trackGaEvent('whatsapp_click', { position: 'closing_cta' });
                            }}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all"
                        >
                            <MessageSquare size={18} className="text-blue-600" />
                            <span>Chat Langsung via WhatsApp</span>
                        </a>
                    </div>

                    <div className="lg:col-span-7 bg-white border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] reveal-fade-up overflow-hidden">
                        <div className="px-6 py-3 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                            <span className="text-sm font-bold text-slate-900">Form Konsultasi Singkat</span>
                            <span className="text-xs font-bold text-blue-600">3 Isian</span>
                        </div>
                        <div className="p-6 sm:p-8">
                            <ConsultationForm />
                        </div>
                    </div>
                </div>
            </section>

            <Footer settings={settings} />
        </div>
    );
}
