import './bootstrap';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';

const Home = lazy(() => import('./pages/Home'));
const Demo = lazy(() => import('./pages/Demo'));
const BlogIndex = lazy(() => import('./pages/BlogIndex'));
const BlogShow = lazy(() => import('./pages/BlogShow'));

function SessionIntro() {
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') return false;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return false;
        return !window.sessionStorage.getItem('inxdvi_intro_seen');
    });

    useEffect(() => {
        if (!visible) return;
        window.sessionStorage.setItem('inxdvi_intro_seen', '1');
        // Max 1.5s once per session
        const timer = window.setTimeout(() => setVisible(false), 1050);
        return () => window.clearTimeout(timer);
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.3, ease: 'easeOut' } }}
                    className="fixed inset-0 z-[100] bg-slate-900 text-white flex flex-col items-center justify-center gap-4 pointer-events-none"
                    aria-hidden="true"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="text-4xl sm:text-6xl font-display font-bold tracking-tight"
                    >
                        INXDVI<span className="text-blue-500">.</span>
                    </motion.div>
                    <div className="w-36 h-1 bg-white/20 overflow-hidden rounded-full">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 0.85, ease: 'easeInOut' }}
                            className="h-full bg-blue-500 origin-left"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

const container = document.getElementById('root');

if (container) {
    const page = container.getAttribute('data-page');
    let props = {};
    try {
        props = JSON.parse(container.getAttribute('data-props') || '{}');
    } catch (e) {
        console.error('Failed to parse page props:', e);
    }

    const root = createRoot(container);

    root.render(
        <HelmetProvider>
            <MotionConfig reducedMotion="user">
                <SessionIntro />
                <Suspense
                    fallback={
                        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center">
                            <span className="text-2xl font-display font-bold text-slate-900">
                                INXDVI<span className="text-blue-600">.</span>
                            </span>
                        </div>
                    }
                >
                    {page === 'home' && <Home {...props} />}
                    {page === 'demo' && <Demo {...props} />}
                    {page === 'blog-index' && <BlogIndex {...props} />}
                    {page === 'blog-show' && <BlogShow {...props} />}
                    {page !== 'home' && page !== 'demo' && page !== 'blog-index' && page !== 'blog-show' && (
                        <div className="p-8 text-center text-red-500">Unknown page component: {page}</div>
                    )}
                </Suspense>
            </MotionConfig>
        </HelmetProvider>
    );
}
