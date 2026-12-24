import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { DemoResetButton } from "@/components/demo-reset-button";

export default function ConnexionPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-12 pt-4 md:px-20">
        <section className="mx-auto max-w-[560px] rounded-[24px] border border-slate-200 bg-white p-7 shadow-sm">
          <h1 className="text-[40px] leading-[1.2] font-bold">Choisissez votre espace</h1>
          <p className="mt-2 text-slate-600">Cette démonstration ne demande aucun compte ni mot de passe.</p>
          <div className="mt-8 grid gap-4">
            <Link href="/suivi" className="grid h-12 place-items-center rounded-full bg-gradient-to-r from-violet-700 to-blue-600 font-bold text-white">Espace usager</Link>
            <Link href="/agent" className="grid h-12 place-items-center rounded-full border border-slate-300 font-bold text-slate-900">Espace agent</Link>
          </div>
          <div className="mt-7 flex justify-center"><DemoResetButton /></div>
        </section>
      </main>
    </div>
  );
}
