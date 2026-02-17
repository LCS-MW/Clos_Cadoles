"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plat } from "../types/menu";

gsap.registerPlugin(ScrollTrigger);

function WheatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 22v-9" />
      <path d="M12 13c0-4-3-7-6-8" />
      <path d="M12 13c0-4 3-7 6-8" />
      <path d="M8.5 7.5c-1 2-1 4.5 1.5 6" />
      <path d="M15.5 7.5c1 2 1 4.5-1.5 6" />
    </svg>
  );
}

function MenuItem({ item }: { item: Plat }) {
  const [showAllergens, setShowAllergens] = useState(false);

  return (
    <div className="menu-item group flex flex-col items-center text-center w-full">
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-stone-100 mb-6 rounded-[1px]">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.nom}
            fill
            className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized={true}
          />
        ) : null}
      </div>
      <h3 className="text-2xl font-serif text-ink mb-2 group-hover:text-gold transition-colors duration-500">
        {item.nom}
      </h3>
      <div className="w-6 h-[0.5px] bg-gold/40 mx-auto my-3"></div>
      <div
        className="text-subtle text-sm font-light leading-relaxed mb-3 max-w-xs mx-auto"
        dangerouslySetInnerHTML={{ __html: item.description }}
      />
      <span className="text-lg font-medium text-ink mb-4 block font-serif">
        {item.prix}
      </span>
      <div className="relative flex flex-col items-center">
        <button
          onClick={() => setShowAllergens(!showAllergens)}
          className="cursor-pointer group/btn flex items-center gap-2 py-2 px-4 opacity-60 hover:opacity-100 transition-opacity duration-300"
        >
          <WheatIcon className="w-4 h-4 text-stone-400 group-hover/btn:text-gold transition-colors" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 group-hover/btn:text-gold transition-colors flex items-center gap-1 font-semibold">
            Allergènes
            <span className="text-gold text-xs ml-1">
              {showAllergens ? "−" : "+"}
            </span>
          </span>
        </button>
        <div
          className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${showAllergens ? "max-h-20 opacity-100 mt-0" : "max-h-0 opacity-0 mt-0"}`}
        >
          <p className="text-xs text-stone-500 font-serif italic pt-1 pb-2 border-t border-stone-200/50 mt-1 min-w-[200px]">
            <span className="text-gold not-italic text-[10px] uppercase tracking-widest mr-2">
              Contient :
            </span>
            {item.allergenes.join(", ")}
          </p>
        </div>
      </div>
    </div>
  );
}

interface MenuSectionProps {
  title: string;
  items: Plat[];
  enableFilters?: boolean;
}

export default function MenuSection({
  title,
  items,
  enableFilters = false,
}: MenuSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");
  const [isAnimating, setIsAnimating] = useState(false);

  const filteredItems = items.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  const handleFilterChange = (newFilter: string) => {
    if (newFilter === filter || isAnimating) return;
    if (!containerRef.current) return;

    setIsAnimating(true);

    const targets = containerRef.current.querySelectorAll(".menu-item");

    gsap.to(targets, {
      y: 10,
      opacity: 0,
      duration: 0.3,
      stagger: 0.05,
      ease: "power2.in",
      onComplete: () => {
        setFilter(newFilter);
        setIsAnimating(false);
      },
    });
  };

  useGSAP(
    () => {
      // On s'assure qu'il y a des éléments à animer
      if (!containerRef.current) return;

      gsap.killTweensOf(".menu-item");

      gsap.fromTo(
        ".menu-item",
        {
          y: 20,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    },
    { scope: containerRef, dependencies: [filter] },
  );

  const filters = [
    { key: "all", label: "Tout" },
    { key: "viande", label: "Viandes" },
    { key: "poisson", label: "Poissons" },
    { key: "vegetarien", label: "Végétal" },
  ];

  return (
    <section
      ref={containerRef}
      className="py-24 px-6 max-w-5xl mx-auto min-h-[500px]"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-4">
          {title}
        </h2>
        <div className="w-12 h-[1px] bg-gold mx-auto opacity-60 mb-8"></div>

        {enableFilters && (
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => handleFilterChange(f.key)}
                className={`
                  cursor-pointer text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 pb-1 border-b-2
                  ${filter === f.key ? "text-ink border-gold" : "text-stone-400 border-transparent hover:text-stone-600 hover:border-stone-200"}
                `}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
        {filteredItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && !isAnimating && (
        <div className="text-center py-20 text-stone-400 italic font-serif opacity-60">
          Aucune sélection disponible.
        </div>
      )}
    </section>
  );
}
