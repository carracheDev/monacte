"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { clearDraft, createDemande, getDraft, TYPES_ACTE, type BrouillonDemande, type NouvelleDemande, type TypeActe } from "@/lib/mockApi";
import { useToast } from "@/components/toast-provider";

function isCompleteDraft(draft: BrouillonDemande | null): draft is NouvelleDemande {
  return typeof draft?.nom === "string"
    && typeof draft.lieuNaissance === "string"
    && typeof draft.dateNaissance === "string"
    && typeof draft.telephone === "string"
    && typeof draft.typeActe === "string"
    && TYPES_ACTE.includes(draft.typeActe as TypeActe);
}

export default function RecapitulatifPage() {
  const router = useRouter();
  const { toast } = useToast();
  const sending = useRef(false);
  const [summary, setSummary] = useState<NouvelleDemande | null>(null);
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const draft = getDraft();
        if (isCompleteDraft(draft)) {
          setSummary(draft);
        } else if (draft) {
          setError("Le brouillon est incomplet. Retournez au formulaire pour le compléter.");
        }
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Le brouillon n’a pas pu être lu.");
      } finally {
        setLoading(false);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function send() {
    if (!summary || sending.current) return;
    sending.current = true;
    setPending(true);
    setError("");
    try {
      const demande = await createDemande(summary);
      clearDraft();
      toast({ kind: "success", title: "Demande envoyée", description: `Référence ${demande.reference}. Vous pouvez suivre son statut à l’écran.` });
      router.push(`/confirmation?reference=${encodeURIComponent(demande.reference)}`);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "L’envoi de la demande a échoué.";
      setError(message);
      toast({ kind: "error", title: "Envoi impossible", description: message });
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-10 pt-4 md:px-20">
        <h1 className="text-[40px] leading-[1.2] font-bold">Vérifiez avant d’envoyer</h1>
        <p className="mt-2 text-slate-600">Vous pouvez encore modifier. N’entrez aucune donnée réelle.</p>
        <div className="mt-8 max-w-[760px] rounded-[24px] border border-slate-200 bg-white p-6 md:p-8">
          {loading ? <p role="status">Chargement du brouillon…</p> : summary ? (
            <dl className="grid gap-5 sm:grid-cols-2">
              <div><dt className="text-sm font-bold text-slate-500">Acte</dt><dd className="mt-1 font-bold">{summary.typeActe}</dd></div>
              <div><dt className="text-sm font-bold text-slate-500">Nom</dt><dd className="mt-1 font-bold">{summary.nom}</dd></div>
              <div><dt className="text-sm font-bold text-slate-500">Lieu de naissance</dt><dd className="mt-1 font-bold">{summary.lieuNaissance}</dd></div>
              <div><dt className="text-sm font-bold text-slate-500">Date de naissance</dt><dd className="mt-1 font-bold">{summary.dateNaissance}</dd></div>
              <div><dt className="text-sm font-bold text-slate-500">Téléphone fictif</dt><dd className="mt-1 font-bold">{summary.telephone}</dd></div>
            </dl>
          ) : <p className="text-slate-600">Aucun brouillon à vérifier. <Link className="font-bold text-violet-700" href="/demarches">Commencer une démarche</Link>.</p>}
          {error && <p role="alert" className="mt-5 text-sm font-bold text-rose-700">{error}</p>}
          <div className="mt-8 flex justify-between gap-3">
            <Link href="/formulaire" className="grid h-12 place-items-center rounded-full border border-slate-300 px-7 font-bold">Modifier</Link>
            <button onClick={send} disabled={!summary || pending || loading} className="h-12 rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-7 font-bold text-white disabled:opacity-60">
              {pending ? "Envoi…" : "Envoyer la demande"}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
