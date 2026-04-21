type Row = { label: string; value: string; hint?: string };

type DataReadoutProps = {
  rows: Row[];
  title?: string;
  className?: string;
};

export function DataReadout({ rows, title, className = "" }: DataReadoutProps) {
  return (
    <aside
      className={`rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-5 shadow-lg ${className}`}
    >
      {title && (
        <p className="font-kicker text-xs mb-4 text-current/70">{title}</p>
      )}
      <dl className="space-y-3 font-sans text-sm">
        {rows.map((r) => (
          <div key={r.label} className="flex justify-between gap-4">
            <dt className="opacity-70">{r.label}</dt>
            <dd className="text-right font-medium tabular-nums">
              {r.value}
              {r.hint && (
                <span className="block text-[0.75em] opacity-50">{r.hint}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
