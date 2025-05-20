'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Loading() {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden text-white font-mono">
            {/* Background FX */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Radial core glow */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,_#06b6d4_0%,_#020617_80%)] opacity-10" />

                {/* 3D Parallax Grid */}
                <div className="absolute inset-0 bg-grid-cyan-500/[0.06] animate-panGrid z-0 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />

                {/* Matrix rain effect (pseudo code stream) */}
                <div className="absolute inset-0 text-green-400 text-xs leading-none font-mono opacity-5 whitespace-pre-wrap pointer-events-none animate-codeRain z-0">
{`110101011100
001011011000
011010110101
100101101011
101100010111`}
                </div>

                {/* Grain/noise overlay */}
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] z-0 mix-blend-soft-light pointer-events-none" />

                {/* Scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:100%_3px] opacity-10 pointer-events-none" />
            </div>

            {/* Central energy pulse */}
            <motion.div
                className="absolute w-[800px] h-[800px] bg-cyan-400 rounded-full blur-3xl opacity-30 z-0"
                animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            />

            {/* Scan beam */}
            <motion.div
                className="absolute w-full h-[5px] bg-cyan-500/20 blur-sm"
                animate={{ y: ['0%', '100%'] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
            />

            {/* Foreground Content */}
            <motion.div
                className="text-center space-y-8 relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
            >
                {/* Multi-layer Spinner */}
                <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-[6px] border-cyan-400 border-t-transparent rounded-full animate-spin shadow-[0_0_20px_#0ff]" />
                    <div className="absolute inset-2 border-[4px] border-cyan-500 border-b-transparent rounded-full animate-spin reverse-slow shadow-[0_0_10px_#0ff]" />
                </div>

                {/* Glitch Text */}
                <motion.h1
                    className="text-2xl md:text-3xl font-bold text-cyan-400 glitch-text relative"
                    data-text="Initializing Systems..."
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                >
                    Initializing Systems...
                </motion.h1>

                <motion.p
                    className="text-sm text-cyan-300/60 tracking-widest"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    Syncing Neural Layers • Booting Subroutines • Deploying Quantum Node
                </motion.p>
            </motion.div>

            {/* Glitch & Extra Animations */}
            <style jsx>{`
                .glitch-text {
                    position: relative;
                }

                .glitch-text::before,
                .glitch-text::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    color: #0ff;
                    overflow: hidden;
                }

                .glitch-text::before {
                    animation: glitchTop 2s infinite linear alternate-reverse;
                    clip: rect(0, 9999px, 0, 0);
                    transform: translate(-2px, -1px);
                }

                .glitch-text::after {
                    animation: glitchBottom 2s infinite linear alternate-reverse;
                    clip: rect(100%, 9999px, 100%, 0);
                    transform: translate(2px, 1px);
                }

                @keyframes glitchTop {
                    0%, 100% { clip: rect(0, 9999px, 0, 0); transform: translate(0); }
                    20% { clip: rect(0, 9999px, 40%, 0); transform: translate(-2px, -2px); }
                    40% { clip: rect(0, 9999px, 80%, 0); transform: translate(2px, 1px); }
                }

                @keyframes glitchBottom {
                    0%, 100% { clip: rect(100%, 9999px, 100%, 0); transform: translate(0); }
                    20% { clip: rect(60%, 9999px, 100%, 0); transform: translate(2px, 2px); }
                    40% { clip: rect(80%, 9999px, 100%, 0); transform: translate(-2px, -1px); }
                }

                .reverse-slow {
                    animation-direction: reverse;
                    animation-duration: 3s;
                }

                @keyframes panGrid {
                    0% { background-position: 0 0; }
                    100% { background-position: 0 100px; }
                }

                .animate-panGrid {
                    animation: panGrid 6s linear infinite;
                }

                @keyframes codeRain {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(100%); }
                }

                .animate-codeRain {
                    animation: codeRain 10s linear infinite;
                }
            `}</style>
        </section>
    );
}
