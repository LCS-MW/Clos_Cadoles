"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useRef, Suspense } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function LanguageSwitcherInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang = searchParams.get("lang") || "fr";

  const switchLang = (lang: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", lang);
    router.push(`${pathname}?${params.toString()}`);
  };

  useGSAP(
    () => {
      gsap.from(".lang-item", {
        y: -20,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      });
    },
    { scope: containerRef },
  );

  const langs = [
    { code: "fr", label: "FR" },
    { code: "en", label: "EN" },
  ];

  return (
    <div
      ref={containerRef}
      className="absolute top-8 right-6 z-50 flex items-center gap-4"
    >
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => switchLang(l.code)}
          className={`relative lang-item cursor-pointer text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 pb-1 
            ${currentLang === l.code ? "text-ink" : "text-stone-400 hover:text-stone-600"}
          `}
        >
          {l.label}
          <span
            className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#C05D22] transition-opacity duration-300 ${currentLang === l.code ? "opacity-100" : "opacity-0"}`}
          ></span>
        </button>
      ))}
    </div>
  );
}

export default function LanguageSwitcher() {
  return (
    <Suspense
      fallback={
        <div className="absolute top-8 right-6 h-6 w-12 bg-transparent" />
      }
    >
      <LanguageSwitcherInner />
    </Suspense>
  );
}
