import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center">
      <div><p className="text-[72px] font-bold text-violet-700">404</p><h1 className="mt-2 text-[32px] font-bold">Page introuvable</h1><Link href="/" className="mt-7 inline-grid h-12 place-items-center rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-7 font-bold text-white">Accueil</Link></div>
    </main>
  );
}
