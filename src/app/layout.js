import localFont from "next/font/local";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: "Wazeer Ahmed — Software Engineer",
  description:
    "Wazeer Ahmed is a Software Engineer in Chennai building React, Next.js and Node.js products, from healthcare platforms to real-time AI voice agent interfaces.",
  authors: [{ name: "Wazeer Ahmed" }],
  openGraph: {
    title: "Wazeer Ahmed — Software Engineer",
    description:
      "React, Next.js, TypeScript and Node.js. Healthcare platforms, dashboards and AI voice agent interfaces.",
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0E" },
  ],
};

/**
 * Runs before first paint: applies the saved (or system) theme, and flags the
 * intro loader on every page load / refresh (skipped only for reduced motion).
 */
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.classList.toggle('dark',t==='dark');d.style.colorScheme=t}catch(e){}try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.setAttribute('data-intro','')}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>{children}</body>
    </html>
  );
}
