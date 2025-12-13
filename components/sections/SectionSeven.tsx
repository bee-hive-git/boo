// components/sections/SectionSeven.tsx
"use client";
import { useEffect, useRef } from "react";
import { setupSectionSevenScrollFade } from "../animationTitles";

export default function SectionSeven() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const { cleanup } = setupSectionSevenScrollFade(el, {
      start: "top center",
      end: "bottom center",
      scrub: 0.2,
      markers: false,
      pin: true,
      fromOpacity: 0,
      midOpacity: 1,
      toOpacity: 1,
      inDuration: 0.6,
      outDuration: 0.6,
    });
    return () => { if (cleanup) cleanup(); };
  }, []);
  return (
    <section id="produto-7" ref={sectionRef} style={{ opacity: 0 }} className="cam-section relative min-h-[120vh] md:min-h-[140vh] lg:min-h-[160vh] text-white overflow-visible z-10 scroll-mt-24">
      {/* mesma base das outras: items-center */}
      <div className="mx-auto flex min-h-[120vh] md:min-h-[140vh] lg:min-h-[560vh] max-w-7xl items-center justify-center px-6 md:px-10 lg:px-16 gap-[200px] md:gap-[240px] lg:gap-[280px]">
        {/* coluna vazia / animação à esquerda */}
        <div className="hidden flex-1 md:block" />

        {/* conteúdo à direita, um pouco mais pra baixo */}
        <div className="flex-1 max-w-2xl mt-20 md:mt-28 lg:mt-32">
          <h2 className="mb-2 text-6xl md:text-7xl font-semibold tracking-tight [text-shadow:0_6px_18px_rgba(0,0,0,0.35)]">
            boofeed
          </h2>

          <p className="mb-4 text-xs md:text-sm text-slate-300 [text-shadow:0_4px_12px_rgba(0,0,0,0.3)]">
            (Treinamento de IA)
          </p>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100 [text-shadow:0_4px_12px_rgba(0,0,0,0.25)]">
            a boofeed é uma solução de coleta, curadoria e estruturação de dados
            para o treinamento de modelos de IA, machine learning e LLMs. Ele
            coleta dados multimodais (texto, imagem, áudio e vídeo), garante
            diversidade, precisão e conformidade, e entrega datasets prontos para uso.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300 [text-shadow:0_4px_12px_rgba(0,0,0,0.25)]">
            boofeed da boo: coleta e curadoria de dados para treinamento de IA e
            LLMs. Datasets de qualidade para machine learning e inteligência artificial.
          </p>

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
