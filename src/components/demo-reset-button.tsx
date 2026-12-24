"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { resetDemo } from "@/lib/mockApi";
import { useToast } from "@/components/toast-provider";

export function DemoResetButton() {
  const [busy, setBusy] = useState(false);
  const { toast } = useToast();

  async function reset() {
    if (busy) return;
    setBusy(true);
    try {
      await resetDemo();
      toast({ kind: "success", title: "Démo réinitialisée", description: "Les 15 demandes fictives sont restaurées." });
    } catch (error) {
      toast({ kind: "error", title: "Réinitialisation échouée", description: error instanceof Error ? error.message : "Impossible de réinitialiser la démo." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      <button type="button" onClick={reset} disabled={busy} className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-60">
        <RotateCcw size={15} />{busy ? "Réinitialisation…" : "Réinitialiser la démo"}
      </button>
    </span>
  );
}
