'use client';

import React, { useRef, useState } from 'react';

// Declare grecaptcha as a global variable
declare const grecaptcha: any;
import { motion } from 'framer-motion';
import { FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import Link from 'next/link';

export default function ContactPage() {
    const formRef = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setStatus('sending');
        setErrorMessage(null);

        const form = formRef.current!;
        const user_name = form['user_name'].value;
        const user_email = form['user_email'].value;
        const message = form['message'].value;

        try {
            console.log('Sending request to /api/sendEmail');

            const resSend = await fetch('/api/sendEmail', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_name, user_email, message }),
            });

            const resConfirm = await fetch('/api/sendConfirmation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_name, user_email }),
            });

            const sendData = await resSend.json();
            const confirmData = await resConfirm.json();

            if (resSend.ok && resConfirm.ok) {
                setStatus('sent');
                form.reset();
            } else {
                setStatus('error');
                setErrorMessage(
                    sendData.error ||
                    confirmData.error ||
                    'Something went wrong. Please try again.'
                );
            }
        } catch (err) {
            console.error('Fetch error:', err);
            setStatus('error');
            setErrorMessage('Network error. Please try again.');
        }
    };

    return (
        <section className="bg-grid-animate bg-slate-950 text-white px-6 py-20">
            <div className="max-w-3xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-teal-400 text-center mb-10"
                >
                    Let&apos;s Connect
                </motion.h2>

                <p className="text-gray-300 text-center text-lg mb-10">
                    Whether it&apos;s feedback, a question, a collaboration idea, or just a hello, feel free to send anything. I&apos;ll read and reply.
                </p>

                <form
                    ref={formRef}
                    onSubmit={sendEmail}
                    className="space-y-6 bg-slate-900 p-6 rounded-xl shadow-lg"
                >
                    <div>
                        <label className="block mb-2 text-sm text-gray-400">Your Name*</label>
                        <input
                            type="text"
                            name="user_name"
                            required
                            className="w-full p-3 bg-slate-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm text-gray-400">Your Email*</label>
                        <input
                            type="email"
                            name="user_email"
                            required
                            className="w-full p-3 bg-slate-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm text-gray-400">Message / Feedback*</label>
                        <textarea
                            name="message"
                            rows={5}
                            required
                            className="w-full p-3 bg-slate-800 text-white rounded-lg outline-none focus:ring-2 focus:ring-teal-400"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full py-3 bg-teal-500 hover:bg-teal-600 rounded-lg text-white font-medium transition hover:cursor-pointer"
                    >
                        {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>

                    {status === 'sent' && (
                        <p className="text-green-400 mt-2 text-sm text-center">
                            Message sent successfully. Check your email Inbox or Spam for confirmation, ensure it&apos;s from <code className="text-white font-bold text-xl">favourson71@gmail.com</code> only
                        </p>
                    )}
                    {status === 'error' && (
                        <p className="text-red-400 mt-2 text-sm text-center">
                            Something went wrong. Please try again.
                        </p>
                    )}
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-400 mb-4">You can also reach out via:</p>
                    <div className="flex justify-center gap-6 text-2xl text-teal-400">
                        <Link href="mailto:favourson71@email.com" target="_blank" rel="noopener noreferrer">
                            <span className="sr-only">Email</span>
                            <FaEnvelope />
                        </Link>
                        <Link href="https://www.linkedin.com/in/favour-dumkwu/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin />
                        </Link>
                        <Link href="https://x.com/dumkwu_favour/" target="_blank" rel="noopener noreferrer">
                            <FaXTwitter />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
function setErrorMessage(arg0: null) {
    throw new Error('Function not implemented.');
}

