'use client';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './loading';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        setLoading(true);

        const timer = setTimeout(() => {
            if (isMounted) setLoading(false);
        }, 3000); // Simulated 3-second delay

        // Optional: Scroll to top on route change
        window.scrollTo(0, 0);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [pathname]);

    return (
        <AnimatePresence mode="wait">
            {loading ? (
                <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Loading />
                </motion.div>
            ) : (
                <motion.div
                    key={pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Navbar />
                    {children}
                    <Footer />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
