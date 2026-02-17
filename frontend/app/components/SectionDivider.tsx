"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SectionDivider() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 90%",
        },
      });

      tl.fromTo(
        ".divider-icon",
        { scale: 0, opacity: 0, rotate: -45 },
        {
          scale: 1,
          opacity: 1,
          rotate: 45,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
      ).fromTo(
        ".divider-line",
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.6",
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center gap-3 md:gap-4 py-8 md:py-16 px-10 md:px-0 opacity-80 max-w-2xl mx-auto overflow-hidden"
    >
      <div className="divider-line w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-gold"></div>

      <div className="divider-icon relative shrink-0 text-gold">
        <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 16 16" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="15"
            height="15"
            stroke="currentColor"
            strokeWidth="1"
          />

          <rect
            x="5.5"
            y="5.5"
            width="5"
            height="5"
            fill="currentColor"
            className="opacity-40"
          />
        </svg>
      </div>

      <div className="divider-line w-full h-[1px] bg-gradient-to-r from-gold via-gold/40 to-transparent"></div>
    </div>
  );
}
