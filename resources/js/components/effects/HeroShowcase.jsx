import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight, Pause, Play } from 'lucide-react';
import { MOTION_TOKENS } from '../../data/motionTokens';
import { HERO_MOCKUPS } from '../../data/homeData';
import { trackPixelEvent, trackGaEvent } from '../../utils/pixel';

const HERO_LINES = ['Web & aplikasi yang', 'bikin bisnismu lebih', 'gampang dapat order'];

export default function HeroShowcase({ whatsappUrl }) {
    const [isPaused, setIsPaused] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [trackX, setTrackX] = useState(0);
    const trackRef = useRef(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced || isPaused || isDragging) return;

        let rafId = null;
        let lastTime = performance.now();

        const tick = (now) => {
            const dt = now - lastTime;
            lastTime = now;
            const el = trackRef.current;
            if (el) {
                const halfWidth = el.scrollWidth / 2;
                if (halfWidth > 0) {
                    setTrackX((prev) => {
                        const next = prev - dt * 0.04;
                        return next <= -halfWidth ? next + halfWidth : next;
                    });
                }
            }
            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [isPaused, isDragging]);

    return (
        <header className="relative pt-28 pb-16 md:pt-36 md:pb-24 retro-grid">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
                <div className="max-w-4xl space-y-6">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] text-sm font-bold text-slate-900">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 border border-slate-900 shrink-0"></span>
                        <span>Jasa Pembuatan Website &amp; Aplikasi Bisnis</span>
                    </div>

                    {/* Line-by-line headline (stagger 0.08s), immediately readable */}
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.12]">
                        {HERO_LINES.map((line, i) => (
                            <span key={line} className="block overflow-hidden">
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

                {/* 6 Screenshot Cards: continuous slow scroll, pause on hover, draggable, pause button */}
                <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between gap-3">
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

                    <div
                        className="overflow-hidden -mx-4 px-4 sm:mx-0 sm:px-0 cursor-grab active:cursor-grabbing"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <motion.div
                            ref={trackRef}
                            drag="x"
                            dragConstraints={{ left: -900, right: 0 }}
                            onDragStart={() => setIsDragging(true)}
                            onDragEnd={() => setIsDragging(false)}
                            style={{ x: trackX }}
                            className="flex items-center gap-4 sm:gap-6 w-max py-4"
                        >
                            {[...HERO_MOCKUPS, ...HERO_MOCKUPS].map((item, idx) => {
                                const isCenterAccent = idx % 3 === 1;
                                return (
                                    <div
                                        key={`${item.id}-${idx}`}
                                        className={`w-[64vw] sm:w-[300px] md:w-[320px] shrink-0 bg-white border-2 border-slate-900 rounded-2xl shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] overflow-hidden select-none transition-transform duration-200 ${
                                            isCenterAccent ? 'md:scale-[1.04]' : ''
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
                                        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                                            <img
                                                src={item.image}
                                                alt={item.label}
                                                width={item.width}
                                                height={item.height}
                                                draggable={false}
                                                fetchPriority={idx === 0 ? 'high' : undefined}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                                {item.caption}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </div>
        </header>
    );
}
