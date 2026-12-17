import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { MessageSquare, ArrowRight, Pause, Play } from 'lucide-react';
import { MOTION_TOKENS } from '../../data/motionTokens';
import { HERO_MOCKUPS } from '../../data/homeData';
import { trackPixelEvent, trackGaEvent } from '../../utils/pixel';

const HERO_LINES = ['Web & aplikasi yang', 'bikin bisnismu lebih', 'gampang dapat order'];

const EDGE_MASK =
    'linear-gradient(to right, transparent 0, #000 7%, #000 93%, transparent 100%)';

/* Decorative mini-UI screens. Layout only: no fabricated numbers. Every screen fills the full card area. */
function MockScreen({ id }) {
    const line = 'bg-slate-200 rounded';
    switch (id) {
        case 'mockup-web':
            return (
                <div className="h-full p-3 flex flex-col gap-2 bg-white">
                    <div className="flex items-center justify-between">
                        <div className="h-2.5 w-14 rounded bg-slate-900"></div>
                        <div className="flex gap-1.5">
                            <div className={`h-1.5 w-8 ${line}`}></div>
                            <div className={`h-1.5 w-8 ${line}`}></div>
                            <div className="h-3 w-10 rounded-full bg-blue-600"></div>
                        </div>
                    </div>
                    <div className="flex-1 rounded-lg bg-blue-600 p-3 flex flex-col justify-between border border-slate-900">
                        <div className="space-y-1.5">
                            <div className="h-2.5 w-3/4 rounded bg-white"></div>
                            <div className="h-2.5 w-1/2 rounded bg-white/80"></div>
                        </div>
                        <div className="h-5 w-24 rounded-full bg-[#25D366] border border-slate-900"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="border border-slate-900 rounded-lg p-1.5 space-y-1 bg-[#FDFBF7]">
                                <div className="h-5 rounded bg-[#FAF6EE]"></div>
                                <div className={`h-1.5 w-3/4 ${line}`}></div>
                            </div>
                        ))}
                    </div>
                </div>
            );
        case 'mockup-pos':
            return (
                <div className="h-full p-3 grid grid-cols-5 gap-2 bg-white">
                    <div className="col-span-3 grid grid-cols-2 grid-rows-3 gap-1.5">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="border border-slate-900 rounded-lg p-1.5 flex flex-col justify-between bg-[#FDFBF7]">
                                <div className="h-1.5 w-1/2 rounded bg-blue-600"></div>
                                <div className={`h-1.5 w-3/4 ${line}`}></div>
                            </div>
                        ))}
                    </div>
                    <div className="col-span-2 border border-slate-900 rounded-lg p-2 bg-[#FAF6EE] flex flex-col justify-between">
                        <div className="space-y-2">
                            {[0, 1, 2].map((i) => (
                                <div key={i} className="flex justify-between gap-1">
                                    <div className={`h-1.5 w-2/3 ${line}`}></div>
                                    <div className="h-1.5 w-1/4 rounded bg-slate-400"></div>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-1.5">
                            <div className="h-2 w-full rounded bg-slate-900"></div>
                            <div className="h-5 rounded-full bg-blue-600 border border-slate-900"></div>
                        </div>
                    </div>
                </div>
            );
        case 'mockup-dash':
            return (
                <div className="h-full p-3 bg-white flex flex-col gap-2">
                    <div className="grid grid-cols-3 gap-2">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="border border-slate-900 rounded-lg p-1.5 space-y-1 bg-[#FDFBF7]">
                                <div className={`h-1.5 w-1/2 ${line}`}></div>
                                <div className="h-2.5 w-3/4 rounded bg-slate-900"></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex-1 flex items-end gap-2 border-b-2 border-slate-900 px-1">
                        {[40, 65, 50, 85, 60, 95, 70].map((h, i) => (
                            <div
                                key={i}
                                style={{ height: `${h}%` }}
                                className={`flex-1 rounded-t border border-slate-900 ${i === 5 ? 'bg-blue-600' : 'bg-blue-200'}`}
                            ></div>
                        ))}
                    </div>
                </div>
            );
        case 'mockup-wa':
            return (
                <div className="h-full p-3 bg-[#FAF6EE] flex flex-col justify-between gap-2">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-900/20">
                        <div className="w-5 h-5 rounded-full bg-[#25D366] border border-slate-900"></div>
                        <div className={`h-1.5 w-20 ${line}`}></div>
                    </div>
                    <div className="space-y-2 flex-1">
                        <div className="h-6 w-3/5 rounded-lg rounded-tl-none bg-white border border-slate-900"></div>
                        <div className="h-6 w-1/2 rounded-lg rounded-tr-none bg-blue-600 ml-auto border border-slate-900"></div>
                        <div className="h-8 w-2/3 rounded-lg rounded-tl-none bg-white border border-slate-900"></div>
                        <div className="h-6 w-2/5 rounded-lg rounded-tr-none bg-blue-600 ml-auto border border-slate-900"></div>
                    </div>
                    <div className="h-5 rounded-full bg-white border border-slate-900"></div>
                </div>
            );
        case 'mockup-seo':
            return (
                <div className="h-full p-3 bg-white flex flex-col gap-3">
                    <div className="h-6 rounded-full border-2 border-slate-900 px-2.5 flex items-center">
                        <div className={`h-1.5 w-1/2 ${line}`}></div>
                    </div>
                    <div className="space-y-1.5">
                        <div className="h-1.5 w-1/3 rounded bg-emerald-500"></div>
                        <div className="h-3 w-4/5 rounded bg-blue-600"></div>
                        <div className={`h-1.5 w-full ${line}`}></div>
                        <div className={`h-1.5 w-2/3 ${line}`}></div>
                    </div>
                    <div className="space-y-1.5 opacity-60">
                        <div className="h-1.5 w-1/4 rounded bg-slate-400"></div>
                        <div className="h-3 w-3/5 rounded bg-slate-400"></div>
                        <div className={`h-1.5 w-5/6 ${line}`}></div>
                    </div>
                    <div className="space-y-1.5 opacity-40 mt-auto">
                        <div className="h-3 w-2/3 rounded bg-slate-400"></div>
                        <div className={`h-1.5 w-3/4 ${line}`}></div>
                    </div>
                </div>
            );
        default:
            return (
                <div className="h-full bg-white flex items-stretch gap-3 p-3">
                    <div className="w-16 border-2 border-slate-900 rounded-xl p-1.5 flex flex-col gap-1.5 bg-[#FDFBF7]">
                        <div className="h-3 rounded bg-blue-600"></div>
                        <div className="flex-1 rounded bg-[#FAF6EE]"></div>
                        <div className={`h-1.5 ${line}`}></div>
                        <div className={`h-1.5 w-2/3 ${line}`}></div>
                    </div>
                    <div className="flex-1 border-2 border-slate-900 rounded-lg p-2 flex flex-col gap-1.5 bg-[#FDFBF7]">
                        <div className="h-3 w-1/2 rounded bg-blue-600"></div>
                        <div className="flex-1 rounded bg-[#FAF6EE]"></div>
                        <div className={`h-1.5 ${line}`}></div>
                        <div className={`h-1.5 w-4/5 ${line}`}></div>
                    </div>
                </div>
            );
    }
}

