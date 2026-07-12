import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/lib/LanguageContext";

export const metadata: Metadata = {
  title: "Domaine des Grottes – Maison d'hôtes troglodyte à Latrach, Hammamet",
  description:
    "Séjour nature authentique dans des suites troglodytes en Tunisie. Hébergement de charme avec piscine en oliveraie à Latrach, Hammamet.",
  keywords:
    "maison d'hôtes troglodyte Tunisie, séjour nature authentique, hébergement charme Latrach, domaine piscine oliveraie, expérience unique dans des grottes",
  openGraph: {
    title: "Domaine des Grottes – Maison d'hôtes Latrach",
    description: "Une expérience unique au cœur des grottes et d'une oliveraie de 5 hectares.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
