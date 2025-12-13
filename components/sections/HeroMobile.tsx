"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Quicksand } from "next/font/google";

gsap.registerPlugin(ScrollTrigger);
const quicksand = Quicksand({ subsets: ["latin"], weight: "700" });

export default function HeroMobile() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const title = titleRef.current;
    if (!track || !title) return;
    const vw = typeof window !== "undefined" ? window.innerWidth : 390;
    const titleW = title.offsetWidth;
    const scale = titleW > 0 ? vw / titleW : 1;
    gsap.set(track, { scale, transformOrigin: "left center" });
    gsap.fromTo(track, { x: -vw }, { x: 0, duration: 2.4, ease: "power3.inOut" });
    gsap.to(".m-char-chewie", { y: 10, repeat: -1, yoyo: true, duration: 3.2, ease: "sine.inOut", delay: 0.1 });
    gsap.to(".m-char-spider", { y: 8, repeat: -1, yoyo: true, duration: 2.8, ease: "sine.inOut", delay: 0.35 });
    gsap.to(".m-char-harry", { y: 12, repeat: -1, yoyo: true, duration: 3.5, ease: "sine.inOut", delay: 0.25 });
    gsap.to(".m-char-gaga", { y: 9, repeat: -1, yoyo: true, duration: 3.0, ease: "sine.inOut", delay: 0.5 });
  }, []);

  return (
    <div className="relative w-screen">
      <div ref={trackRef} className="relative will-change-transform">
        <h1 ref={titleRef} className={`${quicksand.className} select-none m-0 text-[62vw] leading-none font-bold text-white opacity-90 whitespace-nowrap tracking-[0]`} style={{ textShadow: "0 6px 24px rgba(0,0,0,0.35)" }}>booooooo</h1>
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-char m-char-spider absolute left-[12%] top-[2%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/spider_man.png" alt="Homem-Aranha" width={180} height={180} sizes="(max-width: 768px) 160px, 180px" priority />
          </div>
          <div className="hero-char m-char-gaga absolute left-[68%] top-[2%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/lady_gaga.png" alt="Lady Gaga" width={180} height={180} sizes="(max-width: 768px) 160px, 180px" priority />
          </div>
          <div className="hero-char m-char-chewie absolute left-[10%] top-[140%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/chewbacca.png" alt="Chewbacca" width={190} height={190} sizes="(max-width: 768px) 170px, 190px" priority />
          </div>
          <div className="hero-char m-char-harry absolute left-[62%] top-[98%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/hary_potter.png" alt="Harry Potter" width={190} height={190} sizes="(max-width: 768px) 170px, 190px" priority />
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 top-110 -translate-x-1/2 text-center text-sm text-slate-300">Scrollar para baixo</div>
    </div>
  );
}
