import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL = "https://frenzlyss-sketch.github.io/stroikaveka-nsk";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Стройка Века | Ремонт квартир под ключ в Новосибирске по смете",
  description:
    "Комплексный ремонт и дизайн интерьера квартир и домов в Новосибирске с фиксированной сметой, контролем этапов и гарантией.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Стройка Века Новосибирск",
    title: "Стройка Века | Архитектурный ремонт под ключ в Новосибирске",
    description: "Фиксированная смета, поэтапная приемка и Telegram/MAX-отчетность в Новосибирске.",
    images: [{ url: "/stroikaveka-nsk/images/hero-interior.webp", width: 1376, height: 768, alt: "Интерьер после ремонта Стройка Века Новосибирск" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${spaceGrotesk.variable} ${manrope.variable} h-full`}>
      <body className="min-h-full bg-[#FFFFFF] text-[#111827] selection:bg-[#1D4ED8] selection:text-white">
        {children}
      </body>
    </html>
  );
}
