export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-50" role="status" aria-live="polite">
      <div className="text-center"><div className="mx-auto size-12 animate-spin rounded-full border-4 border-violet-100 border-t-violet-700" /><p className="mt-4 font-bold">Chargement…</p></div>
    </div>
  );
}
