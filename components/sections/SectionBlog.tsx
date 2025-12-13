"use client";
import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

const montserrat900 = Montserrat({ subsets: ["latin"], weight: "900" });

export default function SectionBlog() {
  return (
    <section id="blog" className="relative z-10 bg-gradient-to-b from-[#0b1c3b] to-[#081033] text-white scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 pt-16 md:pt-24 pb-24 md:pb-140">
        <div className="relative mx-auto max-w-5xl bg-white rounded-[34px] md:rounded-[44px] ring-[6px] ring-[#081033] shadow-xl px-6 md:px-10 py-6 md:py-8 overflow-visible">
          <div className="pointer-events-none absolute inset-[10px] md:inset-[12px] border-[3px] md:border-[4px] border-black border-dotted rounded-[28px] md:rounded-[38px]" />

          <div className="relative z-10 flex items-center gap-6 md:gap-10">
            <div className="flex-1">
              <h2 className={`${montserrat900.className} uppercase font-black tracking-tight leading-tight text-black text-[24px] md:text-[66px] md:leading-[72px]`}>
                <span className="block">CONHEÇA O</span>
                <span className="block">NOSSO BLOG</span>
              </h2>

              <div className="mt-4 md:mt-6">
                <div className="group relative inline-flex">
                  <Link href="/blog" aria-label="acessar blog" className="peer relative w-[172.9px] h-[46.9px] rounded-[35px] bg-gradient-to-b from-[#E9ECFF] to-[#E4E7FF] font-['Quicksand'] font-bold text-[23.45px] leading-[100%] text-[#2B3E7D] flex items-center justify-center select-none transition-transform duration-300 ease-in-out hover:scale-110 focus-visible:scale-110">Acessar Blog</Link>
                  <div aria-hidden className="absolute right-[4.2px] bottom-[-7.7px] w-[172.9px] h-[46.9px] rounded-[35px] bg-[#2B3E7D] -z-20 transition-transform duration-300 ease-in-out peer-hover:scale-110 peer-focus-visible:scale-110" />
                  <div aria-hidden className="absolute right-[2.8px] bottom-[-4.2px] w-[172.9px] h-[11.2px] rounded-[9999px] bg-[#081033] opacity-20 -z-10 transition-transform duration-300 ease-in-out peer-hover:scale-110 peer-focus-visible:scale-110" />
                </div>
              </div>
            </div>

            <div className="relative flex-shrink-0">
              <Image
                src="/models/PERSONAGENS/boo_mago.png"
                alt="Boo Mago"
                width={280}
                height={280}
                className="absolute right-[-32px] top-[-8px] md:right-[-40px] md:top-[-156px] w-[960px] md:w-[1000px] h-auto object-contain"
              />
              <div className="w-[120px] md:w-[400px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
