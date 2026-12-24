"use client";

import { use, useState } from "react";
import { updateStatut, type Statut } from "@/lib/mockApi";
import { useDemandes } from "@/hooks/use-demandes";
import { useToast } from "@/components/toast-provider";

export default function AgentDetailPage({ params }: PageProps<"/agent/detail/[reference]">) {
  const { reference } = use(params);
  const { toast } = useToast();
  const { demandes, loading, error: dataError } = useDemandes();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const demande = demandes.find((item) => item.reference === reference);

  async function changeStatus(statut: Statut) {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      const updated = await updateStatut(reference, statut);
      toast({ kind: "success", title: "Statut mis à jour", description: `${updated.reference} est maintenant « ${updated.statut} ».` });
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Le changement de statut a échoué.";
      setError(message);
      toast({ kind: "error", title: "Mise à jour impossible", description: message });
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <h1 className="text-[30px] font-bold">Demande {reference}</h1>
      {loading && <p role="status" className="mt-5">Chargement de la demande…</p>}
      {(error || dataError) && <p role="alert" className="mt-5 text-rose-800">{error || dataError}</p>}
      {!loading && !demande && <p role="alert" className="mt-5">Cette référence est introuvable.</p>}
      {demande && (
        <div className="mt-7 grid max-w-[900px] gap-5 md:grid-cols-[1fr_280px]">
          <section className="rounded-[20px] border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">{demande.typeActe}</h2><span className="rounded-full bg-violet-100 px-4 py-1 text-sm font-bold text-violet-900">{demande.statut}</span></div>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2">
              <div><dt className="text-sm text-slate-600">Nom</dt><dd className="mt-1 font-bold">{demande.nom}</dd></div>
              <div><dt className="text-sm text-slate-600">Date de naissance</dt><dd className="mt-1 font-bold">{demande.dateNaissance}</dd></div>
              <div><dt className="text-sm text-slate-600">Lieu de naissance</dt><dd className="mt-1 font-bold">{demande.lieuNaissance}</dd></div>
              <div><dt className="text-sm text-slate-600">Téléphone fictif</dt><dd className="mt-1 font-bold">{demande.telephone}</dd></div>
            </dl>
            <h3 className="mt-8 font-bold">Historique</h3>
            <ol className="mt-4 grid gap-4">
              {demande.historique.map((entry, index) => <li key={`${entry.statut}-${entry.date}-${index}`} className="flex items-start gap-3"><span className="mt-1 size-2.5 rounded-full bg-violet-600" /><div><p className="font-bold">{entry.statut}</p><time className="text-sm text-slate-600">{new Date(entry.date).toLocaleString("fr-FR")}</time></div></li>)}
            </ol>
          </section>
          <aside className="rounded-[20px] border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-600">Statut actuel</p><p className="mt-2 font-bold" aria-live="polite">{demande.statut}</p>
            <button onClick={() => changeStatus("Prête")} disabled={pending || demande.statut === "Prête"} className="mt-6 h-11 w-full rounded-xl bg-emerald-700 font-bold text-white disabled:opacity-50">{pending ? "Mise à jour…" : "Valider"}</button>
            <button onClick={() => changeStatus("Rejetée")} disabled={pending || demande.statut === "Rejetée"} className="mt-3 h-11 w-full rounded-xl bg-rose-700 font-bold text-white disabled:opacity-50">Rejeter</button>
          </aside>
        </div>
      )}
    </div>
  );
}
