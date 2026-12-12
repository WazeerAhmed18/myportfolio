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
  title: "Wazeer Ahmed — Full Stack Developer",
  description:
    "Wazeer Ahmed is a Full Stack Developer in Chennai building React, Next.js and Node.js products, from healthcare platforms to real-time AI voice agent interfaces.",
  authors: [{ name: "Wazeer Ahmed" }],
  openGraph: {
    title: "Wazeer Ahmed — Full Stack Developer",
    description:
      "React, Next.js, TypeScript and Node.js. Healthcare platforms, dashboards and AI voice agent interfaces.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0B0B0C",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}>
        {children}
      </body>
    </html>
  );
}
