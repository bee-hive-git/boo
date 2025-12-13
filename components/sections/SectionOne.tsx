// components/sections/SectionTwo.tsx
"use client";
import { useEffect, useRef } from "react";
import { setupSectionTwoScrollFade } from "../animationTitles";

export default function SectionTwo() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const { cleanup } = setupSectionTwoScrollFade(el, {
      start: "top+=20% center",
      end: "bottom bottom",
      scrub: 0.2,
      markers: false,
      pin: true,
      fromOpacity: 0,
      midOpacity: 1,
      toOpacity: 0,
      inDuration: 0.6,
      outDuration: 0.6,

    });
    return () => { if (cleanup) cleanup(); };
  }, []);
  return (
    <section id="produto-1" ref={sectionRef} style={{ opacity: 0 }} className="cam-section relative min-h-screen text-white overflow-hidden z-10 scroll-mt-24">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 md:px-10 lg:px-16">
        <div className="flex-1 max-w-3xl md:mt-[-54vh]">
          <h2 className="mb-2 text-6xl md:text-7xl font-semibold tracking-tight">
            booska
          </h2>

          <p className="mb-4 text-xs md:text-sm text-slate-300">
            (Business Intelligence)
          </p>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100">
           A booska é uma ferramenta de análise competitiva que
           compara produtos, preços, campanhas e posicionamento
           de mercado. Com relatórios e visualizações detalhadas, ele
           ajuda empresas a identificar lacunas, reagir rápido e se
           diferenciar da concorrência.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300">
            booska da boo: ferramenta de análise de concorrência e benchmarking
            automatizado. Compare preços, campanhas e estratégias em tempo real.
          </p>

          {/* BOTÃO */}
          <div className="group relative inline-flex">
            <button
              className="peer relative w-[172.9px] h-[46.9px] rounded-[35px] bg-gradient-to-b from-[#E9ECFF] to-[#E4E7FF]
                         font-['Quicksand'] font-bold text-[23.45px] leading-[100%] text-[#2B3E7D]
                         flex items-center justify-center select-none
                         transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95 active:duration-150 focus-visible:scale-110"
              aria-label="conhecer"
            >
              conhecer
            </button>
            <div
              aria-hidden
              className="absolute right-[4.2px] bottom-[-7.7px] w-[172.9px] h-[46.9px] rounded-[35px] bg-[#2B3E7D] -z-20
                         transition-transform duration-300 ease-in-out active:duration-150 peer-hover:scale-110 peer-active:scale-95 peer-focus-visible:scale-110"
            />
            <div
              aria-hidden
              className="absolute right-[2.8px] bottom-[-4.2px] w-[172.9px] h-[11.2px] rounded-[9999px] bg-[#081033] opacity-20 -z-10
                         transition-transform duration-300 ease-in-out active:duration-150 peer-hover:scale-110 peer-active:scale-95 peer-focus-visible:scale-110"
            />
          </div>
        </div>
        <div className="hidden flex-1 md:block" />
      </div>
    </section>
  );
}
