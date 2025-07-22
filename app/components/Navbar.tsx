'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrollDir, setScrollDir] = useState<'up' | 'down'>('up');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentY = window.scrollY;
            setScrolled(currentY > 10);

            setScrollDir(currentY > lastScrollY ? 'down' : 'up');
            lastScrollY = currentY;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <AnimatePresence>
            <motion.header
                key="navbar"
                initial={{ opacity: 0, y: -40 }}
                animate={{
                    opacity: 1,
                    y: scrollDir === 'down' ? 32 : 0, // Float halfway down
                    scale: scrolled ? 1.01 : 1,
                    boxShadow: scrolled
                        ? '0 10px 30px rgba(0, 0, 0, 0.25)'
                        : '0 0px 0px rgba(0, 0, 0, 0)',
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className={`fixed left-0 right-0 z-50 rounded-4xl p-4 transition-all duration-300
          ${scrolled ? 'mt-4 md:mx-[300px]' : 'mt-0 mx-0'}
          bg-transparent md:bg-gradient-to-r md:from-teal-500 md:to-sky-500 backdrop-blur-xs`}
            >
                <nav className="w-full flex items-center justify-between px-4">
                    <div className="text-white text-2xl font-semibold hover:text-sky-200 transition-colors">
                        <Link href="/">Favour Dumkwu</Link>
                    </div>

                    <div className="hidden md:flex gap-8">
                        <Link
                            href="/about"
                            className="text-white text-lg font-medium hover:text-sky-200 transition duration-300 transform hover:scale-105"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="text-white text-lg font-medium hover:text-sky-200 transition duration-300 transform hover:scale-105"
                        >
                            Contact
                        </Link>
                    </div>

                    <button onClick={toggleMenu} className="md:hidden text-white">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {isOpen && (
                    <div className="md:hidden backdrop-blur-md p-6 rounded-b-lg shadow-md mt-2">
                        <div className="flex flex-col items-center">
                            <Link
                                href="/"
                                className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition transform hover:scale-105"
                            >
                                Home
                            </Link>
                            <Link
                                href="/about"
                                className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition transform hover:scale-105"
                            >
                                About
                            </Link>
                            <Link
                                href="/contact"
                                className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition transform hover:scale-105"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                )}
            </motion.header>
        </AnimatePresence>
    );
}
