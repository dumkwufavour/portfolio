'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Loading() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Matrix Rain Effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン█▓▒░≠≡±×÷∞√∝∂∆∇∏∑∫∮∝∴∵∴∵∴∵';
        const fontSize = 14;
        const columns = canvas.width / fontSize;

        const drops: number[] = Array(Math.floor(columns)).fill(1);

        const draw = () => {
            ctx.fillStyle = 'rgba(2, 6, 23, 0.05)'; // subtle trail fade
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#0f0'; // classic green
            ctx.font = `${fontSize}px 'Courier New', monospace`;

            drops.forEach((y, i) => {
                const text = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;

                ctx.fillText(text, x, y * fontSize);

                // Random reset for variety + occasional bright leader
                if (y * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            });
        };

        const interval = setInterval(draw, 35);

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden text-white font-mono">
            {/* Matrix Rain Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 z-0 opacity-70 pointer-events-none"
            />

            {/* Background Layers */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Deep radial glow */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_30%_20%,#0ff_0%,#020617_70%)] opacity-15" />

                {/* Stronger scanlines */}
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,255,0,0.04)_1px,transparent_1px)] bg-size-[100%_4px] opacity-40" />

                {/* Vertical scan beam */}
                <motion.div
                    className="absolute w-full h-1 bg-linear-to-r from-transparent via-cyan-400/60 to-transparent blur-sm"
                    animate={{ y: ['-100%', '200%'] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: 'linear' }}
                />

                {/* Horizontal glitch flicker */}
                <motion.div
                    className="absolute inset-0 bg-cyan-500/5"
                    animate={{ opacity: [0, 0.15, 0] }}
                    transition={{ repeat: Infinity, duration: 0.15, times: [0, 0.1, 1], repeatDelay: 2.5 }}
                />
            </div>

            {/* Central Content */}
            <motion.div
                className="text-center space-y-10 relative z-10 max-w-3xl px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.4 }}
            >
                {/* Triple-orbit spinner with neon */}
                <div className="relative w-32 h-32 mx-auto">
                    <motion.div
                        className="absolute inset-0 rounded-full border-4 border-cyan-400/60 animate-spin"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.div
                        className="absolute inset-4 rounded-full border-4 border-teal-300/70 animate-spin"
                        animate={{ rotate: -360 }}
                        transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.div
                        className="absolute inset-[30%] rounded-full bg-linear-to-br from-cyan-400/30 to-purple-500/20 blur-xl"
                        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </div>

                {/* Terminal-style boot text with typing + glitch */}
                <motion.div
                    className="font-mono text-cyan-300/90 text-xl md:text-2xl tracking-wider glitch-terminal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    <span className="text-green-400">&gt; BOOT_SEQUENCE_INIT...</span>
                    <br />
                    <span className="text-green-400/80">NEURAL_NET_SYNC [OK]</span>
                    <br />
                    <span className="text-cyan-400">QUANTUM_NODE_DEPLOY [ACTIVE]</span>
                    <br />
                    <span className="text-purple-400 animate-pulse">MLOps • GEN_AI • DATA_STREAMS ONLINE</span>
                    <br />
                    <motion.span
                        className="inline-block text-yellow-300"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1.2 }}
                    >
                        _
                    </motion.span>
                </motion.div>

                <motion.p
                    className="text-sm md:text-base text-cyan-200/50 tracking-[0.25em] uppercase"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 3.5 }}
                >
                    INITIALIZING ADVANCED COMPUTATION LAYERS • STAND BY
                </motion.p>
            </motion.div>

            {/* Enhanced Glitch Style */}
            <style jsx global>{`
        .glitch-terminal {
          position: relative;
          display: inline-block;
        }

        .glitch-terminal::before,
        .glitch-terminal::after {
          content: attr(data-text) "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0.8;
        }

        .glitch-terminal::before {
          left: 2px;
          text-shadow: -2px 0 #f0f, 2px 0 #0ff;
          clip: rect(0, 900px, 0, 0);
          animation: glitch-anim 4s infinite linear alternate-reverse;
        }

        .glitch-terminal::after {
          left: -2px;
          text-shadow: -2px 0 #f0f, 2px 0 #0ff;
          clip: rect(100%, 900px, 100%, 0);
          animation: glitch-anim2 5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0%   { clip: rect(42px, 9999px, 44px, 0); transform: skew(0.6deg); }
          5%   { clip: rect(17px, 9999px, 59px, 0); transform: skew(0.2deg); }
          10%  { clip: rect(63px, 9999px, 27px, 0); transform: skew(0.8deg); }
          /* ... more random frames for organic glitch feel ... */
          100% { clip: rect(8px, 9999px, 92px, 0); transform: skew(0.4deg); }
        }

        @keyframes glitch-anim2 {
          0%   { clip: rect(65px, 9999px, 100px, 0); transform: skew(-0.4deg); }
          20%  { clip: rect(76px, 9999px, 3px, 0); transform: skew(-0.8deg); }
          /* add more for variety */
        }
      `}</style>
        </section>
    );
}