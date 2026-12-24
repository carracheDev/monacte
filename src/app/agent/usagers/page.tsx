"use client";

import { useMemo } from "react";
import { useDemandes } from "@/hooks/use-demandes";

export default function AgentUsagersPage() {
  const { demandes, loading, error } = useDemandes();
  const usagers = useMemo(() => {
    const grouped = new Map<string, { ville: string; count: number }>();
    for (const demande of demandes) {
      const current = grouped.get(demande.nom);
      grouped.set(demande.nom, { ville: demande.lieuNaissance, count: (current?.count ?? 0) + 1 });
    }
    return [...grouped.entries()];
  }, [demandes]);

  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <h1 className="text-[30px] font-bold">Usagers fictifs</h1>
      {error && <p role="alert" className="mt-5 text-rose-800">{error}</p>}
      <div className="mt-7 overflow-x-auto rounded-[20px] border border-slate-200 bg-white">
        {loading ? <p role="status" className="p-6 text-slate-600">Chargement des usagers…</p> : usagers.length === 0 ? <p className="p-6 text-slate-600">Aucun usager associé à une demande.</p> : (
          <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-xs text-slate-600"><tr>{["NOM", "VILLE FICTIVE", "DEMANDES", "COMPTE"].map((heading) => <th key={heading} className="px-5 py-4">{heading}</th>)}</tr></thead><tbody>{usagers.map(([nom, record]) => <tr key={nom} className="border-t border-slate-100"><td className="px-5 py-5">{nom}</td><td className="px-5 py-5">{record.ville}</td><td className="px-5 py-5">{record.count}</td><td className="px-5 py-5">Démo</td></tr>)}</tbody></table>
        )}
      </div>
    </div>
  );
}
