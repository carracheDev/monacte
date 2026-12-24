"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { DemoResetButton } from "@/components/demo-reset-button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Accueil", "/"],
    ["Démarches", "/demarches"],
    ["Suivi", "/suivi"],
    ["Aide", "/aide"],
  ] as const;

  return (
    <header className="border-b border-slate-100 bg-white/95">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-20">
        <Link href="/" className="text-[26px] font-bold text-violet-700" aria-label="MonActe, accueil">
          MonActe
        </Link>
        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex" aria-label="Navigation principale">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-[15px] font-medium text-slate-600 transition hover:text-violet-700">
              {label}
            </Link>
          ))}
          <Link href="/suivi" className="whitespace-nowrap text-sm font-bold text-violet-800">Espace usager</Link>
          <Link href="/agent" className="whitespace-nowrap text-sm font-bold text-violet-800">Espace agent</Link>
          <Link href="/recruteur" className="whitespace-nowrap text-sm font-bold text-violet-800">Visite recruteur</Link>
          <DemoResetButton />
        </nav>
        <button className="grid size-11 place-items-center rounded-full border border-slate-200 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ouvrir le menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-5 py-4 lg:hidden" aria-label="Navigation mobile">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="block rounded-lg px-3 py-3 font-medium text-slate-700">
              {label}
            </Link>
          ))}
          <Link href="/suivi" className="block rounded-lg px-3 py-3 font-bold text-violet-800">Espace usager</Link>
          <Link href="/agent" className="block rounded-lg px-3 py-3 font-bold text-violet-800">Espace agent</Link>
          <Link href="/recruteur" className="block rounded-lg px-3 py-3 font-bold text-violet-800">Visite recruteur · 2 min</Link>
          <div className="px-3 py-3"><DemoResetButton /></div>
        </nav>
      )}
    </header>
  );
}
