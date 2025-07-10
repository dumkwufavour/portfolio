'use client';

import React from 'react';
import { FaGithub, FaLinkedin, FaMailBulk, FaPhoneAlt, FaWhatsapp} from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-teal-500 to-sky-500 text-white py-12">
            <div className="max-w-7xl mx-auto px-6">
                {/* Contact Info Section */}
                <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
                    <div className="flex flex-col items-center space-y-3">
                        {/* <h2 className="text-2xl font-semibold">Contact Information</h2> */}
                        <p className="flex items-center gap-2 text-lg">
                            <FaMailBulk size={20} />
                            <Link href="mailto:favourson71@gmail.com" className="hover:text-sky-200">
                                favourson71@gmail.com
                            </Link>
                        </p>
                        <p className="flex items-center gap-2 text-lg">
                            <FaPhoneAlt size={20} />
                            <FaWhatsapp size={25} />
                            <Link href="tel:+2349132728654" className="hover:text-sky-200">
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
                            className="text-white hover:text-sky-200 transition-colors duration-300"
                        >
                            <FaLinkedin />
                        </Link>
                        <Link
                            href="https://github.com/dumkwufavour"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-sky-200 transition-colors duration-300"
                        >
                            <FaGithub />
                        </Link>
                         <Link
                            href="https://x.com/dumkwu_favour/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-sky-200 transition-colors duration-300"
                        >
                            <FaXTwitter />
                        </Link>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="mt-6 text-center text-sm text-gray-200">
                    <p>&copy; {new Date().getFullYear()} Favour Isioma Dumkwu. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
