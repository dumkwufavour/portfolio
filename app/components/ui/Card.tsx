'use client';

import { ReactNode, useRef } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    icon: () => ReactNode;
    title: string;
    description?: string;
    delay?: number;
    children?: ReactNode;
    className?: string;
}

export default function Card({
    icon,
    title,
    description,
    delay = 0,
    children,
    className = '',
}: CardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        const card = cardRef.current;
        if (!card) return;

        const { left, top, width, height } = card.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;

        const rotateX = ((y / height) - 0.5) * 8; // adjust tilt depth here
        const rotateY = ((x / width) - 0.5) * -8;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    };

    const resetRotation = () => {
        const card = cardRef.current;
        if (card) {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        }
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetRotation}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={`relative rounded-2xl p-6 text-white overflow-hidden bg-transparent backdrop-blur-md opacity-95 shadow-lg border border-slate-900/100
                        hover:shadow-cyan-500/20 transition-transform duration-350 ease-in-out
                        before:absolute before:inset-0 before:bg-gradient-to-br before:from-cyan-500/10 before:to-teal-300/10
                        before:rounded-[inherit] before:blur-xl before:opacity-0 hover:before:opacity-100
                        will-change-transform perspective-1000 ${className}`}
            style={{ transformStyle: 'preserve-3d' }}
        >
            {icon && <div className="mb-4 text-3xl hover:animate-bounce">{icon()}</div>}
            <h3 className="text-2xl font-bold tracking-wide mb-2">{title}</h3>
            {description && <p className="text-sm leading-relaxed text-white/90">{description}</p>}
            {children && <div className="mt-4">{children}</div>}
        </motion.div>
    );
}
