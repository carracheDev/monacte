import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default async function ConfirmationPage({ searchParams }: PageProps<"/confirmation">) {
  const search = await searchParams;
  const candidate = search.reference;
  const reference = Array.isArray(candidate) ? candidate[0] : candidate;
  const validReference = reference && /^DEMO-\d{4}$/.test(reference) ? reference : null;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 py-16 text-center md:px-20">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-500"><Check size={42} className="text-white" /></div>
        <h1 className="mt-7 text-[36px] font-bold md:text-[48px]">Demande envoyée</h1>
        <p className="mt-3 text-lg text-slate-600">Conservez votre référence de démonstration.</p>
        <div className="mx-auto mt-8 max-w-[520px] rounded-[24px] border border-slate-200 bg-white p-8">
          <p className="text-sm font-bold text-slate-500">Votre référence</p>
          <p className="mt-3 text-[38px] font-bold text-violet-700">{validReference ?? "Référence indisponible"}</p>
          <p className="mt-5 text-slate-600">Aucun SMS ni e-mail réel n’est envoyé. Aucun document n’est délivré.</p>
          {validReference && <Link href={`/suivi?reference=${encodeURIComponent(validReference)}`} className="mt-7 grid h-12 place-items-center rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-7 font-bold text-white">Suivre ma demande</Link>}
        </div>
      </main>
    </div>
  );
}
