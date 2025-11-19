// components/sections/SectionSeven.tsx
"use client";

export default function SectionSeven() {
  return (
    <section className="relative min-h-screen bg-[#020617] text-white overflow-hidden">
      {/* mesma base das outras: items-center */}
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-6 md:px-10 lg:px-16">
        {/* coluna vazia / animação à esquerda */}
        <div className="hidden flex-1 md:block" />

        {/* conteúdo à direita, um pouco mais pra baixo */}
        <div className="flex-1 max-w-2xl mt-20 md:mt-28 lg:mt-32">
          <h2 className="mb-2 text-6xl md:text-7xl font-semibold tracking-tight">
            boofeed
          </h2>

          <p className="mb-4 text-xs md:text-sm text-slate-300">
            (Treinamento de IA)
          </p>

          <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-100">
            a boofeed é uma solução de coleta, curadoria e estruturação de dados
            para o treinamento de modelos de IA, machine learning e LLMs. Ele
            coleta dados multimodais (texto, imagem, áudio e vídeo), garante
            diversidade, precisão e conformidade, e entrega datasets prontos para uso.
          </p>

          <p className="mb-8 text-sm md:text-base leading-relaxed text-slate-300">
            boofeed da boo: coleta e curadoria de dados para treinamento de IA e
            LLMs. Datasets de qualidade para machine learning e inteligência artificial.
          </p>

          <div className="relative inline-flex">
            <div className="absolute inset-x-0 bottom-[-8px] h-3 rounded-full bg-[#1b2560]" />
            <button
              className="relative rounded-full bg-[#e4e7ff] px-10 py-3 text-sm md:text-base font-semibold text-[#1b2560]
                         shadow-md transition-transform duration-150 hover:-translate-y-[1px]"
            >
              ver insights
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
