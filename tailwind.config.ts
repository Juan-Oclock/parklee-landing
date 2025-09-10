import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "parklee-green": "#A8DE28",
        "parklee-accent": "#A8DE28",
        "parklee-black": "#0A0A0A",
        "parklee-gray": "#F2F3F5",
        "parklee-gray-text": "#6B7280",
        "parklee-white": "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
