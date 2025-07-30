// components/ui/Button.tsx
'use client';

import { ButtonHTMLAttributes } from 'react';
import { motion, MotionProps } from 'framer-motion';
import clsx from 'clsx';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof MotionProps>, MotionProps {
    label: string;
    variant?: 'primary' | 'secondary';
}

export default function Button({
    label,
    variant = 'primary',
    className,
    ...props
}: ButtonProps) {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={clsx(
                'px-6 py-2 rounded-xl font-semibold transition-all duration-200',
                variant === 'primary'
                    ? 'bg-gradient-to-r from-sky-400 via-cyan-400 to-sky-500 text-white'
                    : 'bg-white text-cyan-600 border border-cyan-500',
                className
            )}
            {...props}
        >
            {label}
        </motion.button>
    );
}