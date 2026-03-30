// frontend/app/components/Hero.tsx
"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { dict, Locale } from "../lib/dictionaries";

export default function Hero({ lang }: { lang: Locale }) {
  const containerRef = useRef(null);
  const t = dict[lang] || dict.fr;

  useGSAP(
    () => {
      const tl = gsap.timeline();

      tl.from(".hero-text", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      }).from(
        ".hero-line",
        {
          scaleX: 0,
          duration: 1,
          ease: "power2.inOut",
        },
        "-=0.8",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="h-[80vh] flex flex-col items-center justify-center text-center px-4"
    >
      <span className="hero-text text-gold uppercase tracking-[0.3em] text-xs md:text-sm font-bold mb-6">
        {t.heroSub}
      </span>

      <h1 className="hero-text text-6xl md:text-8xl font-serif text-ink mb-6">
        {t.heroTitle}
      </h1>

      <div className="hero-line w-24 h-[1px] bg-ink/30 mb-8"></div>

      <p className="hero-text text-subtle font-light text-lg md:text-xl max-w-lg italic">
        {t.heroQuote}
      </p>
    </section>
  );
}
