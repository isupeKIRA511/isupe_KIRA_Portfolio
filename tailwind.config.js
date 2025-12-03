/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'gray-950': '#0A0A0A',
                'gray-900': '#1A1A1A',
                'maroon-red': '#8B2635',
                'dark-maroon': '#6B1F2E',
                'light-maroon': '#A63446',
            },
            fontFamily: {
                'death-note': ['Death Note', 'serif'],
            },
        },
    },
    plugins: [],
}
