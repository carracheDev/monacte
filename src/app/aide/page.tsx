"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const questions = [
  ["Comment suivre ma demande ?", "Saisissez votre référence sur la page Suivi."],
  ["Puis-je modifier après envoi ?", "Dans cette démonstration, créez une nouvelle demande."],
  ["Un acte réel est-il délivré ?", "Non, MonActe est un projet de démonstration."],
  ["Mes données sont-elles réelles ?", "N’utilisez que des données fictives."],
];

export default function AidePage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <main className="mx-auto max-w-[1440px] px-5 pb-12 pt-4 md:px-20">
        <h1 className="text-[40px] leading-[1.2] font-bold">Comment pouvons-nous aider ?</h1>
        <h2 className="mt-10 text-2xl font-bold">Questions fréquentes</h2>
        <div className="mt-5 max-w-[760px] overflow-hidden rounded-[24px] border border-slate-200 bg-white">
          {questions.map(([question, answer], index) => (
            <div key={question} className="border-b border-slate-100 last:border-0">
              <button className="flex w-full items-center justify-between px-6 py-5 text-left font-bold" onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}>
                {question}<ChevronDown size={18} className={open === index ? "rotate-180" : ""} />
              </button>
              {open === index && <p className="px-6 pb-5 text-slate-600">{answer}</p>}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
