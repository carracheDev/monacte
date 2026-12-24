"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, Settings, Users, FileText } from "lucide-react";
import { DemoResetButton } from "@/components/demo-reset-button";

export default function AgentLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const links = [
    ["/agent", "Tableau de bord", LayoutDashboard],
    ["/agent/demandes", "Demandes", FileText],
    ["/agent/usagers", "Usagers", Users],
    ["/agent/statistiques", "Statistiques", BarChart3],
    ["/agent/parametres", "Paramètres", Settings],
  ] as const;
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen self-start overflow-y-auto border-r border-indigo-950 bg-[#1E1B4B] px-10 py-3 lg:block">
        <Link href="/agent" className="text-[26px] font-bold text-white">MonActe</Link>
        <nav className="mt-10 grid gap-2" aria-label="Navigation agent">
          {links.map(([href, label, Icon]) => (
            <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-4 text-sm font-bold ${pathname === href ? "bg-gradient-to-r from-violet-700 to-blue-600 text-white" : "text-white hover:bg-white/10"}`}>
              <Icon size={18} />{label}
            </Link>
          ))}
        </nav>
      </aside>
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t border-slate-200 bg-white p-2 lg:hidden" aria-label="Navigation agent mobile">
        {links.map(([href, label, Icon]) => <Link key={href} href={href} className="grid place-items-center px-2 py-1 text-[10px] font-bold text-slate-600"><Icon size={19} /><span>{label}</span></Link>)}
      </nav>
      <div className="min-w-0">
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3 md:px-10">
          <div className="flex flex-wrap gap-5 text-sm font-bold">
            <Link href="/suivi" className="text-violet-800">Espace usager</Link>
            <Link href="/agent" className="text-violet-800">Espace agent</Link>
            <Link href="/recruteur" className="text-violet-800">Visite recruteur</Link>
          </div>
          <DemoResetButton />
        </div>
        <main>{children}</main>
      </div>
    </div>
  );
}
