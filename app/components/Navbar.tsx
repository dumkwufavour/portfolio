'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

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
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 rounded-4xl p-4 
                    px-4 py-3 md:px-6 md:py-4
                    ${scrolled ? 'shadow-lg backdrop-blur-md bg-gradient-to-r from-teal-500 md:to-sky-500' : 'bg-transparent'}
                `}
            >
                <nav className="flex items-center justify-between max-w-7xl mx-auto">
                    <Link href="/" className="text-white text-2xl font-semibold hover:text-cyan-300 transition-colors">
                        Favour Dumkwu
                    </Link>

                    <div className="hidden md:flex gap-8">
                        <Link href="/about" className="text-white hover:text-cyan-300 text-lg transition duration-300 transform hover:scale-105">
                            About
                        </Link>
                        <Link href="/contact" className="text-white hover:text-cyan-300 text-lg transition duration-300 transform hover:scale-105">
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
                        className="md:hidden mt-2 rounded-b-lg p-4 backdrop-blur-md shadow-md "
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
