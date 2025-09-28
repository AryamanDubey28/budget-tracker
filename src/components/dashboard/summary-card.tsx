interface SummaryCardProps {
  title: string;
  value: string;
  accent?: "green" | "red" | "indigo";
  description?: string;
}

const accentGradients: Record<Required<SummaryCardProps>["accent"], string> = {
  green: "from-emerald-400/80 via-emerald-500/40 to-emerald-500/10",
  red: "from-rose-500/80 via-rose-500/40 to-rose-500/10",
  indigo: "from-indigo-500/80 via-indigo-500/40 to-indigo-500/10",
};

const accentText: Record<Required<SummaryCardProps>["accent"], string> = {
  green: "text-emerald-600",
  red: "text-rose-600",
  indigo: "text-indigo-600",
};

export function SummaryCard({ title, value, accent = "indigo", description }: SummaryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/50 bg-white/80 p-6 shadow-[0_20px_70px_-50px_rgba(15,23,42,0.65)] transition hover:-translate-y-1 hover:border-white/70 hover:shadow-[0_30px_90px_-60px_rgba(76,29,149,0.45)]">
      <div
        className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-br ${accentGradients[accent]} opacity-70 blur-2xl transition group-hover:opacity-90`}
      />
      <div className="relative space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 shadow-sm">
          {title}
        </span>
        <p className={`text-3xl font-semibold leading-tight ${accentText[accent]}`}>
          {value}
        </p>
        {description ? (
          <p className="text-sm text-slate-500">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
