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
      start: "top+=40% center",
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

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <section
      id="produto-2"
      ref={sectionRef}
      style={{ opacity: 0 }}
      className="cam-section relative min-h-screen text-white overflow-hidden z-10 scroll-mt-24"
    >
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 md:px-10 lg:px-16 gap-[200px] md:gap-[240px] lg:gap-[280px]">
        {/* COLUNA VAZIA (onde um dia entra a animação, à esquerda) */}
        <div className="hidden flex-1 md:block" />

        {/* CONTEÚDO À DIREITA */}
        <div className="flex-1 max-w-2xl md:text-left">
          <h2 className="mb-2 text-6xl md:text-7xl font-semibold tracking-tight">
            dashboo
          </h2>

          <p className="mb-4 text-xs md:text-sm text-slate-300">
            (Business Intelligence)
          </p>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100">
            A Dashboo centraliza informações de diferentes fontes e cria
            dashboards interativos e relatórios de performance em tempo real.
            Desenvolvido para líderes e analistas, ele fornece visualizações
            intuitivas que simplificam a tomada de decisão e otimizam
            operações. Tudo que importa, em um único painel.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300">
            Dashboo da boo: plataforma de BI e dashboards interativos. Conecte
            dados, visualize resultados e tome decisões com base em insights.
          </p>

          {/* BOTÃO */}
          <div className="group relative inline-flex">
            {/* botão topo (controla peers) */}
            <button
              className="peer relative w-[172.9px] h-[46.9px] rounded-[35px] bg-gradient-to-b from-[#E9ECFF] to-[#E4E7FF] 
                         font-['Quicksand'] font-bold text-[23.45px] leading-[100%] text-[#2B3E7D]
                         flex items-center justify-center select-none
                         transition-transform duration-300 ease-in-out hover:scale-110 active:scale-95 active:duration-150 focus-visible:scale-110"
              aria-label="conhecer"
            >
              conhecer
            </button>

            {/* camada azul inferior (o "offset" escuro/azulado) */}
            <div
              aria-hidden
              className="absolute right-[4.2px] bottom-[-7.7px] w-[172.9px] h-[46.9px] rounded-[35px] bg-[#2B3E7D] -z-20
                         transition-transform duration-300 ease-in-out active:duration-150 peer-hover:scale-110 peer-active:scale-95 peer-focus-visible:scale-110"
            />

            {/* camada de "sombra" sutil para dar profundidade (opcional) */}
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
