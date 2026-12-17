import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';

const CATEGORIES = [
    'Semua',
    'Biaya & Perencanaan',
    'Tips Operasional Bisnis',
    'Studi Kasus',
];

function estimateReadTime(article) {
    if (article.read_time_min && article.read_time_min > 0) {
        return article.read_time_min;
    }
    const text = (article.content || article.excerpt || '').replace(/<[^>]+>/g, ' ');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
}

export default function BlogIndex({ articles, settings }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Semua');

    const articleList = articles?.data || [];

    const filteredArticles = articleList.filter((article) => {
        const matchesSearch =
            article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (article.excerpt && article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesCategory =
            selectedCategory === 'Semua' ||
            (article.category && article.category.toLowerCase() === selectedCategory.toLowerCase());

        return matchesSearch && matchesCategory;
    });

    const formatDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
        } catch (e) {
            return dateString;
        }
    };

    const pageTitle = 'Blog & Wawasan Bisnis — INXDVI';
    const pageDesc =
        'Panduan biaya pembuatan aplikasi, tips operasional bisnis, dan insight digitalisasi usaha dari INXDVI.';

    return (
        <div className="bg-[#FDFBF7] min-h-screen text-slate-900 font-sans text-base overflow-x-hidden">
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <link rel="canonical" href="https://inxdvi.com/blog" />
            </Helmet>
            <Navbar settings={settings} />

            {/* Header Area */}
            <header className="relative pt-28 pb-14 px-4 sm:px-6 text-center border-b-2 border-slate-900 retro-grid">
                <div className="max-w-3xl mx-auto space-y-5">
                    <span className="text-sm uppercase tracking-wider text-blue-600 font-bold block">
                        Blog &amp; Wawasan
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 tracking-tight">
                        Wawasan &amp; Edukasi Bisnis
                    </h1>
                    <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
                        Pelajari perencanaan biaya aplikasi, tips operasional bisnis, dan panduan sistem digital untuk usaha Anda.
                    </p>

                    {/* Search bar */}
                    <div className="max-w-md mx-auto pt-2 relative">
                        <label htmlFor="blog-search" className="sr-only">Cari artikel</label>
                        <input
                            id="blog-search"
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari judul atau topik artikel..."
                            className="w-full pl-11 pr-4 py-3 bg-white border-2 border-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 text-base text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                        />
                        <Search className="absolute left-4 top-6 text-slate-500" size={18} />
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap gap-2.5 justify-center pt-2" role="group" aria-label="Filter kategori artikel">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 text-sm sm:text-base font-bold border-2 border-slate-900 transition-all cursor-pointer ${
                                    selectedCategory === cat
                                        ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                                        : 'bg-[#FAF6EE] text-slate-900 hover:bg-slate-100 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Main Articles Area */}
            <main className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
                {filteredArticles.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {filteredArticles.map((article) => (
                            <article
                                key={article.id}
                                className="bg-white border-2 border-slate-900 overflow-hidden shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 transition-transform flex flex-col justify-between"
                            >
                                <div className="h-48 bg-slate-100 border-b-2 border-slate-900 overflow-hidden relative">
                                    <img
                                        src={article.image_url || '/images/og-inxdvi.png'}
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                        alt={article.title}
                                    />
                                    {article.category && (
                                        <span className="absolute top-3 left-3 px-3 py-1 bg-white border-2 border-slate-900 text-xs font-bold text-blue-600 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                                            {article.category}
                                        </span>
                                    )}
                                </div>

                                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-2.5">
                                        <div className="flex flex-wrap gap-3 text-sm font-bold text-slate-500">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar size={14} />
                                                {formatDate(article.created_at)}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                {estimateReadTime(article)} menit baca
                                            </span>
                                        </div>

                                        <h2 className="text-slate-900 font-display font-bold text-xl leading-snug hover:text-blue-600 transition-colors">
                                            <a href={`/blog/${article.slug}`}>{article.title}</a>
                                        </h2>
                                        <p className="text-slate-700 text-base leading-relaxed line-clamp-3">
                                            {article.excerpt || 'Pelajari panduan praktis mengenai sistem digital dan operasional bisnis.'}
                                        </p>
                                    </div>

                                    <div className="pt-4 border-t-2 border-slate-900/10">
                                        <a
                                            href={`/blog/${article.slug}`}
                                            className="text-blue-600 hover:underline text-base font-bold flex items-center gap-1.5"
                                        >
                                            <span>Baca Selengkapnya</span>
                                            <ArrowRight size={16} />
                                        </a>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 px-6 bg-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                        <p className="text-slate-700 text-base font-bold">
                            Belum ada artikel yang cocok dengan filter atau pencarian Anda.
                        </p>
                    </div>
                )}

                {articles && articles.last_page > 1 && (
                    <div className="flex justify-center items-center gap-3 pt-8 border-t-2 border-slate-900/10">
                        {articles.links?.map((link, idx) => (
                            <a
                                key={idx}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`px-4 py-2 border-2 border-slate-900 text-base font-bold ${
                                    link.active
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-slate-900 hover:bg-slate-50'
                                } ${!link.url ? 'opacity-50 pointer-events-none' : ''}`}
                            />
                        ))}
                    </div>
                )}
            </main>

            <Footer settings={settings} />
        </div>
    );
}
