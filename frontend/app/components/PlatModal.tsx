// frontend/app/components/PlatModal.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Plat } from "../types/menu";
import { Locale } from "../lib/dictionaries";

interface PlatModalProps {
  plat: Plat;
  lang: Locale;
  onClose: () => void;
}

export default function PlatModal({ plat, onClose }: PlatModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  useGSAP(() => {
    if (!mounted) return;

    gsap.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3 },
    );
    gsap.fromTo(
      modalRef.current,
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power3.out",
        delay: 0.1,
      },
    );
  }, [mounted]);

  const handleClose = () => {
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.3 });
    gsap.to(modalRef.current, {
      y: 30,
      opacity: 0,
      scale: 0.95,
      duration: 0.3,
      onComplete: onClose,
    });
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      handleClose();
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-900/80 backdrop-blur-md p-4 md:p-8 cursor-pointer"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-[900px] max-h-[90vh] md:max-h-[80vh] bg-[#FDFBF7] overflow-y-auto overflow-x-hidden flex flex-col md:flex-row shadow-2xl cursor-default rounded-[2px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* --- COLONNE IMAGES --- */}
        <div className="w-full md:w-1/2 p-3 md:p-6 bg-stone-100/30 flex flex-col gap-2 md:gap-4 shrink-0">
          {plat.image && (
            <div className="relative w-full aspect-[2/1] md:aspect-[4/3] bg-stone-200 overflow-hidden rounded-[1px]">
              <Image
                src={plat.image}
                alt={plat.nom}
                fill
                className="object-cover"
                unoptimized={true}
              />
            </div>
          )}

          {(plat.image2 || plat.image3) && (
            <div className="flex gap-2 md:gap-4 h-20 md:h-32">
              {plat.image2 && (
                <div
                  className={`relative ${plat.image3 ? "w-[60%]" : "w-full"} h-full bg-stone-200 overflow-hidden rounded-[1px]`}
                >
                  <Image
                    src={plat.image2}
                    alt={`${plat.nom} - Détail`}
                    fill
                    className="object-cover"
                    unoptimized={true}
                  />
                </div>
              )}

              {plat.image3 && (
                <div
                  className={`relative ${plat.image2 ? "w-[40%]" : "w-full"} h-full bg-stone-200 overflow-hidden rounded-[1px]`}
                >
                  <Image
                    src={plat.image3}
                    alt={`${plat.nom} - Ambiance`}
                    fill
                    className="object-cover"
                    unoptimized={true}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* --- COLONNE TEXTES --- */}
        <div className="w-full md:w-1/2 p-5 md:p-10 flex flex-col">
          <div className="flex justify-between items-start gap-4 mb-3 md:mb-4">
            <h2 className="text-2xl md:text-4xl font-serif text-ink leading-tight">
              {plat.nom}
            </h2>
          </div>

          <div
            className="text-stone-500 text-xs md:text-sm font-serif italic mb-5 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: plat.description }}
          />

          <div className="w-8 h-[1px] bg-gold mb-5 opacity-80 shrink-0"></div>

          {plat.descriptionDetaillee && (
            <div
              className="text-ink/80 font-light text-sm md:text-base leading-loose mb-6 flex-grow"
              dangerouslySetInnerHTML={{ __html: plat.descriptionDetaillee }}
            />
          )}

          <button
            onClick={handleClose}
            className="w-full mt-auto py-3 md:py-4 bg-ink text-white text-xs font-bold uppercase tracking-[0.2em] cursor-pointer transition-all duration-300 hover:bg-gold rounded-none shrink-0"
          >
            Fermer
          </button>
          {/* Le bouton primaire utilise la client pour signaler l'action prioritaire et guider l'utilisateur dans son parcours. Son rôle est de créer un point important immédiat afin de faciliter la compréhension de la tâche principale. */}
        </div>
      </div>
    </div>,
    document.body,
  );
}
