import Link from "next/link";
import { Baby, HeartHandshake, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const cards = [
    { title: "Acte de naissance", text: "Copie ou extrait", icon: Baby, color: "bg-violet-600" },
    { title: "Acte de mariage", text: "Copie intégrale", icon: HeartHandshake, color: "bg-rose-500" },
    { title: "Certificat de résidence", text: "Justificatif de domicile", icon: MapPin, color: "bg-teal-600" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 pt-8 md:px-20 lg:grid-cols-[1fr_520px]">
          <div>
            <span className="inline-flex h-9 w-[270px] items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-800">Projet de démonstration</span>
            <h1 className="mt-8 max-w-[650px] text-[44px] leading-[1.25] font-bold tracking-tight text-slate-900 md:text-[60px]">
              Vos actes en ligne,<br />
              <span className="bg-gradient-to-r from-violet-700 to-blue-600 bg-clip-text text-transparent">sans file d’attente.</span>
            </h1>
            <p className="mt-5 max-w-[560px] text-[18px] leading-8 text-slate-600 md:text-[20px]">
              Faites votre demande et suivez chaque étape,<br className="hidden sm:block" /> depuis votre téléphone ou votre ordinateur.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/formulaire" className="grid h-[52px] place-items-center rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-8 text-[16px] font-bold text-white">Faire une demande</Link>
              <Link href="/suivi" className="grid h-[52px] place-items-center rounded-full bg-slate-100 px-8 text-[16px] font-bold text-slate-900">Suivre un dossier</Link>
            </div>
            <Link href="/recruteur" className="mt-5 inline-block text-sm font-bold text-violet-800 underline underline-offset-4">Visite recruteur · 2 minutes</Link>
          </div>
          <div className="relative mx-auto h-[340px] w-full max-w-[520px] origin-top scale-[0.62] sm:h-[440px] sm:scale-[0.78] lg:h-[520px] lg:scale-100 lg:-translate-x-[30px] lg:-translate-y-10">
            <div className="absolute left-[10px] top-0 size-[500px] rounded-full bg-violet-100" />
            <div className="absolute right-[-10px] top-10 size-[90px] rounded-full bg-amber-400" />
            <div className="absolute bottom-0 left-0 size-[60px] rounded-full bg-teal-400" />
            <div className="absolute left-1/2 top-[30px] h-[480px] w-[260px] -translate-x-1/2 rounded-[40px] bg-slate-900 p-3 shadow-2xl">
              <div className="h-full rounded-[30px] bg-white p-5">
                <div className="h-[110px] rounded-2xl bg-gradient-to-br from-violet-700 to-blue-600 p-5 text-white">
                  <p className="text-sm">Ma demande</p>
                  <p className="mt-5 text-2xl font-bold">En cours</p>
                </div>
                {[["Dossier reçu", "bg-emerald-500"], ["En vérification", "bg-violet-600"], ["À venir", "bg-slate-300"]].map(([label, color]) => (
                  <div key={label} className="mt-7 flex items-start gap-3">
                    <span className={`mt-1 size-3 rounded-full ${color}`} />
                    <div><p className="text-sm font-bold">{label}</p><p className="mt-1 h-2 w-32 rounded bg-slate-200" /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-[1440px] px-5 pb-16 md:px-20">
          <h2 className="text-[30px] font-bold">Démarches populaires</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3 lg:gap-10">
            {cards.map(({ title, text, icon: Icon, color }) => (
              <Link href="/demarches" key={title} className="rounded-[24px] border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`grid size-14 place-items-center rounded-2xl ${color}`}><Icon className="text-white" /></div>
                <h3 className="mt-6 text-[21px] font-bold">{title}</h3>
                <p className="mt-2 text-[15px] text-slate-600">{text}</p>
                <p className="mt-6 text-[15px] font-bold text-violet-700">Commencer →</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
