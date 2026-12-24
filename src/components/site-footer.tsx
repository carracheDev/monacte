"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, FileCheck2, ShieldAlert } from "lucide-react";

const navigation = [
  {
    title: "Explorer",
    links: [
      ["Accueil", "/"],
      ["Démarches", "/demarches"],
      ["Suivi de demande", "/suivi"],
    ],
  },
  {
    title: "Découvrir",
    links: [
      ["Visite recruteur", "/recruteur"],
      ["Espace agent", "/agent"],
      ["Aide & questions", "/aide"],
    ],
  },
] as const;

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/agent")) return null;

  return (
    <footer className="mt-auto bg-slate-950 text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-6 pt-12 md:px-20 md:pt-16">
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-[minmax(0,1.4fr)_minmax(280px,1fr)] md:gap-16 md:pb-12">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-white" aria-label="MonActe, accueil">
              <span className="grid size-11 place-items-center rounded-2xl bg-violet-500 text-white shadow-lg shadow-violet-950/40">
                <FileCheck2 size={22} strokeWidth={2.2} />
              </span>
              <span className="text-2xl font-bold tracking-tight">MonActe<span className="text-violet-300">.</span></span>
            </Link>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 md:text-base">
              Un parcours de démarche repensé, de la première étape au suivi — présenté dans une expérience interactive.
            </p>
            <Link
              href="/recruteur"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-bold text-white transition hover:border-violet-300/60 hover:bg-white/10 focus-visible:outline-white"
            >
              Visiter le projet <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-10">
            {navigation.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="text-xs font-bold tracking-[0.16em] text-slate-400 uppercase">{group.title}</h2>
                <ul className="mt-4 grid gap-3">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-slate-200 transition hover:text-white focus-visible:outline-white">
                        {label}<ArrowUpRight size={13} className="text-slate-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-xs leading-5 text-slate-400">
            <ShieldAlert size={16} className="mt-0.5 shrink-0 text-amber-300" />
            Démonstration fictive, sans affiliation publique. Aucun document officiel n’est délivré.
          </p>
          <p className="text-xs font-medium text-slate-500">MonActe · Projet portfolio</p>
        </div>
      </div>
    </footer>
  );
}
