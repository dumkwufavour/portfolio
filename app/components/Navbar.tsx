'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <header className="bg-gradient-to-r from-teal-500 to-sky-500 p-4 shadow-lg sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="text-white text-2xl font-semibold hover:text-sky-200 transition-colors">
                    <Link href="/">Favour Dumkwu</Link>
                </div>

                {/* Menu Items for larger screens */}
                <div className="hidden md:flex gap-8">
                    <Link
                        href="/about"
                        className="text-white text-lg font-medium hover:text-sky-200 transition duration-300 ease-in-out transform hover:scale-105"
                    >
                        About
                    </Link>
                    <Link
                        href="/contact"
                        className="text-white text-lg font-medium hover:text-sky-200 transition duration-300 ease-in-out transform hover:scale-105"
                    >
                        Contact
                    </Link>
                </div>

                {/* Mobile Menu Icon */}
                <button onClick={toggleMenu} className="md:hidden text-white">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-gradient-to-r from-teal-500 to-sky-500 p-6 rounded-b-lg shadow-lg">
                    <div className="flex flex-col items-center">
                        <Link
                            href="/"
                            className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition duration-300 ease-in-out transform hover:scale-105"
                        >
                            Home
                        </Link>
                        <Link
                            href="/about"
                            className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition duration-300 ease-in-out transform hover:scale-105"
                        >
                            About
                        </Link>
                        <Link
                            href="/contact"
                            className="text-white py-3 text-xl font-semibold hover:text-sky-200 transition duration-300 ease-in-out transform hover:scale-105"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
