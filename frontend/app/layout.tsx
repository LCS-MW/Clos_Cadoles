// frontend/app/[lang]/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import LanguageSwitcher from "./components/LanguageSwitcher";
import BottomNav from "./components/BottomNav";
import { Locale } from "./lib/dictionaries"; // Vérifie le chemin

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

// On définit une interface propre
interface LayoutProps {
  children: React.ReactNode;
  params: { lang: Locale };
}

export default function RootLayout({ children, params }: LayoutProps) {
  // On s'assure d'avoir une langue par défaut si params.lang est absent
  const lang = params?.lang || "fr";

  return (
    <html lang={lang} className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-sans antialiased bg-stone-50 text-stone-900 relative">
        <LanguageSwitcher />

        <main>{children}</main>

        <BottomNav lang={lang} />
      </body>
    </html>
  );
}
