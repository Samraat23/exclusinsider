import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import siteData from "@/data/site.json";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
  weight: "variable",
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteData.url),
  title: {
    default: `${siteData.name} — ${siteData.tagline}`,
    template: `%s — ${siteData.name}`,
  },
  description: siteData.description,
  keywords: siteData.keywords,
  openGraph: {
    title: `${siteData.name} — ${siteData.tagline}`,
    description: siteData.description,
    url: siteData.url,
    siteName: siteData.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteData.name} — ${siteData.tagline}`,
    description: siteData.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="bg-midnight text-cream font-body antialiased">
        <div className="grain-overlay" />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
