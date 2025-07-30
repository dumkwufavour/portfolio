// components/ui/Card.tsx
'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    icon: () => ReactNode; // ✅ FIXED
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
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={`rounded-2xl hover:cursor-crosshair border-cyan-500 p-6 shadow-xl bg-gradient-to-br from-slate-950 via-cyan-400 to-slate-900 text-white hover:scale-[1.02] transition-transform duration-300 ${className}`}
        >
            {icon && <div className="mb-4 text-3xl hover:animate-pulse">{icon()}</div>}
            <h3 className="text-2xl font-bold tracking-wide mb-2">{title}</h3>
            {description && <p className="text-sm leading-relaxed text-white/90">{description}</p>}
            {children && <div className="mt-4">{children}</div>}
        </motion.div>
    );
}
