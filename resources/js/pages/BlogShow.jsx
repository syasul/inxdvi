import React, { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { trackGaEvent, trackPixelEvent } from '../utils/pixel';
import { Calendar, Clock, User, ArrowLeft, ArrowRight, Share2, MessageSquare, List } from 'lucide-react';

function parseHeadingsAndInjectIds(htmlContent) {
    if (!htmlContent) return { processedHtml: '', headings: [] };
    const headings = [];
    let index = 0;

    const processedHtml = htmlContent.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, inner) => {
        const plainText = inner.replace(/<[^>]+>/g, '').trim();
        const id = `bagian-${index++}`;
        headings.push({ id, text: plainText, level: tag.toLowerCase() });
        return `<${tag} id="${id}"${attrs}>${inner}</${tag}>`;
    });

    return { processedHtml, headings };
}

function estimateReadTime(article) {
    if (article?.read_time_min && article.read_time_min > 0) {
        return article.read_time_min;
    }
    const text = (article?.content || article?.excerpt || '').replace(/<[^>]+>/g, ' ');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

export default function BlogShow({ article, recentArticles, settings }) {
    const whatsappNumber = settings?.whatsapp_number || '6281330012100';

    const { processedHtml, headings } = useMemo(
        () => parseHeadingsAndInjectIds(article.content),
        [article.content]
    );

    const readTimeMin = useMemo(() => estimateReadTime(article), [article]);

    const formatDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
        } catch (e) {
            return dateString;
        }
    };

    const currentUrl =
        typeof window !== 'undefined'
            ? window.location.href
            : `https://inxdvi.com/blog/${article.slug}`;

    const shareToThreadsUrl = `https://www.threads.net/intent/post?text=${encodeURIComponent(
        `${article.title} — ${currentUrl}`
    )}`;
    const shareToWaUrl = `https://wa.me/?text=${encodeURIComponent(
        `${article.title}\n${currentUrl}`
    )}`;

    const handleCopyShare = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(currentUrl);
            alert('Tautan artikel berhasil disalin!');
        }
        trackGaEvent('share_article', { method: 'copy_link', slug: article.slug });
    };

    const pageTitle = `${article.title} — INXDVI`;
    const pageDesc = article.excerpt || `Baca panduan lengkap mengenai ${article.title} di blog INXDVI.`;

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-hidden">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href={`https://inxdvi.com/blog/${article.slug}`} />
            </Helmet>
            <Navbar settings={settings} />

            {/* Top Bar Navigation & Share */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-4 flex flex-wrap justify-between items-center gap-3">
                <a
                    href="/blog"
                    className="flex items-center gap-2 text-slate-800 hover:text-blue-600 text-base font-bold transition-colors"
                >
                    <ArrowLeft size={16} />
                    <span>Kembali ke Blog</span>
                </a>

                <div className="flex flex-wrap items-center gap-2">
                    <a
                        href={shareToThreadsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackGaEvent('share_article', { method: 'threads', slug: article.slug })}
                        className="px-3.5 py-2 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-900 text-sm font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    >
                        Bagikan ke Threads
                    </a>
                    <a
                        href={shareToWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackGaEvent('share_article', { method: 'whatsapp', slug: article.slug })}
                        className="px-3.5 py-2 bg-[#25D366] hover:bg-[#20ba59] border-2 border-slate-900 text-white text-sm font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    >
                        WhatsApp
                    </a>
                    <button
                        type="button"
                        onClick={handleCopyShare}
                        className="flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-50 border-2 border-slate-900 text-slate-900 text-sm font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] cursor-pointer"
                    >
                        <Share2 size={14} />
                        <span>Salin Link</span>
                    </button>
                </div>
            </div>

            {/* Main Article Container */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 space-y-12">
                <article className="bg-white border-2 border-slate-900 p-6 sm:p-10 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-8">
                    <header className="space-y-4">
                        {article.category && (
                            <span className="px-3.5 py-1 bg-[#FAF6EE] border-2 border-slate-900 text-sm font-bold text-blue-600 inline-block">
                                {article.category}
                            </span>
                        )}
                        <h1 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                            {article.title}
                        </h1>

                        <div className="flex flex-wrap gap-4 text-sm font-bold text-slate-600 border-b-2 border-slate-900/10 pb-4">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={16} />
                                {formatDate(article.published_at || article.created_at)}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock size={16} />
                                {readTimeMin} menit baca
                            </span>
                            <span className="flex items-center gap-1.5">
                                <User size={16} />
                                {article.author_name || 'Tim INXDVI'}
                            </span>
                        </div>
                    </header>

                    {/* Ringkasan di awal */}
                    {article.excerpt && (
                        <div className="bg-[#FAF6EE] border-2 border-slate-900 border-l-8 border-l-blue-600 p-5 space-y-1.5">
                            <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                                Ringkasan Artikel
                            </span>
                            <p className="text-base text-slate-800 leading-relaxed font-medium">
                                {article.excerpt}
                            </p>
                        </div>
                    )}

                    {/* Cover Image */}
                    <div className="border-2 border-slate-900 overflow-hidden h-56 sm:h-96 bg-slate-100">
                        <img
                            src={article.image_url || '/images/og-inxdvi.png'}
                            className="w-full h-full object-cover"
                            alt={article.title}
                        />
                    </div>

                    {/* Daftar Isi (Table of Contents) */}
                    {headings.length > 0 && (
                        <nav aria-label="Daftar Isi" className="bg-white border-2 border-slate-900 p-5 space-y-3">
                            <div className="flex items-center gap-2 font-bold text-slate-900 text-base">
                                <List size={18} className="text-blue-600" />
                                <span>Daftar Isi</span>
                            </div>
                            <ul className="space-y-2 text-base">
                                {headings.map((h) => (
                                    <li key={h.id} className={h.level === 'h3' ? 'pl-5' : ''}>
                                        <a href={`#${h.id}`} className="text-blue-600 hover:underline font-medium">
                                            {h.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}

                    {/* HTML Content Body */}
                    <div
                        className="blog-content-body text-slate-800 text-base leading-relaxed space-y-5"
                        dangerouslySetInnerHTML={{ __html: processedHtml }}
                    />

                    {/* CTA ke Demo & Layanan Terkait */}
                    <div className="mt-10 bg-[#FAF6EE] border-2 border-slate-900 p-6 sm:p-8 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
                        <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                            Ingin Lihat Contoh Sistem yang Relevan?
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            Coba langsung demo aplikasi kami menggunakan data contoh, atau diskusikan kebutuhan website dan aplikasi bisnis Anda bersama tim INXDVI.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 pt-1">
                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'blog_article_cta', slug: article.slug })}
                                className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-center"
                            >
                                Coba Demo Aplikasi
                            </a>
                            <a
                                href="/#solusi"
                                className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-center"
                            >
                                Lihat Layanan Kami
                            </a>
                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Halo INXDVI, saya habis membaca artikel "${article.title}" dan ingin konsultasi.`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'blog_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'blog_cta', slug: article.slug });
                                }}
                                className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-center justify-center gap-2"
                            >
                                <MessageSquare size={16} className="text-blue-600" />
                                <span>Konsultasi WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </article>

                {/* Artikel Terkait */}
                {recentArticles && recentArticles.length > 0 && (
                    <section className="space-y-6">
                        <div className="flex justify-between items-center border-b-2 border-slate-900 pb-4">
                            <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
                                Artikel Terkait
                            </h2>
                            <a href="/blog" className="text-base font-bold text-blue-600 hover:underline">
                                Lihat Semua
                            </a>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {recentArticles.map((recent) => (
                                <a
                                    href={`/blog/${recent.slug}`}
                                    key={recent.id}
                                    className="bg-white border-2 border-slate-900 p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between group"
                                >
                                    <div className="space-y-3">
                                        <div className="h-36 bg-slate-100 border-2 border-slate-900 overflow-hidden">
                                            <img
                                                src={recent.image_url || '/images/og-inxdvi.png'}
                                                loading="lazy"
                                                className="w-full h-full object-cover"
                                                alt={recent.title}
                                            />
                                        </div>
                                        <p className="text-sm text-slate-500 font-bold">
                                            {formatDate(recent.created_at)}
                                        </p>
                                        <h3 className="font-display font-bold text-slate-900 text-lg leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
                                            {recent.title}
                                        </h3>
                                    </div>
                                    <div className="text-base font-bold text-blue-600 flex items-center gap-1.5 mt-4">
                                        <span>Baca Artikel</span>
                                        <ArrowRight size={14} />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            <Footer settings={settings} />
        </div>
    );
}
