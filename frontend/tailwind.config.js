/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'gem-purple': '#7C3AED',
                'gem-pink': '#EC4899',
                'gem-dark': '#0F172A',
                'gem-darker': '#020617',
            },
            fontFamily: {
                'inter': ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
