"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const productItems = [
  { href: "#produto-1", label: "Booska" },
  { href: "#produto-2", label: "Dashboo" },
  { href: "#produto-3", label: "Boobot" },
  { href: "#produto-4", label: "Boodiná" },
  { href: "#produto-5", label: "Spyboo" },
  { href: "#produto-6", label: "Boomago" },
  { href: "#produto-7", label: "Boofeed" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const handleToggleMenu = () => setIsMenuOpen((prev) => !prev);
  const handleToggleProducts = () => setIsProductsOpen((prev) => !prev);
  const handleCloseAll = () => { setIsMenuOpen(false); setIsProductsOpen(false); };

  return (
    <nav role="navigation" aria-label="Menu principal" className="fixed top-0 left-0 right-0 z-50 px-3 pt-3">
      <div className="mx-auto max-w-7xl bg-white text-[#0a0f2b] rounded-[18px] shadow-xl ring-1 ring-slate-200">
        <div className="flex items-center justify-between h-14 px-3 md:px-6">
          <Link href="#home" className="flex items-center gap-2" aria-label="Ir para início" onClick={handleCloseAll}>
            <Image src="/models/boo.png" alt="boo" width={32} height={32} priority />
            <Image src="/models/logo%201.png" alt="logo" width={68} height={28} priority />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="#home" className="px-2 py-1 text-sm font-semibold text-[#0a0f2b]">Home</Link>
            <div className="relative">
              <button
                type="button"
                className="px-2 py-1 text-sm font-semibold text-[#0a0f2b]"
                aria-label="Abrir Produtos"
                aria-expanded={isProductsOpen}
                aria-controls="menu-produtos"
                onClick={handleToggleProducts}
              >
                Produtos
              </button>
              {isProductsOpen && (
                <div id="menu-produtos" className="absolute top-full left-0 mt-2 w-52 rounded-md bg-[#0a0f2b] text-white ring-2 ring-[#ffdf5a] shadow-lg p-2">
                  {productItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block rounded px-3 py-2 text-sm hover:bg-white hover:text-[#0a0f2b]"
                      onClick={handleCloseAll}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="#quem-somos" className="px-2 py-1 text-sm font-semibold text-[#0a0f2b]">Quem somos</Link>
            <Link href="#contato" className="px-2 py-1 text-sm font-semibold text-[#0a0f2b]">Contato</Link>
            <Link href="/blog" className="px-2 py-1 text-sm font-semibold text-[#0a0f2b]">Blog</Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-md px-3 py-2 text-[#0a0f2b] ring-1 ring-slate-300"
            aria-label="Abrir menu"
            aria-expanded={isMenuOpen}
            onClick={handleToggleMenu}
          >
            ☰
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 px-3 py-2">
            <Link href="#home" className="block px-2 py-2 text-sm" onClick={handleCloseAll}>Home</Link>
            <button
              type="button"
              className="block w-full text-left px-2 py-2 text-sm"
              aria-label="Abrir Produtos"
              aria-expanded={isProductsOpen}
              onClick={handleToggleProducts}
            >
              Produtos
            </button>
            {isProductsOpen && (
              <div className="pl-3">
                {productItems.map((item) => (
                  <Link key={item.href} href={item.href} className="block px-2 py-2 text-sm" onClick={handleCloseAll}>
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
            <Link href="#quem-somos" className="block px-2 py-2 text-sm" onClick={handleCloseAll}>Quem somos</Link>
            <Link href="#contato" className="block px-2 py-2 text-sm" onClick={handleCloseAll}>Contato</Link>
            <Link href="/blog" className="block px-2 py-2 text-sm" onClick={handleCloseAll}>Blog</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
