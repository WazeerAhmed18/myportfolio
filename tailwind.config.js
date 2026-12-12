/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/Components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0B0C",
          900: "#0B0B0C",
          800: "#121214",
          700: "#19191C",
          600: "#232327",
          500: "#2E2E33",
        },
        paper: {
          DEFAULT: "#EDEAE3",
          dim: "#A9A6A0",
          mute: "#76736E",
        },
        signal: {
          DEFAULT: "#D4FF3A",
          dim: "#A8CC2A",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      fontSize: {
        mega: ["clamp(3.6rem, 13vw, 13.5rem)", { lineHeight: "0.86", letterSpacing: "-0.045em" }],
        display: ["clamp(2.6rem, 6.4vw, 6.2rem)", { lineHeight: "0.95", letterSpacing: "-0.035em" }],
      },
      maxWidth: {
        shell: "1440px",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          from: { transform: "translateX(-50%)" },
          to: { transform: "translateX(0)" },
        },
        pulseDot: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(212,255,58,0.55)" },
          "50%": { boxShadow: "0 0 0 7px rgba(212,255,58,0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-speed, 40s) linear infinite",
        "marquee-rev": "marquee-rev var(--marquee-speed, 40s) linear infinite",
        "pulse-dot": "pulseDot 2.2s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
