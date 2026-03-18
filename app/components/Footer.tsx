'use client';

import React from 'react';
import Link from 'next/link';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950 border-t border-slate-800 py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">

                    {/* Contact Information */}
                    <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
                        <p className="text-sm text-slate-400">Get in touch</p>

                        <div className="space-y-2">
                            <Link
                                href="mailto:favourson71@gmail.com"
                                className="block text-lg text-white hover:text-cyan-400 transition-colors duration-300"
                            >
                                favourson71@gmail.com
                            </Link>

                            {/* <Link
                                href="tel:+2349132728654"
                                className="block text-lg text-white hover:text-cyan-400 transition-colors duration-300"
                            >
                                +234 913 272 8654
                            </Link> */}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-8">
                        <Link
                            href="https://linkedin.com/in/favour-dumkwu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white transition-colors duration-300 text-3xl"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin />
                        </Link>

                        <Link
                            href="https://github.com/dumkwufavour"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white transition-colors duration-300 text-3xl"
                            aria-label="GitHub"
                        >
                            <FaGithub />
                        </Link>

                        <Link
                            href="https://x.com/dumkwu_favour/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white transition-colors duration-300 text-3xl"
                            aria-label="X (Twitter)"
                        >
                            <FaXTwitter />
                        </Link>

                        {/* <Link
                            href="https://wa.me/2349132728654"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-white transition-colors duration-300 text-3xl"
                            aria-label="WhatsApp"
                        >
                            <FaWhatsapp />
                        </Link> */}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>
                        &copy; {currentYear} Favour Dumkwu.
                    </p>

                    {/* <p className="flex items-center gap-1.5">
                        Built with Next.js • Tailwind CSS • Framer Motion
                    </p> */}

                    <p>
                        All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}