"use client";

import { useEffect, useState } from "react";

export default function AgentParametresPage() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <div className="min-h-screen bg-[#F5F3FF] p-5 md:p-10">
      <h1 className="text-[30px] font-bold">Paramètres</h1>
      <form className="mt-7 max-w-[620px] rounded-[20px] border border-slate-200 bg-white p-6" onSubmit={(event) => event.preventDefault()}>
        <label className="grid gap-2 text-sm font-bold">Nom de l’agent<input defaultValue="Agent Démo" className="h-12 rounded-xl border border-slate-300 px-4 font-normal" /></label>
        <label className="mt-5 grid gap-2 text-sm font-bold">E-mail<input defaultValue="agent@exemple.com" type="email" className="h-12 rounded-xl border border-slate-300 px-4 font-normal" /></label>
        <div className="mt-6 flex items-center justify-between"><span className="font-bold">Notifications</span><button type="button" className="h-7 w-12 rounded-full bg-violet-700 p-1" aria-label="Activer les notifications"><span className="ml-5 block size-5 rounded-full bg-white" /></button></div>
        <div className="mt-5 flex items-center justify-between"><label htmlFor="dark-mode" className="font-bold">Mode sombre</label><button id="dark-mode" type="button" role="switch" aria-checked={dark} onClick={() => setDark(!dark)} className={`h-7 w-12 rounded-full p-1 ${dark ? "bg-violet-700" : "bg-slate-300"}`}><span className={`block size-5 rounded-full bg-white transition ${dark ? "translate-x-5" : ""}`} /></button></div>
        <button type="submit" className="mt-7 h-12 rounded-full bg-gradient-to-r from-violet-700 to-blue-600 px-7 font-bold text-white">Enregistrer</button>
      </form>
    </div>
  );
}
