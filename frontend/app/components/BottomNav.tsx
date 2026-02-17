"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const links = [
  { id: "entrees", label: "Entrées", href: "#entrees" },
  { id: "plats", label: "Plats", href: "#plats" },
  { id: "desserts", label: "Desserts", href: "#desserts" },
];

export default function BottomNav() {
  const navRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState("entrees");

  const isManualScrolling = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  // Valeurs par défaut pour éviter le flash au chargement
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const itemsRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});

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
            setActiveTab((prev) => (prev !== section.id ? section.id : prev));
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Petit délai pour laisser le temps au DOM de se stabiliser au chargement
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Recalcul de la position de la barre à chaque changement d'onglet ou resize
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

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab]);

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
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        className="pointer-events-auto relative bg-[#FDFBF7]/85 backdrop-blur-xl border border-stone-200/50 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] rounded-full px-1 flex items-center overflow-hidden"
      >
        {/* BARRE DORÉE AMÉLIORÉE :
          - h-[3px] : Un peu plus épaisse pour être visible
          - bottom-[2px] : Décollée du bord bas pour l'élégance
          - rounded-full : Bords arrondis
          - bg-gold : Couleur pure (pas de transparence /80) pour plus de contraste
        */}
        <div
          className="absolute bottom-0 h-[3px] bg-gold rounded-t-sm transition-all duration-500 cubic-bezier(0.23, 1, 0.32, 1)"
          style={{
            left: indicatorStyle.left,
            width: indicatorStyle.width,
            opacity: indicatorStyle.opacity,
            // On peut ajouter un petit padding latéral si on veut que la barre soit moins large que le texte
            // transform: "scaleX(0.6)",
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
            className={`
              relative z-10 px-5 py-4 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500 cursor-pointer
              ${
                activeTab === link.id
                  ? "text-ink"
                  : "text-stone-400 hover:text-stone-600"
              }
            `}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
