// components/sections/SectionSix.tsx
"use client";
import { useEffect, useRef } from "react";
import { setupSectionSixScrollFade } from "../animationTitles";

export default function SectionSix() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const { cleanup } = setupSectionSixScrollFade(el, {
      start: "top+=30% top",
      end: "bottom center",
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
    <section id="produto-6" ref={sectionRef} style={{ opacity: 0 }} className="cam-section relative min-h-screen text-white overflow-visible z-10 scroll-mt-24">
     <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 md:px-10 lg:px-16 gap-[200px] md:gap-[240px] lg:gap-[280px]">
        {/* COLUNA VAZIA / ANIMAÇÃO À ESQUERDA */}
        <div className="hidden flex-2 md:block" />

        {/* CONTEÚDO À DIREITA */}
        <div className="flex-1 max-w-2xl mt-20 md:mt-28 lg:mt-100">
          <h2 className="mb-2 text-6xl md:text-7xl font-semibold tracking-tight">
            boomago
          </h2>

          <p className="mb-4 text-xs md:text-sm text-slate-300">
            (Análise de Dados)
          </p>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100">
            A boomago é a ferramenta de análise de dados e inteligência aplicada
            da boo. Ele utiliza técnicas de modelagem estatística, IA preditiva
            e visualização interativa para transformar grandes volumes de dados
            em insights estratégicos, relatórios claros e recomendações
            acionáveis.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300">
            boomago da boo: ferramenta de análise de dados e inteligência
            preditiva. Transforme dados complexos em insights estratégicos.
          </p>

          {/* BOTÃO */}
          <div className="group relative inline-flex">
            <button
              className="peer relative w-[172.9px] h-[46.9px] rounded-[35px] bg-gradient-to-b from-[#E9ECFF] to-[#E4E7FF]
                         font-['Quicksand'] font-bold text-[23.45px] leading-[100%] text-[#2B3E7D]
                         flex items-center justify-center select-none
                         transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95 active:duration-150 focus-visible:scale-110"
              aria-label="ver insights"
            >
              ver insights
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
      </div>
    </section>
  );
}
