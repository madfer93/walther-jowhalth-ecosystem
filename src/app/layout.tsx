import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Walther Parrado — Sincelejo, Sucre",
    template: "%s | Dr. Walther Parrado",
  },
  description:
    "Sitio personal del Dr. José Walther Parrado Corredor. Opinión, reflexiones y columnas sobre Sincelejo, Sucre y Colombia.",
  keywords: ["Walther Parrado", "Sincelejo", "Sucre", "política", "columnista", "Colombia"],
  authors: [{ name: "Dr. José Walther Parrado Corredor" }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Dr. Walther Parrado",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-outfit)]">
        {children}
      </body>
    </html>
  );
}
