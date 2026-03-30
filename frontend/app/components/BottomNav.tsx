"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { dict, Locale } from "../lib/dictionaries";

interface BottomNavProps {
  lang: Locale;
}

export default function BottomNav({ lang }: BottomNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState("entrees");
  const t = dict[lang] || dict.fr;

  const links = useMemo(
    () => [
      { id: "entrees", label: t.navEntrees || "Entrées", href: "#entrees" },
      { id: "plats", label: t.navPlats || "Plats", href: "#plats" },
      { id: "desserts", label: t.navDesserts || "Desserts", href: "#desserts" },
    ],
    [t],
  );

  const isManualScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const itemsRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});

  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Animation d'entrée GSAP
  useGSAP(
    () => {
      gsap.from(navRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        delay: 0.2,
        ease: "power4.out",
      });
    },
    { scope: navRef },
  );

  // Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      if (isManualScrolling.current) return;
      const sections = links.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + window.innerHeight * 0.4;

      for (const section of sections) {
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [links]);

  // CRITIQUE : Mise à jour de l'indicateur au changement d'onglet OU de langue
  useEffect(() => {
    const updateIndicator = () => {
      const currentTab = itemsRef.current[activeTab];
      if (currentTab) {
        setIndicatorStyle({
          left: currentTab.offsetLeft,
          width: currentTab.offsetWidth,
          opacity: 1,
        });
      }
    };

    // On attend un petit peu que le DOM soit traduit pour calculer la nouvelle largeur
    const timer = setTimeout(updateIndicator, 50);
    window.addEventListener("resize", updateIndicator);
    return () => {
      window.removeEventListener("resize", updateIndicator);
      clearTimeout(timer);
    };
  }, [activeTab, lang]); // On ajoute lang ici !

  const handleNavClick = (e: React.MouseEvent, id: string, href: string) => {
    e.preventDefault();
    isManualScrolling.current = true;
    setActiveTab(id);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      isManualScrolling.current = false;
    }, 1000);
  };

  return (
    // On s'assure que rien ne bloque le 'fixed'
    <div className="fixed bottom-8 left-0 right-0 z-[999] flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        className="pointer-events-auto relative bg-[#FDFBF7]/85 backdrop-blur-xl border border-stone-200/50 shadow-2xl rounded-full px-1 flex items-center overflow-hidden"
      >
        <div
          className="absolute bottom-0 h-[3px] bg-gold rounded-t-sm transition-all duration-500 cubic-bezier(0.23, 1, 0.32, 1)"
          style={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
            opacity: indicatorStyle.opacity,
          }}
        />

        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            ref={(el) => {
              itemsRef.current[link.id] = el;
            }}
            onClick={(e) => handleNavClick(e, link.id, link.href)}
            className={`relative z-10 px-5 py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${
              activeTab === link.id ? "text-ink" : "text-stone-400"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
