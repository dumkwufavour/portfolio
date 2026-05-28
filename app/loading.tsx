"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function Loading() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;

        const chars =
            "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン█▓▒░∑∏∆∞";
        const fontSize = 14;

        const setup = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        setup();

        const columns = () => Math.floor(canvas.width / fontSize);
        let drops = Array(columns()).fill(1);

        const draw = () => {
            ctx.fillStyle = "rgba(2, 6, 23, 0.08)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.font = `${fontSize}px monospace`;

            // softer neon green (less harsh than pure #0f0)
            ctx.fillStyle = "rgba(45, 212, 191, 0.85)";

            drops.forEach((y, i) => {
                const text = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;

                ctx.fillText(text, x, y * fontSize);

                if (y * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }

                drops[i]++;
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        const handleResize = () => {
            setup();
            drops = Array(columns()).fill(1);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050816] text-white">

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 opacity-60"
            />

            {/* Soft Gradient Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.15),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.12),transparent_60%)]" />

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 flex flex-col items-center text-center"
            >
                {/* Orb Loader */}
                <div className="relative h-28 w-28">
                    <motion.div
                        className="absolute inset-0 rounded-full border border-cyan-400/60"
                        animate={{ rotate: 360 }}
                        transition={{
                            repeat: Infinity,
                            duration: 2.5,
                            ease: "linear",
                        }}
                    />
                    <motion.div
                        className="absolute inset-3 rounded-full border border-indigo-400/40"
                        animate={{ rotate: -360 }}
                        transition={{
                            repeat: Infinity,
                            duration: 4,
                            ease: "linear",
                        }}
                    />
                    <motion.div
                        className="absolute inset-8 rounded-full bg-cyan-400/10 blur-xl"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{
                            repeat: Infinity,
                            duration: 2,
                        }}
                    />
                </div>

                {/* Terminal Text */}
                <div className="mt-10 space-y-2 font-mono text-sm sm:text-base text-cyan-200/80">
                    <p className="text-cyan-300">&gt; initializing system...</p>
                    <p>syncing modules...</p>
                    <p>loading experience layer</p>
                    <p className="text-indigo-300">
                        AI • DATA • ENGINEERING READY
                    </p>

                    <motion.span
                        className="inline-block text-yellow-300"
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                    >
                        _
                    </motion.span>
                </div>

                {/* Subtext */}
                <motion.p
                    className="mt-6 text-xs tracking-[0.3em] text-white/40 uppercase"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                >
                    preparing interface
                </motion.p>
            </motion.div>
        </section>
    );
}