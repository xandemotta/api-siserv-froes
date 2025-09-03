import { colors } from './src/styles/colors'
import { fontFamily } from './src/styles/font-family'

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './index.{ts,tsx}',
        './src/app/**/*.{ts,tsx}',
        './src/components/**/*.{ts,tsx}',
    ],

    presets: [require('nativewind/preset')],
    theme: {
        extend: {
            colors,
            fontFamily,
            fontSize: {
                xs: '0.75rem',
            },
            screens: {
                xs: '360px',
            },
            animation: {
                'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                slideIn: 'slideIn .25s ease-in-out forwards var(--delay, 0);',
            },
            keyframes: {
                slideIn: {
                    '0%': { opacity: 0, transform: 'translateX(100%)' },
                    '100%': { opacity: 1, transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [],
}
