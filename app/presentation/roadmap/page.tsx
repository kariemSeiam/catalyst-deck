import { DeckFooter, DeckNav, SectionHeader } from "@/components/layout/deck-shell";
import { HeroSpread } from "@/components/layout/hero-spread";
import { ModuleExplorer } from "@/components/roadmap/module-explorer";
import { PhaseTimeline } from "@/components/roadmap/phase-timeline";
import { NamedMark } from "@/components/marks";
import { ADVANTAGES, COMPARISON_ROWS, HERO_STATS, KPI_BAND } from "@/lib/data/comparisons";
import { IMPACT_BAND } from "@/lib/data/phases";
import Link from "next/link";

const NAV = [
  { href: "#overview", label: "نظرة عامة" },
  { href: "#modules", label: "الموديولات" },
  { href: "#phases", label: "المراحل" },
  { href: "#impact", label: "الأثر" },
  { href: "#vs", label: "المقارنة" },
];

export default function RoadmapPage() {
  return (
    <>
      <DeckNav
        title="2026 | Royal Palace ERP"
        subtitle="الخارطة الاستراتيجية"
        links={NAV}
        cta={{ href: "#cta", label: "ابدأ الآن →" }}
        back={{ href: "/", label: "← جميع العروض" }}
      />

      <HeroSpread
        eyebrow="مؤسسي · متعدد المصانع · إنتاج"
        title="الخارطة الاستراتيجية"
        tagline="خارطة نشر المنظومة المكتملة"
        stats={[
          { label: "النظام", value: "جاهز" },
          { label: "مدة النشر", value: "4 أشهر" },
          { label: "التكلفة", value: "300k جنيه" },
          { label: "الدفع", value: "25% / مرحلة" },
          { label: "موديولات مبنية", value: "18 / 18" },
          { label: "اختبار ناجح", value: "766+" },
        ]}
        actions={[
          { href: "#phases", label: "استكشف الخارطة ←", variant: "primary" },
          { href: "/presentation/phase-1", label: "عرض المرحلة الأولى", variant: "ghost", internal: true },
        ]}
      />

      <section id="overview" className="deck-section">
        <SectionHeader
          eyebrow="نظرة تنفيذية · جاهز للإنتاج"
          title="منظومة مكتملة. تعمل الآن."
          titleEm="تنتظر النشر فقط."
          lede={
            <>
              نظام <strong className="text-rp-gold-bright">Royal Palace ERP</strong> مبني بالكامل على{" "}
              <strong className="text-rp-gold-bright">FastAPI + PostgreSQL</strong> — 18 موديول جاهز،
              727 مسار API مُختبَر، 3 تطبيقات موبايل مكتملة، و 766+ اختبار آلي ناجح. النشر التدريجي على
              <strong className="text-rp-gold-bright"> 4 مراحل</strong> هدفه ضمان انتقال آمن وتدريب مكتمل لكل فريق — وليس بناءً من الصفر.
            </>
          }
        />
        <div className="mt-10 grid overflow-hidden rounded-xl2 border border-white/[0.06] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {KPI_BAND.map((k) => (
            <div key={k.label} className="border-white/[0.06] bg-rp-bg1 p-7 text-center transition hover:bg-rp-bg2 [&:not(:last-child)]:border-l">
              <span className="flex justify-center text-rp-gold opacity-60">
                <NamedMark name={k.icon} size={20} />
              </span>
              <div className="mt-2 font-display text-3xl font-black text-rp-gold">{k.value}</div>
              <div className="mt-1.5 text-[11px] uppercase tracking-[2px] text-rp-ink">{k.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="modules" className="deck-section">
        <SectionHeader
          eyebrow="الـ 18 موديول"
          title="كل موديول. كل تفصيلة."
          titleEm="كل قيمة."
          lede="استعراض شامل — اضغط على أي بطاقة للتوسعة."
        />
        <div className="mt-14">
          <ModuleExplorer />
        </div>
      </section>

      <section id="phases" className="deck-section">
        <SectionHeader
          eyebrow="خارطة النشر"
          title="أربع مراحل نشر."
          titleEm="أربع نقلات نوعية."
          lede="كل مرحلة = نافذة تفعيل 30 يوماً لموديولات مبنية ومُختبَرة — الكود جاهز، الاختبارات ناجحة."
        />
        <div className="mt-14">
          <PhaseTimeline />
        </div>
      </section>

      <section id="impact" className="deck-section">
        <SectionHeader
          eyebrow="هندسة القيمة"
          title="أربع مراحل."
          titleEm="727 مسار API."
          lede={
            <>
              <strong className="text-rp-gold-bright">57% من قدرات النظام</strong> تُفعَّل في المرحلة الأولى وحدها.
            </>
          }
        />
        <div className="mt-10 rounded-xl3 border border-rp-gold/30 bg-gradient-to-br from-rp-gold/[0.06] to-rp-bg1/40 p-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_BAND.map((p) => (
              <div key={p.phase} className="rounded-[14px] border border-white/[0.06] bg-rp-bg1 p-5 text-center" style={{ borderTopColor: p.accent, borderTopWidth: 3 }}>
                <div className="text-[10px] font-bold uppercase tracking-[2px]" style={{ color: p.accent }}>{p.phase}</div>
                <div className="mt-2 text-[11px] text-rp-ink">{p.subtitle}</div>
                <div className="mt-3 font-display text-3xl font-black text-rp-ivory">{p.endpoints}<span className="text-sm text-rp-gold"> مسار</span></div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t-2 border-rp-gold pt-6">
            <div className="font-display text-2xl font-black text-rp-silver">المنظومة الكاملة — <em className="text-rp-gold not-italic">18 موديول</em></div>
            <div className="font-display text-5xl font-black text-rp-gold-bright">100%</div>
          </div>
        </div>
      </section>

      <section id="vs" className="deck-section">
        <SectionHeader eyebrow="موقع السوق" title="أين نقف من المنافسين" titleEm="العالميين؟" />
        <div className="mt-10 overflow-hidden rounded-xl2 border border-white/[0.06]">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-rp-bg2 text-[11px] uppercase tracking-[2px] text-rp-gold">
                <th className="p-4 text-right">المعيار</th>
                <th className="bg-gradient-to-br from-rp-gold to-rp-gold-deep p-4 text-rp-bg0">Royal Palace</th>
                <th className="p-4">Odoo</th>
                <th className="p-4">SAP B1</th>
                <th className="p-4">Dynamics</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.criterion} className="border-t border-white/[0.06] hover:bg-rp-gold/[0.03]">
                  <td className="p-4 text-rp-silver">{row.criterion}</td>
                  <td className="bg-rp-gold/5 p-4 font-bold text-rp-gold-bright">{row.us}</td>
                  <td className="p-4 text-rp-silver">{row.odoo}</td>
                  <td className="p-4 text-rp-silver">{row.sap}</td>
                  <td className="p-4 text-rp-silver">{row.dynamics}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="deck-section">
        <SectionHeader eyebrow="لماذا Royal Palace" title="ست ميزات" titleEm="لا يقدمها سواه." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ADVANTAGES.map((a) => (
            <article key={a.title} className="card-surface p-7 transition hover:-translate-y-1 hover:border-rp-gold/30">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-rp-gold/30 bg-rp-gold/10 text-rp-gold">
                <NamedMark name={a.icon} size={20} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-rp-gold-bright">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-rp-silver">{a.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cta" className="deck-section">
        <div className="rounded-xl3 border border-rp-gold/30 bg-gradient-to-br from-rp-gold/[0.06] to-rp-bg1/40 px-10 py-16 text-center">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-rp-emerald/40 bg-rp-emerald/10 px-4 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-rp-emerald" />
            <span className="font-mono text-[10px] font-bold tracking-label text-rp-emerald">النظام مبني · بانتظار النشر</span>
          </div>
          <h2 className="font-display text-[clamp(28px,4vw,42px)] font-black text-rp-gold-bright">
            النظام جاهز — <em className="text-rp-gold not-italic">المرحلة الأولى تُركَّب فور التوقيع.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-rp-silver">18 موديول مبني · 766+ اختبار ناجح · قيمة مُحققة في كل مرحلة.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/presentation/phase-1" className="btn-primary">عرض المرحلة الأولى ←</Link>
            <a href="#modules" className="btn-ghost">استكشاف الموديولات</a>
          </div>
          <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-dashed border-rp-gold/30 pt-8 sm:grid-cols-4">
            {[
              { v: "6", l: "موديول — المرحلة الأولى" },
              { v: "18", l: "موديول — كامل" },
              { v: "30", l: "يوم — المرحلة الأولى" },
              { v: "300k", l: "التكلفة الإجمالية" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl font-black text-rp-gold">{s.v}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[2px] text-rp-ink">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DeckFooter meta="18 موديول · 727 مسار · 4 أشهر · 300k جنيه · 2026" />
    </>
  );
}
