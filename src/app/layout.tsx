import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/providers/motion-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} | Federal Single Audit Pre-Audit Review`,
  description:
    "Deterministic 2 CFR Part 200 ledger-to-NOA verification and pre-audit binders delivered in 48 hours for regional CPA firms and nonprofit finance teams.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-alabaster text-navy antialiased selection:bg-navy selection:text-surface">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
