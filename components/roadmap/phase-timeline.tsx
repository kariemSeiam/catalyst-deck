import { PHASES } from "@/lib/data/phases";

export function PhaseTimeline() {
  return (
    <div className="space-y-6">
      {PHASES.map((phase) => (
        <div key={phase.id} className="grid gap-6 md:grid-cols-[100px_1fr]">
          <div className="flex flex-col items-center">
            <div
              className="flex h-[84px] w-[84px] items-center justify-center rounded-full font-display text-4xl font-bold text-rp-bg0 ring-[5px] ring-rp-bg0"
              style={{ background: `linear-gradient(135deg, ${phase.accent}, rgba(0,0,0,0.15))` }}
            >
              {phase.id}
            </div>
            <div className="mt-3 text-center text-[10px] font-bold uppercase tracking-[2px]" style={{ color: phase.accent }}>
              {phase.label}
            </div>
          </div>

          <article className="card-surface overflow-hidden transition hover:-translate-x-1" style={{ borderColor: `${phase.accent}33` }}>
            <div className="h-1" style={{ background: phase.accent }} />
            <div className="p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-white/[0.06] pb-5">
                <h3 className="font-display text-2xl font-bold text-rp-ivory">
                  {phase.title} <em style={{ color: phase.accent }} className="not-italic">{phase.titleEm}</em>
                </h3>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border px-3 py-1 text-[11px] font-bold" style={{ borderColor: phase.accent, color: phase.accent, background: `${phase.accent}22` }}>
                    {phase.endpoints} مسار API
                  </span>
                  <span className="rounded-full border px-3 py-1 text-[11px] font-bold" style={{ borderColor: phase.accent, color: phase.accent }}>{phase.months}</span>
                  <span className="rounded-full border px-3 py-1 text-[11px] font-bold" style={{ borderColor: phase.accent, color: phase.accent }}>{phase.cost}</span>
                  <span className="rounded-full border px-3 py-1 text-[11px] font-bold" style={{ borderColor: phase.accent, color: phase.accent }}>{phase.moduleCount} موديولات</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-[1.9] text-rp-silver">{phase.description}</p>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {phase.modules.map((m) => (
                  <div key={m.name} className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 transition hover:border-rp-gold/30">
                    <span className="text-xl">{m.icon}</span>
                    <span className="flex-1 text-sm font-semibold text-rp-ivory">{m.name}</span>
                    <span className="font-mono text-[11px] font-bold text-rp-gold-bright">{m.endpoints} مسار</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 border-t border-dashed border-white/[0.06] pt-5 sm:grid-cols-2 lg:grid-cols-4">
                {phase.roi.map((r) => (
                  <div key={r.label}>
                    <div className="font-display text-2xl font-bold" style={{ color: phase.accent }}>{r.value}</div>
                    <div className="mt-1.5 font-mono text-[10px] uppercase tracking-label text-rp-ink">{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
