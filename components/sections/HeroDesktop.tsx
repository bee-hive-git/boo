"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Quicksand } from "next/font/google";

gsap.registerPlugin(ScrollTrigger);
const quicksand = Quicksand({ subsets: ["latin"], weight: "700" });

export default function HeroDesktop() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const title = titleRef.current;
    if (!track || !title) return;
    const vw = typeof window !== "undefined" ? window.innerWidth : 1920;
    const titleW = title.offsetWidth;
    const scale = titleW > 0 ? vw / titleW : 1;
    gsap.set(track, { scale, transformOrigin: "left center" });
    gsap.fromTo(track, { x: -vw }, { x: 0, duration: 2.4, ease: "power3.inOut" });
    gsap.to(".char-chewie", { y: 26, repeat: -1, yoyo: true, duration: 2.1, ease: "sine.inOut", delay: 0.1 });
    gsap.to(".char-spider", { y: 18, repeat: -1, yoyo: true, duration: 1.7, ease: "sine.inOut", delay: 0.35 });
    gsap.to(".char-harry", { y: 30, repeat: -1, yoyo: true, duration: 2.4, ease: "sine.inOut", delay: 0.25 });
    gsap.to(".char-gaga", { y: 22, repeat: -1, yoyo: true, duration: 2.0, ease: "sine.inOut", delay: 0.5 });
  }, []);

  return (
    <div className="relative w-screen">
      <div ref={trackRef} className="relative will-change-transform">
        <h1 ref={titleRef} className={`${quicksand.className} select-none m-0 text-[32vw] leading-none font-bold text-white opacity-90 whitespace-nowrap tracking-[0]`} style={{ textShadow: "0 6px 24px rgba(0,0,0,0.35)" }}>booooooo</h1>
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-char char-chewie absolute left-[8%] top-[58%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/chewbacca.png" alt="Chewbacca" width={320} height={320} priority />
          </div>
          <div className="hero-char char-spider absolute left-[33%] top-[38%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/spider_man.png" alt="Homem-Aranha" width={300} height={300} priority />
          </div>
          <div className="hero-char char-harry absolute left-[56%] top-[68%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/hary_potter.png" alt="Harry Potter" width={320} height={320} priority />
          </div>
          <div className="hero-char char-gaga absolute left-[80%] top-[38%] -translate-y-1/2" style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))" }}>
            <Image src="/models/PERSONAGENS/lady_gaga.png" alt="Lady Gaga" width={300} height={300} priority />
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 bottom-6 -translate-x-1/2 text-center text-sm text-slate-300">Scrollar para baixo</div>
    </div>
  );
}

