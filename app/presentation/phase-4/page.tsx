import Link from "next/link";
import { DeckFooter, DeckNav, SectionHeader } from "@/components/layout/deck-shell";
import { HeroSpread } from "@/components/layout/hero-spread";
import { PhaseCapabilityBand } from "@/components/presentation/phase-capability-band";
import { VsPill } from "@/components/ui/primitives";
import {
  PHASE4_CAPABILITY,
  PHASE4_COVER_META,
  PHASE4_DETAILS,
  PHASE4_RATIONALE,
} from "@/lib/data/phase4";

const NAV = [
  { href: "#rationale", label: "المنطق" },
  { href: "#modules", label: "الموديولات" },
  { href: "#capabilities", label: "القدرات" },
  { href: "#scope", label: "النطاق" },
  { href: "#cta", label: "الإتمام" },
];

export default function Phase4Page() {
  return (
    <>
      <DeckNav
        title="2026 | Royal Palace ERP"
        subtitle="عرض المرحلة الرابعة"
        links={NAV}
        back={{ href: "/presentation/roadmap", label: "← الخارطة الكاملة" }}
      />

      <HeroSpread
        eyebrow="عرض · الإتمام"
        title="المرحلة الرابعة"
        tagline="العرض التفصيلي للمرحلة الرابعة — التكامل النهائي"
        stats={PHASE4_COVER_META}
        actions={[
          { href: "#modules", label: "استكشف الموديولات ←", variant: "primary" },
          { href: "/presentation/roadmap", label: "الخارطة الكاملة", variant: "ghost", internal: true },
        ]}
      />

      <section id="rationale" className="deck-section">
        <SectionHeader eyebrow="المنطق الاستراتيجي" title="لماذا هذه الأربعة" titleEm="تُتمّ المنظومة؟" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHASE4_RATIONALE.map((c) => (
            <article key={c.title} className="card-surface p-7">
              <span className="text-3xl">{c.icon}</span>
              <h3 className="mt-4 font-display text-lg font-bold text-rp-gold-bright">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-rp-silver">{c.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="modules" className="deck-section">
        <SectionHeader eyebrow="موديولات المرحلة الرابعة" title="أربع موديولات." titleEm="55 مسار API." />
        <div className="mt-10 space-y-7">
          {PHASE4_DETAILS.map((m) => (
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
        title="100% من المنظومة."
        titleEm="الإتمام الكامل."
        summary={PHASE4_CAPABILITY.summary}
        pillars={PHASE4_CAPABILITY.pillars}
      />

      <section id="scope" className="deck-section">
        <SectionHeader eyebrow="مصفوفة القدرات النهائية" title="18/18 موديول." titleEm="منظومة 100% مكتملة." />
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
                {PHASE4_DETAILS.map((m) => (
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
            <div className="font-display text-2xl font-black text-rp-ivory">المرحلة الرابعة — <em className="text-rp-gold not-italic">إتمام المنظومة</em></div>
            <div className="font-display text-5xl font-black text-rp-gold-bright">100<span className="text-2xl text-rp-gold">%</span></div>
          </div>
        </div>
      </section>

      <section id="cta" className="deck-section">
        <div className="rounded-xl3 border border-rp-gold/40 bg-gradient-to-br from-rp-gold/[0.08] to-rp-bg1/40 px-10 py-16 text-center">
          <p className="text-[11px] font-semibold tracking-[8px] text-rp-gold">اكتملت المهمة</p>
          <h2 className="mt-6 font-display text-[clamp(28px,4vw,52px)] font-black text-rp-gold-bright">
            منظومة 100% مكتملة —
            <em className="mt-2 block text-rp-gold not-italic">Royal Palace ERP جاهز للتشغيل الكامل.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-rp-silver">
            18 موديول · 727 مسار API · 3 مصانع · 3 تطبيقات موبايل · Blockchain + Voice Commands — في 4 أشهر.
          </p>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { l: "إجمالي الموديولات", v: "18 / 18" },
              { l: "إجمالي مسارات API", v: "727" },
              { l: "وقت النشر", v: "4 أشهر" },
              { l: "التكلفة الكلية", v: "300k جنيه" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-rp-gold/30 bg-rp-gold/5 p-4">
                <div className="text-[10px] uppercase tracking-[3px] text-rp-ink">{s.l}</div>
                <div className="mt-1 font-display text-xl font-black text-rp-gold">{s.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/presentation/phase-3" className="btn-ghost inline-flex">← المرحلة الثالثة</Link>
            <Link href="/presentation/roadmap" className="btn-primary inline-flex">الخارطة الكاملة</Link>
            <Link href="/presentation/tech" className="btn-ghost inline-flex">البنية التقنية →</Link>
          </div>
        </div>
      </section>

      <DeckFooter meta="18 موديول · 727 مسار · 4 أشهر · 300k جنيه · 2026" />
    </>
  );
}
