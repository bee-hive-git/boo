"use client";
import Image from "next/image";
import { Montserrat } from "next/font/google";

const montserrat900 = Montserrat({ subsets: ["latin"], weight: "900" });
const montserrat700 = Montserrat({ subsets: ["latin"], weight: "700" });
const montserrat600 = Montserrat({ subsets: ["latin"], weight: "600" });

export default function SectionFinal() {
  return (
    <section id="quem-somos" className="relative -mt-[100px] z-10 bg-gradient-to-b from-[#2b4fa6] to-[#182a6b] text-white scroll-mt-24 ">
      {/* onda divisória no topo da seção final (mobile diferenciado) */}
      <div className="pointer-events-none absolute -top-[100px] md:-top-[140px] left-0 w-full h-[160px] md:h-[240px]">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,160 C360,0 1080,0 1440,160 L1440,320 L0,320 Z" fill="#2b4fa6" />
        </svg>
      </div>
      <div className="mx-auto max-w-1xl">
        <div className="relative h-80 md:h-0">
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-6 pt-12 md:pt-24 pb-[220px] md:pb-[420px] lg:pb-[880px]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className={`${montserrat900.className} uppercase font-black tracking-tight leading-tight text-4xl sm:text-3xl md:text-7xl md:leading-[112px]`}>
            <span className="block">
              QUEM
              <Image src="/models/section_final_title_one.png" alt="icone título 1" width={190} height={44} className="inline-block align-middle mx-3 md:mx-4" />
              <span className="text-[#ffdf5a]">SOMOS NO</span>
            </span>
            <span className="block">
              MODO HISTÓRIA
              <Image src="/models/section_final_title_two.png" alt="icone título 2" width={190} height={44} className="inline-block align-middle mx-3 md:mx-4" />
            </span>
          </h2>
          <p className={`${montserrat600.className} mt-5 text-base md:text-[28px] leading-[130%] text-slate-200`}>
            Enquanto o mundo se afoga em dados, nós organizamos,<br className="hidden md:block" />
            conectamos e damos vida a cada byte com coragem criativa,<br className="hidden md:block" />
            lógica afiada e um toque de diversão geek.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-7 gap-0 items-center relative">
          <div className="md:col-span-2 rounded-l-2xl bg-white p-6.5 text-[#0a0f2b] ring-[2px] ring-black shadow-xl md:max-h-[556px] origin-center">
            <h3 className={`${montserrat900.className} uppercase font-black text-[20px] leading-[130%]`}>ORGANIZAMOS OS DADOS.</h3>
            <p className={`${montserrat700.className} mt-2 text-[20px] leading-[150%]`}>VOCÊ COLHE AS DECISÕES CERTAS.</p>
            <div className="-mx-4 -mb-6 mt-10">
              <Image src="/models/PERSONAGENS/boo_skatista.png" alt="boo skatista" width={800} height={800} className="w-full h-auto object-contain" />
            </div>
          </div>

          <div className="md:col-span-3 rounded-2xl bg-[#dfa95a] p-10 text-[#0a0f2b] ring-[3px] ring-black shadow-xl relative overflow-visible md:min-h-[520px] lg:min-h-[560px]">
            <div className="space-y-4">
              <p className={`${montserrat700.className} text-[21px] leading-[150%]`}>A boo nasceu para fazer sentido onde todo mundo só vê bagunça. Somos um time de curiosos incansáveis que mergulham no oceano infinito de dados para transformar desordem em inteligência real.</p>
              <p className={`${montserrat700.className} text-[21px] leading-[150%]`}>Aqui, criatividade e método andam lado a lado. A gente enxerga o que passa despercebido, simplifica o que parece complexo e cria soluções que aproximam tecnologia de pessoas.</p>
              <p className={`${montserrat700.className} text-[21px] leading-[150%]`}>Somos movidos por coragem, empatia e aquela vontade teimosa de fazer diferente.</p>
              <p className={`${montserrat700.className} text-[21px] leading-[150%]`}>Na Boo, dados ganham voz, histórias ganham clareza e decisões ganham poder.</p>
            </div>

            <div id="contato" className="absolute left-1/2 top-full -translate-x-1/2 z-30 flex flex-col items-center">
              <div className="relative flex flex-col items-center">
                <Image src="/models/HAND.png" alt="Mão" width={160} height={160} className="relative z-30 mt-6 md:mt-0 w-[180px] md:w-[180px] lg:w-[200px] h-auto" />
                <div className="-mt-10 md:-mt-60 w-[min(408px,92vw)] md:w-[508px] lg:w-[508px] h-[320px] md:h-[359px] lg:h-[359px] rounded-[54px] bg-[#ffdf5a] text-[#0a0f2b] ring-[5px] ring-black shadow-xl p-6 md:p-10 z-20 flex flex-col items-center justify-end gap-6">
                  <div className="flex justify-center">
                    <a href="mailto:contato@boolabs.com.br" className={`${montserrat900.className} inline-flex items-center justify-center bg-white text-[#0a0f2b] ring-[2px] ring-black rounded-full px-6 py-3 text-sm md:text-base uppercase tracking-wide shadow-[0_8px_0_0_#000] -rotate-2`}>
                      NOS MANDE UM EMAIL
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 rounded-r-2xl bg-black p-6.5 text-white ring-[2px] ring-black shadow-xl md:max-h-[556px] origin-center">
            <h3 className={`${montserrat900.className} uppercase font-black text-[17.4px] leading-[130%]`}>SE TEM DADO PERDIDO,</h3>
            <p className={`${montserrat900.className} uppercase font-black text-[17.4px] leading-[130%]`}>A boo ENCONTRA O CAMINHO.</p>
            <div className="-mx-6 -mb-6 mt-2">
              <Image src="/models/PERSONAGENS/boo_minerador.png" alt="boo minerador" width={880} height={80} className="w-full h-auto object-contain" />
            </div>
          </div>
        </div>

        

        
  
      </div>
    </section>
  );
}
