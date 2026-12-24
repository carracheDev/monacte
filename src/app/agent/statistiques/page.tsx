"use client";

import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { computeStats, STATUTS, TYPES_ACTE } from "@/lib/mockApi";
import { useDemandes } from "@/hooks/use-demandes";

const colors = ["#7C3AED", "#2563EB", "#F59E0B", "#0D9488", "#F43F5E"];

export default function AgentStatistiquesPage() {
  const { demandes, loading, error } = useDemandes();
  const stats = computeStats(demandes);
  const validationRate = stats.total ? Math.round((stats.parStatut.Prête / stats.total) * 100) : 0;
  const pendingCount = stats.parStatut.Reçue + stats.parStatut["En vérification"] + stats.parStatut.Signature;
  const statusData = STATUTS.map((statut) => ({ name: statut, total: stats.parStatut[statut] }));
  const typeData = TYPES_ACTE.map((name, index) => ({ name, value: stats.parType[name], color: colors[index % colors.length] }));

  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <h1 className="text-[30px] font-bold">Statistiques</h1>
      {error && <p role="alert" className="mt-5 text-rose-800">{error}</p>}
      <section className="mt-7 grid gap-5 xl:grid-cols-[1fr_260px]">
        <div className="rounded-[20px] border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Demandes par statut (fictif)</h2>
          <div className="mt-5 h-[320px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={statusData}><XAxis dataKey="name" /><Tooltip /><Bar dataKey="total" fill="#7C3AED" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </div>
        <div className="rounded-[20px] border border-slate-200 bg-white p-5">
          <h2 className="font-bold">Répartition par type</h2>
          <div className="h-[200px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={typeData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={76}>{typeData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div>
        </div>
      </section>
      <section className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Indicateurs calculés">
        {[
          ["Total des demandes", stats.total],
          ["Taux de demandes prêtes", `${validationRate} %`],
          ["En attente", pendingCount],
          ["Rejetées", stats.parStatut.Rejetée],
        ].map(([label, value]) => <div key={label} className="rounded-[20px] border border-slate-200 bg-white p-5"><p className="text-sm font-bold text-slate-600">{label}</p><p className="mt-2 text-[32px] font-bold">{loading ? "…" : value}</p></div>)}
      </section>
    </div>
  );
}
