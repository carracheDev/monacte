"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { STATUTS, type Statut } from "@/lib/mockApi";
import { useDemandes } from "@/hooks/use-demandes";

const statusColors: Record<Statut, string> = {
  "Reçue": "bg-blue-100 text-blue-900",
  "En vérification": "bg-violet-100 text-violet-900",
  "Signature": "bg-amber-100 text-amber-900",
  "Prête": "bg-teal-100 text-teal-900",
  "Rejetée": "bg-rose-100 text-rose-900",
};

export default function AgentDemandesPage() {
  const { demandes, loading, error } = useDemandes();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Statut | "Toutes">("Toutes");
  const filtered = useMemo(() => demandes.filter((demande) =>
    (filter === "Toutes" || demande.statut === filter)
    && `${demande.reference} ${demande.nom} ${demande.typeActe} ${demande.statut}`.toLowerCase().includes(query.toLowerCase()),
  ), [demandes, filter, query]);

  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <h1 className="text-[30px] font-bold">Demandes</h1>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 md:w-[280px]"><Search size={18} /><span className="sr-only">Rechercher</span><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full outline-none" placeholder="Rechercher…" /></label>
        <button onClick={() => setFilter("Toutes")} aria-pressed={filter === "Toutes"} className={`rounded-full px-5 py-3 text-sm font-bold ${filter === "Toutes" ? "bg-violet-700 text-white" : "border border-slate-200 bg-white"}`}>Toutes ({demandes.length})</button>
        {STATUTS.map((statut) => <button key={statut} onClick={() => setFilter(statut)} aria-pressed={filter === statut} className={`rounded-full px-4 py-3 text-sm font-bold ${filter === statut ? "bg-violet-700 text-white" : "border border-slate-200 bg-white"}`}>{statut}</button>)}
      </div>
      {error && <p role="alert" className="mt-5 text-rose-800">{error}</p>}
      <div className="mt-6 overflow-x-auto rounded-[20px] border border-slate-200 bg-white">
        {loading ? <p role="status" className="p-6 text-slate-600">Chargement des demandes…</p> : filtered.length === 0 ? <p className="p-6 text-slate-600">Aucune demande ne correspond aux filtres.</p> : (
          <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-600"><tr>{["RÉFÉRENCE", "USAGER", "ACTE", "STATUT"].map((heading) => <th key={heading} className="px-5 py-4">{heading}</th>)}</tr></thead><tbody>{filtered.map((demande) => <tr key={demande.reference} className="border-t border-slate-100"><td className="px-5 py-5 font-bold"><Link className="text-violet-800" href={`/agent/detail/${demande.reference}`}>{demande.reference}</Link></td><td className="px-5 py-5">{demande.nom}</td><td className="px-5 py-5">{demande.typeActe}</td><td className="px-5 py-5"><span className={`rounded-full px-3 py-1 font-bold ${statusColors[demande.statut]}`}>{demande.statut}</span></td></tr>)}</tbody></table>
        )}
      </div>
    </div>
  );
}
