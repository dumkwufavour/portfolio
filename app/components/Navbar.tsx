'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        const handleResize = () => setIsMobile(window.innerWidth < 768);

        handleScroll();
        handleResize();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
        { name: 'Data Projects', href: '/dataproject' },
        {name: 'Software Projects', href: '/softwareproject'},
        { name: 'AiChat', href: '/chatbox' },
    ];

    const showGlass = (!isMobile && true) || (isMobile && scrolled);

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
                        ? 'bg-transparent backdrop-blur-[2px] opacity-95 shadow-lg border border-slate-900'
                        : 'bg-transparent backdrop-blur-[2px] opacity-95 shadow-lg border border-white/15'
                    }`}
            >
                <nav className="flex items-center justify-between max-w-7xl mx-auto relative">

                    {/* Logo - Left on Desktop, Center on Mobile */}
                    <div className="md:static absolute left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0">
                        <Link
                            href="/"
                            className="text-white text-2xl font-semibold hover:text-cyan-300 transition-colors whitespace-nowrap"
                        >
                            Favour Dumkwu
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-8 ml-auto">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-lg border border-b-slate-400 px-2 bg-slate-800 rounded-full transition duration-300 transform hover:scale-105 ${pathname === link.href
                                    ? 'text-cyan-300 font-medium'
                                    : 'text-white hover:text-cyan-300'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button - Always on the right */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-white transition duration-300 hover:text-cyan-300 z-10 hover:scale-110 p-2 hover:cursor-pointer "
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </nav>

                {/* Mobile Dropdown */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            key="mobile-menu"
                            initial={{ opacity: 0, y: -15, scale: 0.98 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                transition: { type: 'spring', stiffness: 260, damping: 60 },
                            }}
                            exit={{
                                opacity: 0,
                                y: -15,
                                scale: 0.98,
                                transition: { duration: 0.5, ease: 'easeInOut' },
                            }}
                            className="md:hidden fixed left-0 right-0 mt-2 mx-4 rounded-2xl p-6 
                       backdrop-blur-xl shadow-2xl bg-slate-900/95 border border-white/10"
                        // ^ mx-4 gives nice breathing room on sides while staying almost full-width
                        >
                            <motion.div
                                className="flex flex-col items-center gap-6 text-lg"
                                initial="hidden"
                                animate="show"
                                variants={{
                                    hidden: { opacity: 0 },
                                    show: { opacity: 1, transition: { staggerChildren: 0.08 } },
                                }}
                            >
                                {navLinks.map((link) => (
                                    <motion.div
                                        key={link.name}
                                        variants={{
                                            hidden: { opacity: 0, y: 12 },
                                            show: { opacity: 1, y: 0 },
                                        }}
                                    >
                                        <Link
                                            href={link.href}
                                            className={`transition duration-300 ${pathname === link.href
                                                ? 'text-cyan-300 font-medium'
                                                : 'text-white hover:text-cyan-300'
                                                }`}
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