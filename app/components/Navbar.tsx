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
                        <Link
                            href="/chatbox"
                            className="text-white hover:text-cyan-300 text-lg transition duration-300 transform hover:scale-105"
                        >
                            AiChat
                        </Link>
                    </div>

                    <button onClick={toggleMenu} className="md:hidden text-white transition duration-600">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Dropdown Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            key="mobile-menu"
                            initial={{ opacity: 0, y: -15, scale: 0.98 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                transition: {
                                    type: "spring",
                                    stiffness: 260,
                                    damping: 60
                                }
                            }}
                            exit={{
                                opacity: 0,
                                y: -15,
                                scale: 0.98,
                                transition: {
                                    duration: 0.5,
                                    ease: "easeInOut"
                                }
                            }}
                            className="md:hidden mt-2 rounded-b-lg p-4 backdrop-blur-lg shadow-lg bg-slate-900/85 border border-white/10"
                        >
                            <motion.div
                                className="flex flex-col items-center gap-3"
                                initial="hidden"
                                animate="show"
                                variants={{
                                    hidden: { opacity: 0, y: 10 },
                                    show: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { staggerChildren: 0.4 }
                                    }
                                }}
                            >
                                {[
                                    { name: "Home", href: "/" },
                                    { name: "About", href: "/about" },
                                    { name: "Contact", href: "/contact" },
                                    { name: "AiChat", href: "/chatbox" }
                                ].map((link) => (
                                    <motion.div
                                        key={link.name}
                                        variants={{
                                            hidden: { opacity: 0, y: 10 },
                                            show: { opacity: 1, y: 0 },
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            className="text-white text-lg hover:text-cyan-300 transition transform hover:scale-105"
                                            onClick={toggleMenu}
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>
        </AnimatePresence>
    );
}
