import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MOTION_TOKENS } from '../../data/motionTokens';

export default function TestimonialStack({ testimonials = [] }) {
    const [index, setIndex] = useState(0);

    // Hide completely if there are no real testimonials
    if (!testimonials || testimonials.length === 0) {
        return null;
    }

    const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    const current = testimonials[index];

    return (
        <section className="bg-white text-slate-900 py-16 px-4 sm:px-6 border-t-2 border-slate-900">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                        Kata Klien
                    </h2>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={prev}
                            aria-label="Testimoni sebelumnya"
                            className="w-10 h-10 rounded-full border-2 border-slate-900 bg-white hover:bg-slate-50 flex items-center justify-center cursor-pointer"
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={next}
                            aria-label="Testimoni berikutnya"
                            className="w-10 h-10 rounded-full border-2 border-slate-900 bg-white hover:bg-slate-50 flex items-center justify-center cursor-pointer"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={current.id || index}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        onDragEnd={(_, info) => {
                            if (info.offset.x < -50) next();
                            else if (info.offset.x > 50) prev();
                        }}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: MOTION_TOKENS.hoverDuration, ease: MOTION_TOKENS.ease }}
                        className="bg-[#FDFBF7] border-2 border-slate-900 rounded-2xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] cursor-grab active:cursor-grabbing space-y-4"
                    >
                        <p className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed">
                            &ldquo;{current.quote}&rdquo;
                        </p>
                        <div>
                            <p className="text-base font-bold text-slate-900">{current.client_name}</p>
                            {(current.position || current.company) && (
                                <p className="text-sm text-slate-600">
                                    {current.position} {current.company}
                                </p>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
