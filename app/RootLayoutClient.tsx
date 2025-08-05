'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './loading';
import { GA_TRACKING_ID, pageview } from '@/lib/gtag';

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 3000);
        window.scrollTo(0, 0);

        // Track page view
        if (pathname) pageview(pathname);

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <>
            {/* Google Analytics Script */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
                strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GA_TRACKING_ID}', {
                        page_path: window.location.pathname,
                    });
                `}
            </Script>

            <AnimatePresence mode="wait">
                <motion.div
                    key={loading ? 'loading' : pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {loading ? <Loading /> : (
                        <>
                            <Navbar />
                            {children}
                            <Footer />
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
        </>
    );
}