export default function HeroShowcase({ whatsappUrl }) {
    const [isPaused, setIsPaused] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const x = useMotionValue(0);
    const trackRef = useRef(null);

    const wrap = () => {
        const el = trackRef.current;
        if (!el) return;
        const half = el.scrollWidth / 2;
        if (half <= 0) return;
        let cur = x.get();
        while (cur > 0) cur -= half;
        while (cur <= -half) cur += half;
        x.set(cur);
    };

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || isPaused || isDragging) return;

        let rafId = null;
        let last = performance.now();

        const tick = (now) => {
            const dt = now - last;
            last = now;
            x.set(x.get() - dt * 0.04);
            wrap();
            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPaused, isDragging]);

    return (
        <header className="relative pt-28 pb-16 md:pt-36 md:pb-24 retro-grid overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-sm font-bold text-slate-900">
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-slate-900 shrink-0"></span>
                            <span>Jasa Pembuatan Website &amp; Aplikasi Bisnis</span>
                        </div>

                        {/* Line-by-line headline (stagger 0.08s), readable without waiting for images */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.12]">
                            {HERO_LINES.map((line, i) => (
                                <span key={line} className="block overflow-hidden pb-1">
                                    <motion.span
                                        initial={{ opacity: 0, y: 24 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: MOTION_TOKENS.enterDuration,
                                            delay: i * MOTION_TOKENS.lineStagger,
                                            ease: MOTION_TOKENS.ease,
                                        }}
                                        className={`inline-block ${
                                            i === 2 ? 'bg-blue-100 px-2 border-b-4 border-blue-600' : ''
                                        }`}
                                    >
                                        {line}
                                    </motion.span>
                                </span>
                            ))}
                        </h1>

                        <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed max-w-2xl">
                            Kami merancang website, aplikasi kasir, dan sistem operasional custom agar calon pembeli mudah menemukan usaha Anda dan order masuk lebih rapi.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-1">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => {
                                    trackPixelEvent('Contact', { position: 'hero_cta' });
                                    trackGaEvent('whatsapp_click', { position: 'hero_cta' });
                                }}
                                className="px-7 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2.5"
                            >
                                <MessageSquare size={20} />
                                <span>Konsultasi Gratis</span>
                            </a>

                            <a
                                href="/demo"
                                onClick={() => trackGaEvent('open_demo', { source: 'hero_cta' })}
                                className="px-7 py-4 rounded-full bg-white hover:bg-slate-50 text-slate-900 text-base font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <span>Coba Demo</span>
                                <ArrowRight size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Right: product visual, cropped tight so there is no empty space */}
                    <div className="hidden lg:block lg:col-span-5">
                        <div className="bg-white border-2 border-slate-900 rounded-2xl shadow-[10px_10px_0px_0px_rgba(37,99,235,1)] overflow-hidden">
                            <div className="px-4 py-2.5 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-rose-400 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-amber-300 border border-slate-900"></span>
                                    <span className="w-3 h-3 rounded-full bg-emerald-400 border border-slate-900"></span>
                                </div>
                                <span className="px-3 py-0.5 rounded-full bg-white border border-slate-900 text-xs font-bold text-slate-700">
                                    inxdvi.com
                                </span>
                            </div>
                            <div className="aspect-[5/4] overflow-hidden bg-[#FDFBF7]">
                                <img
                                    src="/images/hero_workspace.webp"
                                    alt="Ilustrasi dashboard web dan aplikasi bisnis INXDVI"
                                    width="1024"
                                    height="1024"
                                    fetchPriority="high"
                                    className="w-full h-full object-cover scale-[1.28] origin-center"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3 mt-12">
                    <span className="text-sm font-bold text-slate-600">
                        Geser atau drag kartu mockup
                    </span>
                    <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        aria-label={isPaused ? 'Putar geser otomatis' : 'Jeda geser otomatis'}
                        className="px-3.5 py-1.5 rounded-full bg-white border-2 border-slate-900 text-sm font-bold text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] flex items-center gap-1.5 cursor-pointer"
                    >
                        {isPaused ? <Play size={14} /> : <Pause size={14} />}
                        <span>{isPaused ? 'Putar' : 'Jeda'}</span>
                    </button>
                </div>
            </div>

            {/* Full-bleed card track: runs edge to edge with soft fade, never hard-cut */}
            <div
                className="mt-3 overflow-hidden cursor-grab active:cursor-grabbing"
                style={{ WebkitMaskImage: EDGE_MASK, maskImage: EDGE_MASK }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
            >
                <motion.div
                    ref={trackRef}
                    drag="x"
                    dragElastic={0}
                    dragMomentum={false}
                    onDragStart={() => setIsDragging(true)}
                    onDragEnd={() => {
                        wrap();
                        setIsDragging(false);
                    }}
                    onDrag={wrap}
                    style={{ x }}
                    className="flex items-center gap-4 sm:gap-6 w-max py-6 pl-4 sm:pl-6"
                >
                    {[...HERO_MOCKUPS, ...HERO_MOCKUPS].map((item, idx) => {
                        const isCenterAccent = idx % 3 === 1;
                        return (
                            <div
                                key={`${item.id}-${idx}`}
                                className={`w-[64vw] sm:w-[300px] md:w-[340px] shrink-0 bg-white border-2 border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] overflow-hidden select-none ${
                                    isCenterAccent ? 'md:scale-[1.05]' : ''
                                }`}
                            >
                                <div className="px-3.5 py-2 bg-[#FAF6EE] border-b-2 border-slate-900 flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400 border border-slate-900"></span>
                                        <span className="w-2.5 h-2.5 rounded-full bg-amber-300 border border-slate-900"></span>
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 border border-slate-900"></span>
                                    </div>
                                    <span className="text-xs font-bold text-blue-600">{item.label}</span>
                                </div>
                                <div className="aspect-[16/10] bg-slate-100 overflow-hidden" aria-hidden="true">
                                    <MockScreen id={item.id} />
                                </div>
                                <div className="p-4 border-t-2 border-slate-900 min-h-[88px]">
                                    <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                        {item.caption}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </header>
    );
}
