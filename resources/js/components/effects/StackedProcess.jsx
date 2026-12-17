import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Compass, PenTool, Code2, Rocket } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/homeData';

const ICONS = [Compass, PenTool, Code2, Rocket];

function ProcessCard({ item, idx, total, useSticky, containerRef }) {
    const IconComp = ICONS[idx] || Compass;
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const start = idx / total;
    const end = Math.min(1, (idx + 1) / total);
    const scale = useTransform(scrollYProgress, [start, end], [1, idx === total - 1 ? 1 : 0.95]);

    // Top offset increases by 16px per card (80px, 96px, 112px, 128px)
    // Offset clears the floating pill navbar, then +16px per card
    const stickyTop = 108 + idx * 16;

    return (
        <motion.div
            style={
                useSticky
                    ? {
                          position: 'sticky',
                          top: `${stickyTop}px`,
                          scale,
                      }
                    : undefined
            }
            className="bg-white border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] origin-top will-change-transform"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 max-w-xl">
                    <div className="flex items-center gap-3">
                        <span className="px-3.5 py-1 rounded-full bg-blue-600 text-white border border-slate-900 text-sm font-bold">
                            Tahap {item.step}
                        </span>
                        <h3 className="text-2xl font-display font-bold text-slate-900">
                            {item.title}
                        </h3>
                    </div>
                    <p className="text-base text-slate-700 leading-relaxed">{item.desc}</p>
                </div>

                <div className="bg-[#FAF6EE] border-2 border-slate-900 rounded-xl p-4 md:w-72 shrink-0 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-blue-600">
                        <IconComp size={16} />
                        <span>Hasil Tahap Ini:</span>
                    </div>
                    <ul className="space-y-1.5 text-sm font-medium text-slate-800">
                        {item.outputs.map((out, oIdx) => (
                            <li key={oIdx} className="flex items-center gap-2">
                                <Check size={14} className="text-blue-600 shrink-0" />
                                <span>{out}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </motion.div>
    );
}

export default function StackedProcess() {
    const containerRef = useRef(null);
    const [useSticky, setUseSticky] = useState(true);

    // Disable sticky stacking if viewport height is too short for cards on mobile
    useEffect(() => {
        if (typeof window === 'undefined') return;
        const checkHeight = () => {
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const isShortMobile = window.innerWidth < 768 && window.innerHeight < 640;
            setUseSticky(!reduced && !isShortMobile);
        };
        checkHeight();
        window.addEventListener('resize', checkHeight, { passive: true });
        return () => window.removeEventListener('resize', checkHeight);
    }, []);

    return (
        <section className="bg-[#FAF6EE] text-slate-900 rounded-t-[32px] -mt-6 relative z-40 py-20 px-4 sm:px-6 border-t-2 border-slate-900">
            <div ref={containerRef} className="max-w-4xl mx-auto space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                        Proses Kerja
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                        4 Tahap Pengerjaan yang Jelas &amp; Terukur
                    </h2>
                    <p className="text-base text-slate-700">
                        Setiap tahap disepakati bersama sebelum berlanjut ke tahap berikutnya.
                    </p>
                </div>

                <div className="space-y-6 pb-8">
                    {PROCESS_STEPS.map((item, idx) => (
                        <ProcessCard
                            key={item.step}
                            item={item}
                            idx={idx}
                            total={PROCESS_STEPS.length}
                            useSticky={useSticky}
                            containerRef={containerRef}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
