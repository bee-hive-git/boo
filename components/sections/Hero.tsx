"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buildFadeOutTimeline } from "../animationTitles";
import HeroDesktop from "./HeroDesktop";
import HeroMobile from "./HeroMobile";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    gsap.set(el, { opacity: 0 });
    gsap.to(el, { opacity: 1, duration: 0.6, ease: "power2.out" });
    const { cleanup: fadeCleanup } = buildFadeOutTimeline(el, {
      start: "top top",
      end: "bottom center",
      scrub: 0.3,
      markers: false,
      pin: false,
      toOpacity: 0,
      duration: 0.5,
      ease: "none",
    });
    ScrollTrigger.refresh();
    return () => { if (fadeCleanup) fadeCleanup(); };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-screen overflow-hidden text-white z-20 bg-[#020617] scroll-mt-24">
      <div className="flex min-h-screen w-screen items-center">
        <div className="relative w-screen hidden md:block">
          <HeroDesktop />
        </div>
        <div className="relative w-screen md:hidden">
          <HeroMobile />
        </div>
      </div>
    </section>
  );
}
