"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type BlogPost = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  accent: string;
  imageUrl: string;
};

const seedPosts: BlogPost[] = [
  {
    id: "1",
    title: "Dado do dia",
    summary: "Um insight rápido para entender o mundo através dos dados.",
    tags: ["Novidades", "Notícias"],
    accent: "#08b6e6",
    imageUrl: "/models/blog/data-01.webp",
  },
  {
    id: "2",
    title: "Código em foco",
    summary: "Um insight rápido para entender o mundo através dos dados.",
    tags: ["Novidades", "Notícias"],
    accent: "#e8e5e1",
    imageUrl: "/models/blog/code-01.webp",
  },
  {
    id: "3",
    title: "Tendência express",
    summary: "Um insight rápido para entender o mundo através dos dados.",
    tags: ["Novidades", "Notícias"],
    accent: "#e8e5e1",
    imageUrl: "/models/blog/trend-01.webp",
  },
  {
    id: "4",
    title: "Byte de sabedoria",
    summary: "Um insight rápido para entender o mundo através dos dados.",
    tags: ["Novidades", "Notícias"],
    accent: "#e8e5e1",
    imageUrl: "/models/blog/byte-01.webp",
  },
];

const STORAGE_KEY = "boo:blogPosts";

export default function BlogPage() {
  const [posts] = useState<BlogPost[]>(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) return seedPosts;
    try {
      const parsed = JSON.parse(raw) as BlogPost[];
      if (Array.isArray(parsed)) return [...parsed, ...seedPosts];
    } catch {}
    return seedPosts;
  });
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const handleScrollLeft = () => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: -320, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: 320, behavior: "smooth" });
  };

  const rendered = useMemo(() => posts, [posts]);

  return (
    <main className="bg-white text-[#0a0f2b] min-h-screen">
      <section className="mx-auto max-w-7xl px-6 pt-28 pb-16">
        <p className="text-sm text-slate-500 mb-2">Blog</p>
        <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8">
          Aqui você fica por dentro do universo da tecnologia e dos dados.
        </h1>

        <div className="flex items-center justify-end gap-2 mb-4">
          <button
            type="button"
            aria-label="Anterior"
            className="w-9 h-9 rounded-full ring-1 ring-slate-300 flex items-center justify-center"
            onClick={handleScrollLeft}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Próximo"
            className="w-9 h-9 rounded-full ring-1 ring-slate-300 flex items-center justify-center"
            onClick={handleScrollRight}
          >
            ›
          </button>
        </div>

        <div
          ref={scrollerRef}
          className="flex overflow-x-auto gap-6 snap-x snap-mandatory pb-6"
          role="region"
          aria-label="Lista de posts do blog"
        >
          {rendered.map((post) => (
            <article
              key={post.id}
              className="snap-start flex-shrink-0 w-[280px] md:w-[320px] rounded-[26px] ring-1 ring-slate-200 shadow-sm bg-white overflow-hidden"
            >
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  {post.tags.map((t) => (
                    <span key={t} className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl font-black uppercase mb-2" style={{ color: post.accent }}>
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 mb-4">{post.summary}</p>
              </div>
              <div className="relative h-40">
                <Image src={post.imageUrl} alt={post.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <Link href={`/blog/${post.id}`} className="group relative inline-flex">
                  <span className="peer relative w-[120px] h-[40px] rounded-[24px] bg-gradient-to-b from-[#E9ECFF] to-[#E4E7FF] text-[#2B3E7D] font-semibold text-sm flex items-center justify-center select-none transition-transform duration-300 ease-in-out group-hover:scale-105">
                    Ler mais
                  </span>
                  <span aria-hidden className="absolute right-[3px] bottom-[-6px] w-[120px] h-[40px] rounded-[24px] bg-[#2B3E7D] -z-20 group-hover:scale-105 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 text-right">
          <Link href="/admin" className="text-sm text-slate-500 underline">Área Admin</Link>
        </div>
      </section>
    </main>
  );
}
