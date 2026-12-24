"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Baby, HeartHandshake, MapPin, Search, UserRound } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const procedures = [
  { title: "Acte de naissance", type: "Naissance", detail: "Copie ou extrait", icon: Baby, color: "bg-violet-600" },
  { title: "Acte de mariage", type: "Mariage", detail: "Copie intégrale", icon: HeartHandshake, color: "bg-rose-500" },
  { title: "Certificat de résidence", type: "Résidence", detail: "Justificatif de domicile", icon: MapPin, color: "bg-teal-600" },
  { title: "Acte de décès", type: "Décès", detail: "Copie intégrale", icon: UserRound, color: "bg-slate-700" },
];

export default function DemarchesPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => procedures.filter((item) => `${item.title} ${item.detail}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-12 pt-4 md:px-20">
        <h1 className="text-[40px] leading-[1.2] font-bold">Quel acte voulez-vous ?</h1>
        <p className="mt-2 text-lg text-slate-600">Recherchez ou choisissez une démarche.</p>
        <label className="mt-8 flex max-w-[560px] items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <Search size={20} className="text-slate-400" />
          <span className="sr-only">Rechercher</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full outline-none" placeholder="Rechercher : naissance, mariage, résidence…" />
        </label>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ title, type, detail, icon: Icon, color }) => (
            <Link href={`/formulaire?type=${encodeURIComponent(type)}`} key={title} className="rounded-[24px] border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`grid size-14 place-items-center rounded-2xl ${color}`}><Icon className="text-white" /></div>
              <h2 className="mt-6 text-[21px] font-bold">{title}</h2>
              <p className="mt-2 text-[15px] text-slate-600">{detail}</p>
              <p className="mt-6 text-[15px] font-bold text-violet-700">Commencer →</p>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && <p className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">Aucune démarche ne correspond à votre recherche.</p>}
      </main>
    </div>
  );
}
