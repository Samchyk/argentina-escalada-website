import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Argentina Escalada — El arte de ascender",
    template: "%s | Argentina Escalada",
  },
  description:
    "Portal educativo sobre escalada en roca en Argentina. Técnicas, historia, entornos naturales, seguridad y cultura de la escalada en las montañas argentinas.",
  keywords: [
    "escalada Argentina",
    "escalada en roca",
    "boulder",
    "escalada deportiva",
    "Patagonia escalada",
    "técnicas de escalada",
    "seguridad en la montaña",
    "entornos naturales Argentina",
  ],
  openGraph: {
    title: "Argentina Escalada — El arte de ascender",
    description:
      "Portal educativo sobre escalada en roca en Argentina. Técnicas, historia, entornos naturales y cultura de la escalada.",
    url: "https://argentinaescalada.com",
    siteName: "Argentina Escalada",
    locale: "es_AR",
    type: "website",
  },
  alternates: {
    canonical: "https://argentinaescalada.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0f0e0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${cormorant.variable} bg-background`}
    >
      <body
        className="font-sans antialiased min-h-screen flex flex-col"
        suppressHydrationWarning
      >
        <div className="grain" aria-hidden="true" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
