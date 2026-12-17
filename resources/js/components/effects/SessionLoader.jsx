import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOTION_TOKENS } from '../../data/motionTokens';

export default function SessionLoader() {
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') return false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return false;
        return !window.sessionStorage.getItem('inxdvi_intro_seen');
    });
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!visible) return;
        window.sessionStorage.setItem('inxdvi_intro_seen', '1');

        const start = performance.now();
        const duration = 1100; // max 1.5s total including exit
        let rafId = null;

        const tick = (now) => {
            const elapsed = now - start;
            const pct = Math.min(100, Math.round((elapsed / duration) * 100));
            setProgress(pct);
            if (elapsed < duration) {
                rafId = window.requestAnimationFrame(tick);
            } else {
                setVisible(false);
            }
        };

        rafId = window.requestAnimationFrame(tick);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [visible]);

    const handleSkip = () => {
        if (typeof window !== 'undefined') {
            window.sessionStorage.setItem('inxdvi_intro_seen', '1');
        }
        setVisible(false);
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.25, ease: MOTION_TOKENS.ease } }}
                    className="fixed inset-0 z-[100] bg-slate-900 text-white flex flex-col items-center justify-center gap-6 px-6"
                    aria-label="Memuat halaman"
                >
                    <img
                        src="/images/logo_transparent1.webp"
                        alt="INXDVI"
                        width="160"
                        height="54"
                        className="h-12 w-auto object-contain brightness-0 invert"
                    />
                    <div className="text-4xl sm:text-5xl font-display font-bold tabular-nums">
                        {progress}%
                    </div>
                    <button
                        type="button"
                        onClick={handleSkip}
                        className="px-4 py-1.5 rounded-full border border-white/30 text-sm font-bold text-white/85 hover:text-white hover:border-white cursor-pointer"
                    >
                        Lewati
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
