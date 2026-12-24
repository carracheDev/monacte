"use client";

import { FormEvent, useEffect, useState } from "react";
import { Check, Search } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { STATUTS, type Demande } from "@/lib/mockApi";
import { useDemandes } from "@/hooks/use-demandes";
import { useToast } from "@/components/toast-provider";

export default function SuiviPage() {
  const { demandes, loading, error: dataError } = useDemandes();
  const { toast } = useToast();
  const [reference, setReference] = useState("DEMO-0001");
  const [submittedReference, setSubmittedReference] = useState("DEMO-0001");
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const queryReference = new URLSearchParams(window.location.search).get("reference");
      if (queryReference) {
        setReference(queryReference);
        setSubmittedReference(queryReference);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const demande: Demande | undefined = demandes.find((item) => item.reference === submittedReference);

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = reference.trim().toUpperCase();
    if (!/^DEMO-\d{4}$/.test(trimmed)) {
      const message = "Saisissez une référence au format DEMO-0001.";
      setSearchError(message);
      toast({ kind: "error", title: "Référence invalide", description: message });
      return;
    }
    if (loading) return;
    setSearchError("");
    setSubmittedReference(trimmed);
    if (dataError) {
      toast({ kind: "error", title: "Suivi indisponible", description: dataError });
    } else if (demandes.some((item) => item.reference === trimmed)) {
      toast({ kind: "success", title: "Demande trouvée", description: `Le suivi de ${trimmed} est affiché.` });
    } else {
      toast({ kind: "error", title: "Demande introuvable", description: `Aucune demande ne correspond à ${trimmed}.` });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-12 pt-4 md:px-20">
        <h1 className="text-[40px] leading-[1.2] font-bold">Suivi de la demande</h1>
        <form onSubmit={search} className="mt-8 flex max-w-[620px] gap-3">
          <label className="sr-only" htmlFor="reference">Référence</label>
          <input id="reference" value={reference} onChange={(event) => setReference(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4" placeholder="DEMO-0001" />
          <button type="submit" disabled={loading} className="grid size-12 shrink-0 place-items-center rounded-xl bg-violet-700 text-white disabled:opacity-60" aria-label="Rechercher"><Search size={20} /></button>
        </form>
        {searchError && <p role="alert" className="mt-2 text-sm font-bold text-rose-700">{searchError}</p>}
        {loading && <p role="status" className="mt-6 text-slate-600">Chargement du suivi…</p>}
        {(dataError || (!loading && !demande)) && <p role="alert" className="mt-6 max-w-[760px] rounded-xl border border-rose-200 bg-white p-5 text-rose-800">{dataError || `Aucune demande trouvée pour ${submittedReference}.`}</p>}
        {demande && (
          <section className="mt-8 max-w-[760px] rounded-[24px] border border-slate-200 bg-white p-6 md:p-8" aria-live="polite">
            <div className="flex flex-wrap justify-between gap-3">
              <p className="text-sm font-bold text-slate-500">Référence {demande.reference}</p>
              <span className="rounded-full bg-violet-100 px-4 py-1 text-sm font-bold text-violet-900">{demande.statut}</span>
            </div>
            <p className="mt-4 font-bold">{demande.typeActe} · {demande.nom}</p>
            <ol className="mt-7 grid gap-6" aria-label="Historique de la demande">
              {STATUTS.map((statut) => {
                const historyEntry = demande.historique.find((entry) => entry.statut === statut);
                const active = historyEntry !== undefined;
                return (
                  <li key={statut} className="flex items-start gap-4">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full ${active ? "bg-emerald-600" : "bg-slate-300"}`}>{active && <Check size={18} className="text-white" />}</span>
                    <div><h2 className={`font-bold ${statut === demande.statut ? "text-violet-800" : ""}`}>{statut}</h2><p className="mt-1 text-sm text-slate-600">{historyEntry ? new Date(historyEntry.date).toLocaleString("fr-FR") : "À venir"}</p></div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}
      </main>
    </div>
  );
}
