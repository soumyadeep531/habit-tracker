/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                discipline: {
                    black: '#0a0a0a',
                    gray: {
                        900: '#1a1a1a',
                        800: '#2a2a2a',
                        700: '#3a3a3a',
                        600: '#4a4a4a',
                        500: '#6a6a6a',
                        400: '#8a8a8a',
                        300: '#aaaaaa',
                    },
                    white: '#f5f5f5',
                    accent: '#ffffff',
                },
                success: '#22c55e',
                failure: '#ef4444',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                inter: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
