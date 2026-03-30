// frontend/app/page.tsx

import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import SectionDivider from "./components/SectionDivider";
import BottomNav from "./components/BottomNav";
import BackgroundOrnaments from "./components/BackgroundOrnaments";

import { getMenuFromApi } from "./services/menu";
import { Plat } from "./types/menu";
import { dict, Locale } from "./lib/dictionaries";

export default async function Home(props: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const searchParams = await props.searchParams;
  const lang = (searchParams?.lang as Locale) || "fr";
  const t = dict[lang] || dict.fr;

  const menuItems: Plat[] = await getMenuFromApi(lang);

  const entrees = menuItems.filter((p) => p.category === "Entrées");
  const plats = menuItems.filter((p) => p.category === "Plats");
  const desserts = menuItems.filter((p) => p.category === "Desserts");

  return (
    <main className="min-h-screen pb-32 bg-[var(--color-paper)] relative">
      <BackgroundOrnaments />

      <div key={lang} className="relative z-10 animate-lang-switch">
        <div id="hero">
          <Hero lang={lang} />
        </div>

        <BottomNav lang={lang} />

        <SectionDivider />
        <div id="entrees" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection title={t.entreesTitle} items={entrees} lang={lang} />
        </div>

        <SectionDivider />
        <div id="plats" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection
            title={t.platsTitle}
            items={plats}
            enableFilters={true}
            lang={lang}
          />
        </div>

        <SectionDivider />
        <div id="desserts" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection title={t.dessertsTitle} items={desserts} lang={lang} />
        </div>

        <footer className="text-center pt-24 pb-8 px-4">
          <div className="w-12 h-[1px] bg-stone-300 mx-auto mb-6"></div>
          <p className="text-stone-400 text-xs tracking-[0.2em] uppercase mb-2">
            {t.footer}
          </p>
        </footer>
      </div>
    </main>
  );
}
