import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://backtola.gg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Back To LA | GTA V Roleplay Server",
    template: "%s | Back To LA",
  },
  description:
    "Back To LA is a hardcore GTA V FiveM roleplay server set across a custom Los Angeles map. Apply for the allowlist, read the city laws, and join the streets tonight.",
  keywords: [
    "GTA V Roleplay",
    "FiveM Server",
    "Los Angeles Roleplay",
    "Back To LA",
    "FiveM RP",
  ],
  openGraph: {
    title: "Back To LA | GTA V Roleplay Server",
    description:
      "A hardcore GTA V FiveM roleplay server set across a custom Los Angeles map. Apply for the allowlist and join the streets tonight.",
    url: siteUrl,
    siteName: "Back To LA",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Back To LA | GTA V Roleplay Server",
    description:
      "A hardcore GTA V FiveM roleplay server set across a custom Los Angeles map.",
    images: ["/images/og-cover.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body bg-midnight bg-noise min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
