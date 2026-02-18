// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        // Add any other folders where you use Tailwind classes
        './src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    darkMode: 'media', // or 'class' if you want manual dark mode toggle
    theme: {
        extend: {
            // You can add custom colors, fonts, spacing, etc. here
            colors: {
                cyan: {
                    300: '#67e8f9',
                    400: '#22d3ee',
                    500: '#06b6d4',
                },
                teal: {
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'grid-scroll': 'gridScroll 20s linear infinite',
            },
            keyframes: {
                gridScroll: {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '40px 40px' },
                },
            },
            backgroundImage: {
                'grid-pattern': 'radial-gradient(var(--grid-color) 1px, transparent 1px)',
            },
        },
    },
    plugins: [
        // Add any Tailwind plugins you use (e.g., typography, forms)
        // require('@tailwindcss/typography'),
    ],
}

export default config