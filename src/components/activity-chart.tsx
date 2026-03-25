import type { ActivityPoint } from "@/data/portfolio";

export function ActivityChart({ items }: { items: ActivityPoint[] }) {
  const maxValue = Math.max(...items.map((item) => item.total));

  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-white/[0.10] bg-[var(--ink)] p-6 text-[var(--paper)] md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-white/[0.48]">
            Monthly activity
          </p>
          <p className="mt-2 text-sm leading-7 text-white/[0.64]">
            GitHub contributions aggregated by month.
          </p>
        </div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/[0.42]">
          Mar 2025 → Mar 2026
        </p>
      </div>

      <div
        aria-label="Monthly GitHub contribution chart"
        className="mt-8 flex items-end gap-2 overflow-x-auto pb-2"
        role="img"
      >
        {items.map((item) => {
          const height = Math.max(8, Math.round((item.total / maxValue) * 100));

          return (
            <div
              key={item.label}
              className="group flex min-w-10 flex-1 flex-col items-center gap-3"
            >
              <span className="text-[11px] font-medium text-white/[0.42]">
                {item.total}
              </span>
              <div className="flex h-56 w-full items-end rounded-t-full border border-white/[0.06] bg-white/[0.03] px-1 pt-2">
                <div
                  className="w-full rounded-t-full bg-gradient-to-t from-[var(--signal-deep)] via-[var(--signal)] to-[#8cffb2] transition-transform duration-300 ease-out group-hover:-translate-y-1"
                  style={{ height: `${height}%` }}
                />
              </div>
              <span className="text-[11px] uppercase tracking-[0.24em] text-white/[0.64]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
