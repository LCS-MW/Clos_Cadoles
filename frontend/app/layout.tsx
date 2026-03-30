// frontend/app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import LanguageSwitcher from "./components/LanguageSwitcher";
import BottomNav from "./components/BottomNav";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Restaurant - Carte",
  description: "Cuisine d'exception",
};

// Next.js 15 attend une Promise pour les params
interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang?: string }>;
}

export default async function RootLayout(props: LayoutProps) {
  // ON ATTEND LES PARAMS (Nécessaire en Next.js 15)
  const params = await props.params;
  const children = props.children;

  // À la racine, lang sera souvent undefined, on force "fr" par défaut
  const lang = (params.lang as "fr" | "en") || "fr";

  return (
    <html lang={lang} className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900 relative">
        <LanguageSwitcher />

        <main>{children}</main>

        {/* On passe la langue à la nav */}
        <BottomNav lang={lang} />
      </body>
    </html>
  );
}
