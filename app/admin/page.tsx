"use client";
import { useMemo, useState } from "react";

type BlogPost = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  accent: string;
  imageUrl: string;
};

const STORAGE_KEY = "boo:blogPosts";

export default function AdminPage() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [tags, setTags] = useState<string[]>(["Novidades", "Notícias"]);
  const [accent, setAccent] = useState("#08b6e6");
  const [imageUrl, setImageUrl] = useState("/models/blog/data-01.webp");
  const [list, setList] = useState<BlogPost[]>(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw) as BlogPost[];
      if (Array.isArray(parsed)) return parsed;
    } catch {}
    return [];
  });

  const handlePublish = () => {
    const id = `${Date.now()}`;
    const post: BlogPost = { id, title, summary, tags, accent, imageUrl };
    const next = [post, ...list];
    setList(next);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setTitle("");
    setSummary("");
  };

  const handleRemove = (id: string) => {
    const next = list.filter((p) => p.id !== id);
    setList(next);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const preview: BlogPost = useMemo(() => ({ id: "preview", title, summary, tags, accent, imageUrl }), [title, summary, tags, accent, imageUrl]);

  return (
    <main className="bg-white min-h-screen text-[#0a0f2b]">
      <section className="mx-auto max-w-7xl px-6 pt-28 pb-16">
        <h1 className="text-3xl md:text-4xl font-black uppercase mb-6">Admin – Blog</h1>
        <p className="text-sm text-slate-600 mb-6">Cadastre posts. Eles ficam salvos no navegador e aparecem na página do blog.</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-xl ring-1 ring-slate-200 p-4">
            <label className="block text-sm font-semibold mb-1">Título</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-md ring-1 ring-slate-300 px-3 py-2 mb-3" placeholder="Ex: Dado do dia" />

            <label className="block text-sm font-semibold mb-1">Resumo</label>
            <textarea value={summary} onChange={(e) => setSummary(e.target.value)} className="w-full rounded-md ring-1 ring-slate-300 px-3 py-2 mb-3" rows={3} placeholder="Descrição breve" />

            <label className="block text-sm font-semibold mb-1">Tags (separe por vírgula)</label>
            <input
              value={tags.join(", ")}
              onChange={(e) => setTags(e.target.value.split(",").map((t) => t.trim()).filter(Boolean))}
              className="w-full rounded-md ring-1 ring-slate-300 px-3 py-2 mb-3"
            />

            <label className="block text-sm font-semibold mb-1">Cor de destaque</label>
            <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-20 h-10 mb-3" />

            <label className="block text-sm font-semibold mb-1">URL da imagem</label>
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full rounded-md ring-1 ring-slate-300 px-3 py-2 mb-4" placeholder="/models/blog/arquivo.webp" />

            <button type="button" onClick={handlePublish} className="rounded-md bg-[#0a0f2b] text-white px-4 py-2 font-semibold">Publicar</button>
          </div>

          <div className="rounded-xl ring-1 ring-slate-200 p-4">
            <h2 className="text-lg font-bold mb-3">Prévia</h2>
            <div className="rounded-[26px] ring-1 ring-slate-200 overflow-hidden">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  {preview.tags.map((t) => (
                    <span key={t} className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-700">{t}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-black uppercase mb-2" style={{ color: preview.accent }}>{preview.title || "Sem título"}</h3>
                <p className="text-sm text-slate-600 mb-4">{preview.summary || "Escreva um resumo."}</p>
              </div>
              <div className="h-40 bg-slate-100" />
              <div className="p-4"><span className="inline-block rounded bg-slate-900 text-white text-sm px-3 py-2">Ler mais</span></div>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-bold mb-3">Publicados (navegador)</h2>
          <ul className="grid md:grid-cols-3 gap-4">
            {list.map((p) => (
              <li key={p.id} className="rounded-xl ring-1 ring-slate-200 p-4">
                <div className="flex items-center justify-between mb-2">
                  <strong style={{ color: p.accent }} className="uppercase">{p.title}</strong>
                  <button type="button" className="text-red-600" onClick={() => handleRemove(p.id)}>Remover</button>
                </div>
                <p className="text-sm text-slate-600">{p.summary}</p>
                <div className="mt-2 text-xs text-slate-500">{p.tags.join(", ")}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
