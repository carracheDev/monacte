"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";

export type ToastKind = "success" | "error" | "info";
type ToastInput = { title: string; description?: string; kind?: ToastKind };
type Toast = ToastInput & { id: number; kind: ToastKind };
type ToastContextValue = { toast: (input: ToastInput) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

const styles: Record<ToastKind, { icon: typeof CheckCircle2; classes: string }> = {
  success: { icon: CheckCircle2, classes: "border-emerald-200 bg-white text-emerald-950" },
  error: { icon: AlertCircle, classes: "border-rose-200 bg-white text-rose-950" },
  info: { icon: Info, classes: "border-blue-200 bg-white text-blue-950" },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((input: ToastInput) => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current.slice(-3), { ...input, id, kind: input.kind ?? "info" }]);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-12 z-[100] flex justify-center px-4 sm:inset-x-auto sm:right-6 sm:justify-end" aria-label="Notifications">
        <div className="grid w-full max-w-[420px] gap-3">
          {toasts.map((item) => {
            const { icon: Icon, classes } = styles[item.kind];
            return (
              <ToastCard key={item.id} item={item} Icon={Icon} classes={classes} onDismiss={dismiss} />
            );
          })}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

function ToastCard({
  item,
  Icon,
  classes,
  onDismiss,
}: {
  item: Toast;
  Icon: typeof CheckCircle2;
  classes: string;
  onDismiss: (id: number) => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(item.id), 4500);
    return () => window.clearTimeout(timer);
  }, [item.id, onDismiss]);
  return (
    <div
      role={item.kind === "error" ? "alert" : "status"}
      aria-live={item.kind === "error" ? "assertive" : "polite"}
      className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg ${classes}`}
    >
      <Icon className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="font-bold">{item.title}</p>
        {item.description && <p className="mt-1 text-sm leading-5">{item.description}</p>}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(item.id)}
        className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-black/5"
        aria-label="Fermer la notification"
      >
        <X size={17} />
      </button>
    </div>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast doit être utilisé dans un ToastProvider.");
  return context;
}
