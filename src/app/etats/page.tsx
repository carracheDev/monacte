import Link from "next/link";

export default function EtatsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-[1440px] px-5 py-4 md:px-20">
      <h1 className="text-[40px] leading-[1.2] font-bold">États de l’interface</h1>
      <p className="mt-2 text-slate-600">Vide, chargement et erreur 404</p>
      <section className="mt-8 grid max-w-[760px] gap-5 md:grid-cols-2">
        <div className="rounded-[24px] border border-slate-200 bg-white p-8 text-center"><p className="text-xl font-bold">Aucune demande</p><Link href="/demarches" className="mt-6 inline-grid h-12 place-items-center rounded-full bg-violet-700 px-7 font-bold text-white">Créer</Link></div>
        <div className="rounded-[24px] border border-slate-200 bg-white p-8 text-center" role="status"><div className="mx-auto size-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-700" /><p className="mt-4 font-bold">Chargement…</p></div>
      </section>
    </main>
  );
}
