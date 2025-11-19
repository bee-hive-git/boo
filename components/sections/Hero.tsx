// components/sections/Hero.tsx
"use client";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#020617] text-white overflow-hidden">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 md:px-10 lg:px-16">
        {/* COLUNA DE TEXTO */}
        <div className="flex-1 max-w-2xl">
          <h1 className="mb-6 text-6xl md:text-7xl font-semibold tracking-tight">
            booska
          </h1>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100">
            A booska é uma ferramenta de análise competitiva que compara
            produtos, preços, campanhas e posicionamento de mercado. Com
            relatórios e visualizações detalhadas, ele ajuda empresas a
            identificar lacunas, reagir rápido e se diferenciar da concorrência.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300">
            booska da boo: ferramenta de análise de concorrência e benchmarking
            automatizado. Compare preços, campanhas e estratégias em tempo real.
          </p>

          {/* BOTÃO COM “BASE” EMBAIXO */}
          <div className="relative inline-flex">
            {/* base / sombra */}
            <div className="absolute inset-x-0 bottom-[-8px] h-3 rounded-full bg-[#1b2560]" />

            {/* botão */}
            <button
              className="relative rounded-full bg-[#e4e7ff] px-10 py-3 text-sm md:text-base font-semibold text-[#1b2560] 
                         shadow-md transition-transform duration-150 hover:-translate-y-[1px]"
            >
              comparar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
