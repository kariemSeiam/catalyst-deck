import Link from "next/link";
import { DeckFooter, DeckNav, SectionHeader } from "@/components/layout/deck-shell";
import { HeroSpread } from "@/components/layout/hero-spread";
import { PhaseCapabilityBand } from "@/components/presentation/phase-capability-band";
import { VsPill } from "@/components/ui/primitives";
import {
  PHASE2_CAPABILITY,
  PHASE2_COVER_META,
  PHASE2_DETAILS,
  PHASE2_RATIONALE,
} from "@/lib/data/phase2";

const NAV = [
  { href: "#rationale", label: "المنطق" },
  { href: "#modules", label: "الموديولات" },
  { href: "#capabilities", label: "القدرات" },
  { href: "#scope", label: "النطاق" },
  { href: "#cta", label: "الخطوة التالية" },
];

export default function Phase2Page() {
  return (
    <>
      <DeckNav
        title="2026 | Royal Palace ERP"
        subtitle="عرض المرحلة الثانية"
        links={NAV}
        back={{ href: "/presentation/roadmap", label: "← الخارطة الكاملة" }}
      />

      <HeroSpread
        eyebrow="عرض · القنوات الرقمية"
        title="المرحلة الثانية"
        tagline="العرض التفصيلي للمرحلة الثانية — القنوات الرقمية"
        stats={PHASE2_COVER_META}
        actions={[
          { href: "#modules", label: "استكشف الموديولات ←", variant: "primary" },
          { href: "/presentation/roadmap", label: "الخارطة الكاملة", variant: "ghost", internal: true },
        ]}
      />

      <section id="rationale" className="deck-section">
        <SectionHeader eyebrow="المنطق الاستراتيجي" title="لماذا هذه الأربعة" titleEm="في المرحلة الثانية؟" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHASE2_RATIONALE.map((c) => (
            <article key={c.title} className="card-surface p-7">
              <span className="text-3xl">{c.icon}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-rp-gold-bright">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-rp-silver">{c.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="modules" className="deck-section">
        <SectionHeader eyebrow="موديولات المرحلة الثانية" title="أربع موديولات." titleEm="83 مسار API." />
        <div className="mt-10 space-y-7">
          {PHASE2_DETAILS.map((m) => (
            <article key={m.id} className="card-surface overflow-hidden" style={{ borderColor: `${m.color}33` }}>
              <div className="h-1" style={{ background: m.color }} />
              <div className="grid gap-6 border-b border-white/[0.06] bg-black/15 p-8 md:grid-cols-[auto_1fr]">
                <div className="flex h-[72px] w-[72px] items-center justify-center rounded-[18px] text-4xl shadow-rim" style={{ background: `linear-gradient(135deg, ${m.color}, rgba(0,0,0,0.25))` }}>
                  {m.icon}
                </div>
                <div>
                  <div className="font-mono text-[11px] tracking-[3px]" style={{ color: m.color }}>{m.code}</div>
                  <h3 className="font-display text-3xl font-black text-rp-ivory">{m.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-[2px] text-rp-ink">{m.subtitle}</p>
                </div>
              </div>
              <div className="p-8">
                <p className="border-r-[3px] pr-5 text-sm leading-[1.9] text-rp-silver" style={{ borderColor: m.color }}>{m.summary}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {m.stats.map((s) => (
                    <div key={s.label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5 text-center">
                      <div className="text-[10px] uppercase tracking-wider text-rp-ink">{s.label}</div>
                      <div className="mt-1 font-mono text-base font-bold" style={{ color: m.color }}>{s.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <h4 className="mb-3 border-b border-dashed border-white/[0.06] pb-2 text-[11px] font-bold uppercase tracking-[3px]" style={{ color: m.color }}>قدرات النظام</h4>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {m.outputs.map((o) => (
                      <li key={o} className="flex gap-2 text-sm text-rp-silver"><span style={{ color: m.color }}>◆</span>{o}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  <VsPill who="مقابل Odoo" rating={String(m.vsOdoo)} />
                  <VsPill who="مقابل SAP" rating={String(m.vsSAP)} />
                  <VsPill who="مقابل Dynamics" rating={String(m.vsDynamics)} />
                </div>
                <p className="mt-4 rounded-xl border-r-[3px] bg-rp-gold/10 px-4 py-3 text-sm text-rp-gold-bright" style={{ borderColor: m.color }}>✦ {m.unique}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <PhaseCapabilityBand
        id="capabilities"
        eyebrow="قدرات النظام"
        title="11% من المنظومة."
        titleEm="قنوات رقمية جاهزة."
        summary={PHASE2_CAPABILITY.summary}
        pillars={PHASE2_CAPABILITY.pillars}
      />

      <section id="scope" className="deck-section">
        <SectionHeader eyebrow="مصفوفة القدرات" title="83 مسار API." titleEm="11% من المنظومة." />
        <div className="mt-10 rounded-xl3 border border-rp-gold/30 bg-gradient-to-br from-rp-gold/[0.06] to-rp-bg1/40 p-8">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b-2 border-rp-gold text-[11px] uppercase tracking-[2px] text-rp-gold">
                  <th className="pb-3 text-right">الموديول</th>
                  <th className="pb-3 text-center">مسارات API</th>
                  <th className="pb-3 text-center">التقييم</th>
                  <th className="pb-3 text-center">حصة النظام</th>
                </tr>
              </thead>
              <tbody>
                {PHASE2_DETAILS.map((m) => (
                  <tr key={m.id} className="border-b border-dashed border-white/[0.06] hover:bg-rp-gold/[0.04]">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{m.icon}</span>
                        <div>
                          <div className="font-bold text-rp-ivory">{m.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center font-mono text-rp-silver">{m.endpoints}</td>
                    <td className="text-center font-mono font-bold text-rp-gold">{m.score}/10</td>
                    <td className="text-center font-mono text-rp-ink">{m.systemShare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-rp-gold pt-6">
            <div className="font-display text-2xl font-black text-rp-ivory">المرحلة الثانية — <em className="text-rp-gold not-italic">4 موديولات</em></div>
            <div className="font-display text-5xl font-black text-rp-gold-bright">11<span className="text-2xl text-rp-gold">%</span></div>
          </div>
        </div>
      </section>

      <section id="cta" className="deck-section">
        <div className="rounded-xl3 border border-rp-gold/40 bg-gradient-to-br from-rp-gold/10 to-rp-bg1/40 px-10 py-16 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-rp-emerald/40 bg-rp-emerald/10 px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rp-emerald" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-[2px] text-rp-emerald">4 موديولات مبنية · جاهزة للتفعيل</span>
          </div>
          <h2 className="font-display text-[clamp(28px,4vw,42px)] font-black text-rp-gold-bright">
            بعد المرحلة الأولى — <em className="text-rp-gold not-italic">القنوات الرقمية تُفعَّل.</em>
          </h2>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { l: "النطاق", v: "4 موديولات" },
              { l: "مسارات API", v: "83" },
              { l: "النافذة", v: "30 يوم" },
              { l: "التراكم", v: "68%" },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-[10px] uppercase tracking-[3px] text-rp-ink">{s.l}</div>
                <div className="mt-1 font-display text-xl font-black text-rp-gold">{s.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/presentation/phase-1" className="btn-ghost inline-flex">← المرحلة الأولى</Link>
            <Link href="/presentation/roadmap" className="btn-primary inline-flex">الخارطة الكاملة</Link>
            <Link href="/presentation/phase-3" className="btn-ghost inline-flex">المرحلة الثالثة →</Link>
          </div>
        </div>
      </section>

      <DeckFooter meta="4 موديولات · 83 مسار · 30 يوم · المرحلة الثانية · 2026" />
    </>
  );
}
