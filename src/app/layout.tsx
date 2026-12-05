import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = "https://veylan-store.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Veylan Store — Formations IA, productivité et business",
    template: "%s | Veylan Store",
  },
  description:
    "Formations et ressources numériques pour maîtriser l’intelligence artificielle, gagner en productivité, développer vos ventes et créer du contenu.",
  applicationName: "Veylan Store",
  category: "education",
  keywords: [
    "formation intelligence artificielle",
    "formation IA en français",
    "productivité avec l'IA",
    "formation business en ligne",
    "système de vente",
    "création de contenu avec IA",
    "ebooks et formations numériques",
    "Veylan Store",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Veylan Store",
    title: "Veylan Store — Apprendre, créer et développer son activité",
    description:
      "Des formations pratiques pour utiliser l’IA, gagner du temps, développer ses ventes et créer du contenu.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Veylan Store — Formations IA et business",
    description:
      "Apprenez à utiliser l’IA, développez votre activité et créez avec méthode.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}