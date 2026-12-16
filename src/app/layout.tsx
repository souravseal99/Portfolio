import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { SITE_CONFIG } from "@/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) - ${SITE_CONFIG.role}`,
  description: `${SITE_CONFIG.role} at ${SITE_CONFIG.company} with ${SITE_CONFIG.yearsExperience} experience building scalable web applications.`,
  openGraph: {
    title: `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) - ${SITE_CONFIG.role}`,
    description: `${SITE_CONFIG.role} at ${SITE_CONFIG.company} with ${SITE_CONFIG.yearsExperience} experience building scalable web applications.`,
    url: "https://souravseal99.vercel.app",
    siteName: `${SITE_CONFIG.name} Portfolio`,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) - ${SITE_CONFIG.role}`,
    description: `${SITE_CONFIG.hero.headline}`,
    creator: SITE_CONFIG.handle,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-slate-950 focus:font-semibold focus:text-sm"
        >
          Skip to main content
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
