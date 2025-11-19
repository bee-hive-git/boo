// components/sections/SectionTwo.tsx
"use client";

export default function SectionTwo() {
  return (
    <section className="relative min-h-screen bg-[#020617] text-white overflow-hidden">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 md:px-10 lg:px-16">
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
          <div className="relative inline-flex">
            <div className="absolute inset-x-0 bottom-[-8px] h-3 rounded-full bg-[#1b2560]" />

            <button
              className="relative rounded-full bg-[#e4e7ff] px-10 py-3 text-sm md:text-base font-semibold text-[#1b2560]
                         shadow-md transition-transform duration-150 hover:-translate-y-[1px]"
            >
              conhecer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
