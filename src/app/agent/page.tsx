"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { useState } from "react";
import { computeStats, STATUTS, TYPES_ACTE } from "@/lib/mockApi";
import { useDemandes } from "@/hooks/use-demandes";

const statusColors = ["#7C3AED", "#2563EB", "#F59E0B", "#0D9488", "#F43F5E"];
const cardColors = ["bg-violet-50", "bg-blue-50", "bg-amber-50", "bg-emerald-50", "bg-rose-50"];

export default function DashboardPage() {
  const { demandes, loading, error } = useDemandes();
  const [query, setQuery] = useState("");
  const stats = computeStats(demandes);
  const statusChart = STATUTS.map((statut) => ({ name: statut, total: stats.parStatut[statut] }));
  const typeChart = TYPES_ACTE.map((typeActe, index) => ({ name: typeActe, value: stats.parType[typeActe], color: statusColors[index % statusColors.length] }));
  const filteredDemandes = demandes.filter((demande) => `${demande.reference} ${demande.nom} ${demande.typeActe}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-[30px] font-bold">Tableau de bord</h1><p className="mt-1 text-sm text-slate-600">Espace agent · données fictives</p></div>
        <label className="flex h-12 w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 md:w-[280px]">
          <Search size={18} className="text-slate-400" /><span className="sr-only">Rechercher une référence</span><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full outline-none" placeholder="Rechercher une référence…" />
        </label>
      </header>
      {error && <p role="alert" className="mt-5 text-rose-800">{error}</p>}
      <section className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 2xl:grid-cols-5" aria-label="Compteurs des demandes">
        {STATUTS.map((statut, index) => (
          <div key={statut} className={`rounded-[20px] p-5 ${cardColors[index]}`}>
            <p className="text-sm font-bold text-slate-700">{statut}</p><p className="mt-3 text-[32px] font-bold" aria-label={`${stats.parStatut[statut]} demandes ${statut.toLowerCase()}`}>{loading ? "…" : stats.parStatut[statut]}</p>
          </div>
        ))}
      </section>
      <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_380px]">
        <div className="rounded-[20px] border border-slate-200 bg-white p-5"><h2 className="font-bold">Demandes par statut</h2><div className="mt-5 h-[220px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={statusChart}><XAxis dataKey="name" /><Tooltip /><Bar dataKey="total" fill="#7C3AED" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="rounded-[20px] border border-slate-200 bg-white p-5"><h2 className="font-bold">Par type d’acte</h2><div className="mt-3 h-[220px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={typeChart} dataKey="value" nameKey="name" innerRadius={50} outerRadius={82}>{typeChart.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></div>
      </section>
      <section className="mt-5 overflow-hidden rounded-[20px] border border-slate-200 bg-white">
        <h2 className="p-5 font-bold">Dernières demandes</h2>
        {loading ? <p role="status" className="px-5 pb-5 text-slate-600">Chargement…</p> : filteredDemandes.length === 0 ? <p className="px-5 pb-5 text-slate-600">Aucune demande ne correspond à la recherche.</p> : (
          <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-600"><tr>{["RÉFÉRENCE", "USAGER", "ACTE", "STATUT"].map((heading) => <th key={heading} className="px-5 py-3">{heading}</th>)}</tr></thead><tbody>{filteredDemandes.slice(0, 5).map((demande) => <tr key={demande.reference} className="border-t border-slate-100"><td className="px-5 py-4 font-bold"><Link href={`/agent/detail/${demande.reference}`} className="text-violet-800">{demande.reference}</Link></td><td className="px-5 py-4">{demande.nom}</td><td className="px-5 py-4">{demande.typeActe}</td><td className="px-5 py-4">{demande.statut}</td></tr>)}</tbody></table></div>
        )}
      </section>
    </div>
  );
}
