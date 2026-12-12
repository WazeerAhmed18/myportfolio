/** Theme colours are CSS variables (RGB channels) defined in globals.css for light and dark. */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/Components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts}",
  ],
  theme: {
    extend: {
      colors: {
        bg: token("bg"),
        surface: token("surface"),
        raised: token("raised"),
        fg: token("fg"),
        muted: token("muted"),
        subtle: token("subtle"),
        line: token("line"),
        accent: token("accent"),
        "on-accent": token("on-accent"),
        warm: token("warm"),
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
      fontSize: {
        h1: ["clamp(2.5rem, 5.2vw, 4.25rem)", { lineHeight: "1", letterSpacing: "-0.04em" }],
        h2: ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h3: ["clamp(1.125rem, 1.5vw, 1.3rem)", { lineHeight: "1.3", letterSpacing: "-0.015em" }],
        lead: ["clamp(1.05rem, 1.3vw, 1.175rem)", { lineHeight: "1.6", letterSpacing: "-0.005em" }],
      },
      maxWidth: {
        shell: "1240px",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(var(--shadow) / 0.06), 0 8px 24px -12px rgb(var(--shadow) / 0.18)",
        lift: "0 2px 4px rgb(var(--shadow) / 0.06), 0 24px 60px -24px rgb(var(--shadow) / 0.35)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        pulseDot: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgb(var(--accent) / 0.5)" },
          "50%": { boxShadow: "0 0 0 6px rgb(var(--accent) / 0)" },
        },
        bar: { "0%, 100%": { transform: "scaleY(0.35)" }, "50%": { transform: "scaleY(1)" } },
        blink: { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
      },
      animation: {
        marquee: "marquee var(--marquee-speed, 40s) linear infinite",
        "pulse-dot": "pulseDot 2.2s ease-in-out infinite",
        bar: "bar 1.1s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};
