'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        const handleResize = () => {
            setIsMobile(window.innerWidth < 768); // Tailwind's md breakpoint
        };

        handleScroll();
        handleResize();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const showGlass =
        (!isMobile && true) || // always glass on desktop
        (isMobile && scrolled); // only glass on scroll for mobile

    return (
        <AnimatePresence>
            <motion.header
                key="navbar"
                initial={{ opacity: 0, y: -20 }}
                animate={{
                    opacity: 1,
                    y: 0,
                    scale: scrolled ? 1.01 : 1,
                    transition: { duration: 0.3, ease: 'easeInOut' },
                }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 rounded-4xl px-4 py-3 md:px-6 md:py-4
                    ${showGlass
                        ? 'bg-transparent backdrop-blur-[2px] opacity-95 shadow-lg border border-slate-900/100'
                        : 'bg-transparent backdrop-blur-[2px] opacity-95 shadow-lg border border-white/15'
                    }
                `}
            >
                <nav className="flex items-center justify-between max-w-7xl mx-auto">
                    <Link href="/" className="text-white text-2xl font-semibold hover:text-cyan-300 transition-colors">
                        Favour Dumkwu
                    </Link>

                    <div className="hidden md:flex gap-8">
                        <Link
                            href="/about"
                            className="text-white hover:text-cyan-300 text-lg transition duration-300 transform hover:scale-105"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="text-white hover:text-cyan-300 text-lg transition duration-300 transform hover:scale-105"
                        >
                            Contact
                        </Link>
                    </div>

                    <button onClick={toggleMenu} className="md:hidden text-white">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}  
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden mt-2 rounded-b-lg p-4 backdrop-blur-md shadow-md bg-slate-900/80"
                    >
                        <div className="flex flex-col items-center gap-3">
                            <Link href="/" className="text-white text-lg hover:text-cyan-300 transition transform hover:scale-105">
                                Home
                            </Link>
                            <Link href="/about" className="text-white text-lg hover:text-cyan-300 transition transform hover:scale-105">
                                About
                            </Link>
                            <Link href="/contact" className="text-white text-lg hover:text-cyan-300 transition transform hover:scale-105">
                                Contact
                            </Link>
                        </div>
                    </motion.div>
                )}
            </motion.header>
        </AnimatePresence>
    );
}
