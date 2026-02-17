import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import SectionDivider from "./components/SectionDivider";
import BottomNav from "./components/BottomNav";
import BackgroundOrnaments from "./components/BackgroundOrnaments";

import { getMenuFromApi } from "./services/menu";
import { Plat } from "./types/menu";

export default async function Home() {
  const menuItems: Plat[] = await getMenuFromApi();

  const entrees = menuItems.filter((p) => p.category === "Entrées");
  const plats = menuItems.filter((p) => p.category === "Plats");
  const desserts = menuItems.filter((p) => p.category === "Desserts");

  return (
    <main className="min-h-screen pb-32 bg-[var(--color-paper)] relative">
      <BackgroundOrnaments />

      <div className="relative z-10">
        <div id="hero">
          <Hero />
        </div>

        <BottomNav />

        <SectionDivider />
        <div id="entrees" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection title="Pour Commencer" items={entrees} />
        </div>

        <SectionDivider />
        <div id="plats" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection title="Les Plats" items={plats} enableFilters={true} />
        </div>

        <SectionDivider />
        <div id="desserts" className="scroll-mt-12 md:scroll-mt-24">
          <MenuSection title="Douceurs Sucrées" items={desserts} />
        </div>

        <footer className="text-center pt-24 pb-8 px-4">
          <div className="w-12 h-[1px] bg-stone-300 mx-auto mb-6"></div>
          <p className="text-stone-400 text-xs tracking-[0.2em] uppercase mb-2">
            © 2026 Le Restaurant
          </p>
        </footer>
      </div>
    </main>
  );
}
