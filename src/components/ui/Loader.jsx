export default function Loader({ label = "Cargando…" }) {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="flex items-center gap-3 rounded-2xl border px-5 py-3 shadow-sm">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" />
        <span className="text-sm opacity-80">{label}</span>
      </div>
    </div>
  );
}
