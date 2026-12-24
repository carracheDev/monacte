import Link from "next/link";
import { ArrowRight, BarChart3, ClipboardCheck, Code2, MousePointer2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const tour = [
  {
    step: "01",
    title: "Parcours usager",
    description: "Choisissez une démarche, complétez le formulaire fictif, vérifiez puis suivez votre demande.",
    href: "/demarches",
    action: "Explorer les démarches",
    icon: ClipboardCheck,
  },
  {
    step: "02",
    title: "Espace agent",
    description: "Filtrez les demandes, ouvrez un dossier et faites évoluer son statut. Les compteurs et graphiques suivent.",
    href: "/agent",
    action: "Ouvrir le tableau de bord",
    icon: BarChart3,
  },
  {
    step: "03",
    title: "Comportements et accessibilité",
    description: "Essayez la validation du formulaire, la recherche de suivi, les états vides et la navigation au clavier.",
    href: "/etats",
    action: "Voir les états de l’interface",
    icon: MousePointer2,
  },
];

export default function RecruiterPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 md:px-20">
        <section className="rounded-[32px] bg-gradient-to-br from-violet-950 via-violet-800 to-blue-700 p-7 text-white md:p-12">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-200">Visite recruteur · 2 minutes</p>
          <h1 className="mt-4 max-w-[760px] text-4xl leading-tight font-bold md:text-5xl">Découvrez MonActe par l’expérience.</h1>
          <p className="mt-5 max-w-[720px] text-lg leading-8 text-violet-100">
            Une démonstration interactive de parcours usager et agent. Toutes les données sont fictives; aucun document officiel n’est produit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/demarches" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-violet-900">Commencer la visite <ArrowRight size={18} /></Link>
            <Link href="/agent" className="inline-flex h-12 items-center rounded-full border border-white/50 px-6 font-bold text-white">Aller à l’espace agent</Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Un parcours rapide</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {tour.map(({ step, title, description, href, action, icon: Icon }) => (
              <article key={step} className="flex flex-col rounded-[24px] border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between"><span className="text-sm font-bold text-violet-800">ÉTAPE {step}</span><Icon className="text-violet-700" size={22} /></div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 flex-1 leading-7 text-slate-700">{description}</p>
                <Link href={href} className="mt-6 inline-flex items-center gap-2 font-bold text-violet-800">{action}<ArrowRight size={17} /></Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-[24px] border border-slate-200 bg-white p-7">
            <div className="flex items-center gap-3"><Code2 className="text-violet-700" /><h2 className="text-xl font-bold">Choix techniques</h2></div>
            <ul className="mt-5 grid gap-3 text-slate-700">
              <li><strong>Interface :</strong> Next.js App Router, React, TypeScript strict et Tailwind CSS.</li>
              <li><strong>Formulaires :</strong> React Hook Form et Zod, validation au fil de la saisie.</li>
              <li><strong>Données :</strong> fausse API TypeScript asynchrone, état partagé dans le localStorage.</li>
              <li><strong>Visualisation :</strong> Recharts pour les compteurs dérivés des demandes.</li>
              <li><strong>Qualité :</strong> Vitest, ESLint et build de production.</li>
            </ul>
          </div>
          <div className="rounded-[24px] border border-rose-200 bg-rose-50 p-7">
            <h2 className="text-xl font-bold text-slate-900">Périmètre de démonstration</h2>
            <p className="mt-4 leading-7 text-slate-800">
              Les demandes et identités sont fictives et restent dans le navigateur. N’entrez aucune donnée réelle. Aucun compte, mot de passe, paiement, SMS ou e-mail n’est utilisé. Aucun acte, certificat ni document téléchargeable ou imprimable n’est délivré.
            </p>
            <Link href="/aide" className="mt-5 inline-flex items-center gap-2 font-bold text-violet-800">Lire les questions fréquentes <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
    </div>
  );
}
