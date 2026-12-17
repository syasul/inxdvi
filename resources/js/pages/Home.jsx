import React, { useState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ConsultationForm from '../components/ConsultationForm';
import HeroShowcase from '../components/effects/HeroShowcase';
import ServiceList from '../components/effects/ServiceList';
import StackedProcess from '../components/effects/StackedProcess';
import TestimonialStack from '../components/effects/TestimonialStack';
import { MOTION_TOKENS } from '../data/motionTokens';
import {
    DEFAULT_PROBLEMS,
    DEFAULT_SOLUTIONS,
    DEFAULT_FAQS,
} from '../data/homeData';
import { trackPixelEvent, trackGaEvent } from '../utils/pixel';
import {
    Check,
    X,
    MessageSquare,
    ChevronDown,
    ArrowRight,
    ExternalLink,
    AlertCircle,
    Cpu,
    ShoppingBag,
    BarChart3,
} from 'lucide-react';

const DemoSimulator = lazy(() => import('../components/effects/DemoSimulator'));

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

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

    const whatsappNumber = settings?.whatsapp_number || '6281330012100';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Halo INXDVI, saya ingin konsultasi gratis pembuatan website atau aplikasi bisnis.'
    )}`;

    const pageTitle = 'INXDVI — Web & Aplikasi untuk Bisnismu';
    const pageDesc =
        'Web dan aplikasi yang bikin bisnismu lebih gampang dapat order. Jasa pembuatan website, aplikasi kasir, dan sistem custom dari INXDVI.';

    const verifiedClientLogos = Array.isArray(homeContents?.verified_client_logos)
        ? homeContents.verified_client_logos
        : [];
    const verifiedProjectsCount = homeContents?.verified_projects_count || null;
    const verifiedCaseStudy = homeContents?.verified_case_study || null;
    const verifiedTestimonials = Array.isArray(homeContents?.verified_testimonials)
        ? homeContents.verified_testimonials
        : [];
    const showPackagePrices = homeContents?.show_package_prices === '1';

    const solutionCards =
        services && services.length >= 3
            ? services.slice(0, 3).map((s, idx) => ({
                  ...s,
                  tag: DEFAULT_SOLUTIONS[idx]?.tag || 'Solusi Terintegrasi',
                  preview: DEFAULT_SOLUTIONS[idx]?.preview || '/images/hero_workspace.webp',
              }))
            : DEFAULT_SOLUTIONS;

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

            <motion.div
                style={{ scaleX }}
                className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[60] pointer-events-none"
            />

            <Navbar settings={settings} />

            {/* 1. HERO */}
            <HeroShowcase whatsappUrl={whatsappUrl} />

            {/* 2. BUKTI SINGKAT (Disembunyikan sampai [ISI: logo klien & jumlah proyek asli] ada) */}
            {(verifiedClientLogos.length > 0 || verifiedProjectsCount) && (
                <section aria-label="Bukti Singkat Klien" className="py-12 px-4 sm:px-6 bg-white border-t-2 border-slate-900">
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

            {/* 3. MASALAH (#masalah) — Dark Rounded Section (32px) */}
            <section
                id="masalah"
                className="scroll-mt-24 bg-slate-900 text-white rounded-t-[32px] -mt-4 relative z-10 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
            >
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: MOTION_TOKENS.enterDuration, ease: MOTION_TOKENS.ease }}
                        className="max-w-2xl mb-12 space-y-3"
                    >
                        <span className="text-sm font-bold uppercase tracking-wider text-blue-400 block">
                            Masalah Umum Bisnis
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                            Kendala yang Sering Menghambat Order Masuk
                        </h2>
                        <p className="text-base text-slate-300 leading-relaxed">
                            Banyak usaha sebenarnya sudah punya produk bagus, tetapi kehilangan peluang order karena alur operasionalnya masih tercecer.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DEFAULT_PROBLEMS.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: MOTION_TOKENS.enterDuration, delay: idx * 0.08, ease: MOTION_TOKENS.ease }}
                                whileHover={{ y: -4, transition: { duration: MOTION_TOKENS.hoverDuration } }}
                                className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_rgba(37,99,235,1)] flex flex-col justify-between space-y-5"
                            >
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="w-11 h-11 rounded-xl bg-rose-50 border-2 border-slate-900 flex items-center justify-center text-rose-600">
                                            <AlertCircle size={22} />
                                        </div>
                                        <span className="text-sm font-bold text-slate-400">0{idx + 1}</span>
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-slate-900">{item.title}</h3>
                                    <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
                                </div>
                                <div className="pt-4 border-t border-slate-200">
                                    <p className="text-sm font-bold text-rose-700 leading-relaxed">{item.impact}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. SOLUSI (#solusi) — Large Interactive Rows */}
            <ServiceList items={solutionCards} />

            {/* 5. DEMO UNGGULAN — Dark Rounded Section (32px) + Lazy DemoSimulator */}
            <section className="bg-slate-900 text-white rounded-t-[32px] -mt-6 relative z-30 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
                <div className="max-w-7xl mx-auto space-y-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="max-w-2xl space-y-3">
                            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-600 text-white text-sm font-bold uppercase tracking-wider">
                                Demo Unggulan
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-display font-bold text-white leading-tight">
                                Coba Langsung Simulator Sistemnya
                            </h2>
                            <p className="text-base text-slate-300 leading-relaxed">
                                Klik produk di kasir contoh, uji balas order otomatis, dan lihat grafik dashboard bergerak mengikuti transaksi Anda.
                            </p>
                        </div>
                        <a
                            href="/demo"
                            onClick={() => trackGaEvent('open_demo', { source: 'home_section_link' })}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(37,99,235,1)] text-base font-bold hover:bg-slate-50 shrink-0"
                        >
                            <span>Halaman Demo Lengkap</span>
                            <ArrowRight size={18} />
                        </a>
                    </div>

                    <Suspense
                        fallback={
                            <div className="bg-white text-slate-900 rounded-2xl border-2 border-slate-900 p-10 text-center font-bold">
                                Memuat simulator demo...
                            </div>
                        }
                    >
                        <DemoSimulator whatsappNumber={whatsappNumber} />
                    </Suspense>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {demoCards.map((demo, idx) => {
                            const IconComp = demo.icon || Cpu;
                            const isExternal = demo.url && demo.url.startsWith('http');
                            return (
                                <motion.div
                                    key={demo.id || idx}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                    className="bg-white text-slate-900 border-2 border-slate-900 rounded-2xl p-6 shadow-[5px_5px_0px_0px_rgba(37,99,235,1)] flex flex-col justify-between space-y-5"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 border-2 border-slate-900 flex items-center justify-center text-blue-600">
                                                <IconComp size={20} />
                                            </div>
                                            {demo.industry && (
                                                <span className="px-3 py-1 rounded-full bg-[#FAF6EE] border border-slate-900 text-xs font-bold text-slate-800">
                                                    {demo.industry}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-xl font-display font-bold text-slate-900">{demo.title}</h3>
                                        <p className="text-base text-slate-700 leading-relaxed">{demo.description}</p>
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
                                        className="w-full py-3 px-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 flex items-center justify-center gap-2 transition-colors"
                                    >
                                        <span>Buka Demo</span>
                                        <ExternalLink size={16} />
                                    </a>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 6. STUDI KASUS (Disembunyikan sampai [ISI: studi kasus asli] ada) */}
            {verifiedCaseStudy && (
                <section className="bg-white rounded-t-[32px] -mt-6 relative z-30 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
                    <div className="max-w-5xl mx-auto bg-[#FAF6EE] border-2 border-slate-900 rounded-2xl p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6">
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

            {/* 7. PROSES KERJA — Stacked Sticky Cards */}
            <StackedProcess />

            {/* TESTIMONI — Hanya tampil bila data asli tersedia */}
            <TestimonialStack testimonials={verifiedTestimonials} />

            {/* 8. PAKET (#penawaran) */}
            {packages && packages.length > 0 && (
                <section
                    id="penawaran"
                    className="scroll-mt-24 bg-white text-slate-900 rounded-t-[32px] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
                >
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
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
                                <motion.div
                                    key={pkg.id}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                    className={`p-7 bg-[#FDFBF7] border-2 border-slate-900 rounded-2xl flex flex-col justify-between space-y-6 ${
                                        pkg.is_popular
                                            ? 'shadow-[7px_7px_0px_0px_rgba(37,99,235,1)]'
                                            : 'shadow-[5px_5px_0px_0px_rgba(15,23,42,1)]'
                                    }`}
                                >
                                    <div className="space-y-5">
                                        <div>
                                            {pkg.is_popular && (
                                                <span className="inline-block mb-2 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold border border-slate-900">
                                                    Paling Banyak Dipilih
                                                </span>
                                            )}
                                            <h3 className="text-2xl font-display font-bold text-slate-900">{pkg.name}</h3>
                                            <p className="text-base text-slate-600 mt-1">{pkg.tagline}</p>
                                        </div>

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
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                            `Halo INXDVI, saya tertarik konsultasi paket ${pkg.name}.`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => {
                                            trackPixelEvent('Lead', { content_name: pkg.name });
                                            trackGaEvent('click_package', { package_name: pkg.name });
                                        }}
                                        className={`block w-full py-3.5 px-4 rounded-full text-center text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all ${
                                            pkg.is_popular
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                                : 'bg-white hover:bg-slate-50 text-slate-900'
                                        }`}
                                    >
                                        Tanya Paket {pkg.name}
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* 9. FAQ & 10. FORM 3 ISIAN (#konsultasi) */}
            <section className="bg-[#FDFBF7] rounded-t-[32px] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900 retro-dots space-y-20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center space-y-3 mb-10">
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
                                className="bg-white border-2 border-slate-900 rounded-2xl shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    aria-expanded={activeFaq === i}
                                    className="w-full p-5 text-left flex justify-between items-center gap-4 text-slate-900 font-bold text-base cursor-pointer"
                                >
                                    <span>
                                        <span className="text-blue-600 mr-2">0{i + 1}.</span>
                                        {faq.question}
                                    </span>
                                    <ChevronDown
                                        size={18}
                                        className={`text-blue-600 shrink-0 transition-transform duration-200 ${
                                            activeFaq === i ? 'rotate-180' : ''
                                        }`}
                                    />
                                </button>
                                <AnimatePresence initial={false}>
                                    {activeFaq === i && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                            className="p-5 pt-0 text-base text-slate-700 leading-relaxed border-t border-slate-900/10"
                                        >
                                            <p className="pt-4">{faq.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>

                <div id="konsultasi" className="scroll-mt-28 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-8">
                    <div className="lg:col-span-5 space-y-5">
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
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all"
                        >
                            <MessageSquare size={18} className="text-blue-600" />
                            <span>Chat Langsung via WhatsApp</span>
                        </a>
                    </div>

                    <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-2xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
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
