import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MOTION_TOKENS } from '../../data/motionTokens';

export default function ServiceList({ items }) {
    const [hoveredIdx, setHoveredIdx] = useState(null);
    const [tappedIdx, setTappedIdx] = useState(null);

    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);
    const springX = useSpring(rawX, { stiffness: 260, damping: 26 });
    const springY = useSpring(rawY, { stiffness: 260, damping: 26 });

    const handleMouseMove = (e) => {
        rawX.set(e.clientX + 20);
        rawY.set(e.clientY - 90);
    };

    return (
        <section
            id="solusi"
            className="scroll-mt-24 bg-[#FDFBF7] text-slate-900 rounded-t-[32px] -mt-6 relative z-20 py-20 px-4 sm:px-6 border-t-2 border-slate-900"
        >
            <div className="max-w-7xl mx-auto space-y-10">
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: MOTION_TOKENS.enterDuration, ease: MOTION_TOKENS.ease }}
                    className="max-w-2xl space-y-3"
                >
                    <span className="text-sm font-bold uppercase tracking-wider text-blue-600 block">
                        Solusi Kami
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-display font-bold text-slate-900 leading-tight">
                        Setiap Masalah Dijawab Sistem yang Tepat Guna
                    </h2>
                    <p className="text-base text-slate-700 leading-relaxed">
                        Arahkan kursor (atau ketuk di HP) pada tiap layanan untuk melihat pratinjau.
                    </p>
                </motion.div>

                <div
                    className="border-t-2 border-slate-900 relative"
                    onMouseLeave={() => setHoveredIdx(null)}
                >
                    {items.map((item, idx) => {
                        const isHovered = hoveredIdx === idx;
                        const isTapped = tappedIdx === idx;

                        return (
                            <div
                                key={item.id || idx}
                                onMouseEnter={(e) => {
                                    setHoveredIdx(idx);
                                    handleMouseMove(e);
                                }}
                                onMouseMove={handleMouseMove}
                                onClick={() => setTappedIdx(isTapped ? null : idx)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setTappedIdx(isTapped ? null : idx);
                                    }
                                }}
                                aria-expanded={isTapped}
                                className={`border-b-2 border-slate-900 py-7 sm:py-9 px-4 sm:px-6 cursor-pointer transition-colors duration-200 ${
                                    isHovered || isTapped
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-transparent text-slate-900 hover:bg-blue-600 hover:text-white'
                                }`}
                            >
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                    <div className="flex items-start sm:items-center gap-4 sm:gap-6">
                                        <span
                                            className={`text-lg font-bold shrink-0 ${
                                                isHovered || isTapped ? 'text-white/85' : 'text-blue-600'
                                            }`}
                                        >
                                            0{idx + 1}
                                        </span>
                                        <h3 className="text-2xl sm:text-3xl font-display font-bold leading-tight">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <div className="flex items-center gap-3 shrink-0 self-end lg:self-center">
                                        <span className="px-3.5 py-1.5 rounded-full bg-white text-slate-900 border border-slate-900 text-sm font-bold">
                                            {item.tag}
                                        </span>
                                        <ArrowRight size={20} />
                                    </div>
                                </div>

                                {/* Mobile Tap Inline Image + Explanation */}
                                <AnimatePresence>
                                    {isTapped && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                            className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center bg-white text-slate-900 border-2 border-slate-900 rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                                        >
                                            <div className="md:col-span-5 overflow-hidden rounded-lg border border-slate-900 aspect-[16/10]">
                                                <img
                                                    src={item.preview}
                                                    alt={item.title}
                                                    width="640"
                                                    height="400"
                                                    loading="lazy"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <p className="md:col-span-7 text-base text-slate-700 leading-relaxed font-medium">
                                                {item.description || item.desc}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}

                    {/* Desktop Cursor-Following Preview Image with useSpring */}
                    <AnimatePresence>
                        {hoveredIdx !== null && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.92 }}
                                transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                                style={{
                                    x: springX,
                                    y: springY,
                                }}
                                className="hidden lg:block fixed top-0 left-0 w-64 h-44 bg-white border-2 border-slate-900 rounded-xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden pointer-events-none z-50"
                            >
                                <img
                                    src={items[hoveredIdx]?.preview}
                                    alt=""
                                    width="256"
                                    height="176"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
