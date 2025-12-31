'use client';

import React from 'react';
import { FaGithub, FaLinkedin, FaMailBulk, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import Link from 'next/link';
// import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-teal-500 to-sky-500 text-white py-12">
            <div className="max-w-7xl mx-auto px-6">
                {/* Contact Info Section */}
                <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
                    <div className="flex flex-col items-center space-y-3">
                        <p className="flex items-center gap-2 text-lg">
                            <FaMailBulk size={40} className="bg-transparent backdrop-blur-md shadow-md shadow-slate-900/100 border border-cyan-500/100 rounded-full px-2" />
                            <Link
                                href="mailto:favourson71@gmail.com"
                                className="hover:text-sky-200 bg-transparent backdrop-blur-md opacity-95 shadow-md border shadow-slate-900/100 border-cyan-500/100 rounded-full p-2 transition duration-600"
                            >
                                favourson71@gmail.com
                            </Link>
                        </p>
                        <p className="flex items-center gap-2 text-lg">
                            <Link
                                href=" https://wa.me/message/E7DOG6FOPCJ3H1 "
                                target="_blank">
                                <FaWhatsapp size={40} className="bg-transparent backdrop-blur-md shadow-md shadow-slate-900/100 border border-cyan-500/100 rounded-full p-2 transition duration-600" />
                            </Link>
                            <Link
                                href="tel:+2349132728654"
                                className="hover:text-sky-200 bg-transparent backdrop-blur-md opacity-95 shadow-md border shadow-slate-900/100 border-cyan-500/100 rounded-full p-2 transition duration-600"
                            >
                                +234-913-272-8654
                            </Link>
                        </p>
                    </div>

                    {/* Social Media Links */}
                    <div className="flex gap-6 text-xl">
                        <Link
                            href="https://linkedin.com/in/favour-dumkwu"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-sky-200 transition-colors duration-600 bg-transparent backdrop-blur-md opacity-95 shadow-md shadow-slate-900/100 border border-cyan-500/100 p-5 rounded-full"
                        >
                            <FaLinkedin />
                        </Link>
                        <Link
                            href="https://github.com/dumkwufavour"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-sky-200 transition-colors duration-600 bg-transparent backdrop-blur-md opacity-95 shadow-md border shadow-slate-900/100 border-cyan-500/100 rounded-full p-5"
                        >
                            <FaGithub />
                        </Link>
                        <Link
                            href="https://x.com/dumkwu_favour/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-sky-200 transition-colors duration-600 bg-transparent backdrop-blur-md opacity-95 shadow-md shadow-slate-900/100 border border-cyan-500/100 rounded-full p-5"
                        >
                            <FaXTwitter />
                        </Link>
                    </div>
                </div>

                {/* WhatsApp QR Code */}
                {/* <div className="mt-10 flex flex-col items-center">
                    <p className="mb-2 text-sm text-white/80">Scan to chat on WhatsApp</p>
                    <Image
                        src="/WhatsApp Image 2025-07-31 at 02.26.30_5b9edd99.jpg" // Update this path if needed
                        alt="WhatsApp QR Code"
                        width={120}
                        height={120}
                        className="rounded-lg border border-cyan-400/50 shadow-md shadow-slate-900/70 backdrop-blur-sm"
                    />
                </div> */}

                {/* Notification Section */}
                <div className="mt-10 text-center text-sm text-gray-200">
                    <p>
                        I'm constantly updating this site with new projects and insights, check back often! Have suggestions to make it even better? I&apos;d love to hear them. Reach out via my{' '}
                        <Link href="/contact" className="text-cyan-300 hover:text-cyan-100 underline transition duration-300">
                            contact page
                        </Link> or gmail.
                    </p>
                </div>

                {/* Copyright Section */}
                <div className="mt-6 text-center text-sm text-gray-200">
                    <p>&copy; {new Date().getFullYear()} Favour Isioma Dumkwu. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}