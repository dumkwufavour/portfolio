'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Suspense } from 'react'; // ← add this
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './loading'; // your loading component

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [pathname]);

    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="min-h-screen flex flex-col bg-slate-950 text-white"
        >
            <Navbar />

            {/* Wrap children in Suspense */}
            <Suspense fallback={<Loading />}>
                <main className="flex-grow">{children}</main>
            </Suspense>

            <Footer />
        </motion.div>
    );
}