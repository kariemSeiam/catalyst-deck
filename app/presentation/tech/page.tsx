import Link from "next/link";
import { DeckFooter, DeckNav, SectionHeader } from "@/components/layout/deck-shell";
import { HeroSpread } from "@/components/layout/hero-spread";
import { PhaseCapabilityBand } from "@/components/presentation/phase-capability-band";
import { TECH_CAPABILITY } from "@/lib/data/tech-capability";

const NAV = [
  { href: "#topology", label: "بنية النظام" },
  { href: "#apps", label: "المكونات" },
  { href: "#database", label: "قاعدة البيانات" },
  { href: "#security", label: "الأمان" },
  { href: "#devops", label: "DevOps" },
  { href: "#addons", label: "الإضافات" },
  { href: "#testing", label: "الاختبارات" },
];

const TOPOLOGY_LAYERS = [
  {
    layer: "EDGE",
    color: "#C8A96E",
    nodes: [
      { name: "Nginx", detail: "TLS termination · Rate limiting · Reverse proxy" },
    ],
  },
  {
    layer: "API",
    color: "#4A9B8E",
    nodes: [
      { name: "FastAPI + Uvicorn", detail: "~727 routes · 18 addons · Python 3.12 · :8000" },
      { name: "Celery Worker", detail: "Async background tasks · Redis-backed queue" },
    ],
  },
  {
    layer: "FRONTEND",
    color: "#2E7D9F",
    nodes: [
      { name: "Admin Web (Next.js 14)", detail: "148 pages · JavaScript · RTL/Arabic · :3001" },
      { name: "Store Web (Next.js 14)", detail: "TypeScript + Tailwind · B2C storefront" },
    ],
  },
  {
    layer: "DATA",
    color: "#7B5EA7",
    nodes: [
      { name: "PostgreSQL 16", detail: "240+ tables · asyncpg · SQLAlchemy 2.0" },
      { name: "Redis 7", detail: "Sessions · cache · Celery task queue" },
    ],
  },
  {
    layer: "OBSERVABILITY",
    color: "#5B8C5A",
    nodes: [
      { name: "Prometheus + Grafana", detail: "Metrics collection · Live dashboards · Alerting" },
    ],
  },
];

const APPS = [
  {
    name: "API",
    icon: "⚡",
    color: "#4A9B8E",
    stack: "FastAPI · Python 3.12",
    facts: ["18 addons", "~727 routes", "SQLAlchemy 2.0 async", "asyncpg", "Alembic migrations", "Celery tasks"],
  },
  {
    name: "Admin Web",
    icon: "🖥",
    color: "#C8A96E",
    stack: "Next.js 14 · JavaScript",
    facts: ["148 pages", "RTL / Arabic UI", "JWT auth", "Dark theme", "Arabic i18n", "Multi-factory RBAC"],
  },
  {
    name: "Store Web",
    icon: "🛍",
    color: "#9B4F8E",
    stack: "Next.js 14 · TypeScript + Tailwind",
    facts: ["B2C storefront", "Product catalog", "Live inventory", "Order tracking", "Responsive design"],
  },
  {
    name: "Mobile ERP",
    icon: "📱",
    color: "#E85D26",
    stack: "Expo · React Native",
    facts: ["Manager dashboard", "Approvals & OKRs", "Multi-factory", "Push notifications", "Offline capable"],
  },
  {
    name: "Mobile Store",
    icon: "🛒",
    color: "#D4526E",
    stack: "Expo · React Native",
    facts: ["B2C customer app", "Product browsing", "Cart & checkout", "Order history", "Push notifications"],
  },
  {
    name: "Mobile Worker",
    icon: "🏭",
    color: "#6B5344",
    stack: "Expo · React Native",
    facts: ["Factory floor app", "Barcode scanning", "Work orders", "Attendance punch", "ESS portal"],
  },
];

const DB_FACTS = [
  { label: "إجمالي الجداول", value: "240+", note: "مقدّر من جميع الإضافات" },
  { label: "ترحيلات Alembic", value: "42", note: "مصدر الحقيقة الوحيد" },
  { label: "SQL Migration Packs", value: "14+", note: "في infra/scripts/" },
  { label: "ORM", value: "SQLAlchemy 2.0", note: "select() + session.execute()" },
  { label: "Driver", value: "asyncpg", note: "أداء عالٍ، غير متزامن" },
  { label: "عزل المصانع", value: "factory_id FK", note: "على كل جدول أعمال" },
];

const SECURITY_ITEMS = [
  { icon: "🔑", title: "JWT Bearer Token", detail: "على جميع المسارات ما عدا /health* و/" },
  { icon: "🏛", title: "ثلاثة مستويات مصادقة", detail: "superuser · admin_role · factory_scoped" },
  { icon: "🏭", title: "عزل المصانع هيكلياً", detail: "المستخدم المحدد لمصنع لا يستطيع رؤية بيانات مصنع آخر — هيكلي وليس منطقياً" },
  { icon: "🔒", title: "منافذ Docker مقيّدة", detail: "جميع المنافذ مربوطة بـ 127.0.0.1 — لا كشف خارجي" },
  { icon: "🌐", title: "Nginx TLS + Rate Limiting", detail: "إنهاء TLS + حماية DDoS على مستوى Nginx" },
  { icon: "⚙", title: "RBAC — 80+ صلاحية", detail: "صلاحيات دقيقة على مستوى الصف والموديول" },
  { icon: "👥", title: "Maker-Checker (4-eyes)", detail: "العمليات الحساسة تتطلب موافق ثانٍ — مدمج في الكود" },
  { icon: "🔗", title: "Blockchain Audit Trail", detail: "سلسلة تجزئة SHA-256 على أوامر التصنيع — غير قابلة للتعديل" },
];

const DEVOPS_ITEMS = [
  { icon: "🐳", title: "13 Docker Container", detail: "Compose stack — API · Nginx · PostgreSQL · Redis · Celery · Grafana + أكثر" },
  { icon: "🔄", title: "Docker Compose", detail: "بيئة موحدة للتطوير والإنتاج" },
  { icon: "🌐", title: "Nginx Reverse Proxy", detail: "إدارة مركزية للمسارات + TLS termination" },
  { icon: "🔐", title: "Let's Encrypt SSL", detail: "تجديد تلقائي — لا انتهاء يدوي" },
  { icon: "📊", title: "Prometheus + Grafana", detail: "مراقبة لحظية — لوحات قيادة + تنبيهات" },
  { icon: "💾", title: "نسخ احتياطية يومية", detail: "PostgreSQL dump + تشفير + اختبار استعادة شهري" },
  { icon: "⚡", title: "Celery Async Tasks", detail: "مهام الخلفية — بريد، تقارير، جدولة" },
];

const ADDON_STEPS = [
  { step: "1", text: "أنشئ مجلداً في apps/api/src/addons/<name>/" },
  { step: "2", text: "أضف manifest.json — الاسم، التبعيات، السايدبار، الصلاحيات" },
  { step: "3", text: "أضف models/ + schemas/ + routers/ + services/" },
  { step: "4", text: "loader.py يكتشف الإضافة تلقائياً عند التشغيل" },
  { step: "5", text: "registry.mount_to_app() يُركِّب الراوترات تحت /api/v1" },
];

export default function TechPage() {
  return (
    <>
      <DeckNav
        title="2026 | Royal Palace ERP"
        subtitle="البنية التقنية"
        links={NAV}
        back={{ href: "/", label: "← جميع العروض" }}
      />

      <HeroSpread
        eyebrow="البنية · عرض CTO"
        title="البنية التقنية"
        tagline="العرض التقني — بنية قابلة للتوسع بلا سقف"
        stats={[
          { label: "حاويات Docker", value: "13" },
          { label: "مسارات API", value: "~727" },
          { label: "جداول DB", value: "240+" },
          { label: "سطور اختبار", value: "8,926" },
          { label: "اختبارات آلية", value: "766+" },
          { label: "إصدار Python", value: "3.12" },
        ]}
        actions={[
          { href: "#topology", label: "استكشف البنية ←", variant: "primary" },
          { href: "/presentation/roadmap", label: "الخارطة الكاملة", variant: "ghost", internal: true },
        ]}
      />

      <PhaseCapabilityBand
        id="capabilities"
        eyebrow="قدرات النظام"
        title="بنية جاهزة للإنتاج."
        titleEm="727 مسار · 766+ اختبار."
        summary={TECH_CAPABILITY.summary}
        pillars={TECH_CAPABILITY.pillars}
      />

      <section id="topology" className="deck-section">
        <SectionHeader eyebrow="بنية النظام" title="طبولوجيا النظام" titleEm="من الحافة حتى قاعدة البيانات." />
        <div className="mt-10 space-y-3">
          {TOPOLOGY_LAYERS.map((layer) => (
            <div key={layer.layer} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-l from-transparent" style={{ background: `linear-gradient(to left, transparent, ${layer.color}44)` }} />
                <span className="font-mono text-[10px] font-bold tracking-[4px]" style={{ color: layer.color }}>{layer.layer}</span>
                <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, ${layer.color}44)` }} />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {layer.nodes.map((node) => (
                  <div key={node.name} className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-black/20 p-4">
                    <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full" style={{ background: layer.color }} />
                    <div>
                      <div className="font-mono text-sm font-bold text-rp-ivory">{node.name}</div>
                      <div className="mt-1 text-xs text-rp-silver">{node.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="apps" className="deck-section">
        <SectionHeader eyebrow="التطبيقات الستة" title="ست تطبيقات." titleEm="منظومة متكاملة." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {APPS.map((app) => (
            <article key={app.name} className="card-surface overflow-hidden" style={{ borderColor: `${app.color}33` }}>
              <div className="h-1" style={{ background: app.color }} />
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{app.icon}</span>
                  <div>
                    <div className="font-display text-xl font-black text-rp-ivory">{app.name}</div>
                    <div className="font-mono text-[10px] tracking-wide" style={{ color: app.color }}>{app.stack}</div>
                  </div>
                </div>
                <ul className="mt-5 space-y-1.5">
                  {app.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-rp-silver">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: app.color }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="database" className="deck-section">
        <SectionHeader eyebrow="بنية قاعدة البيانات" title="PostgreSQL 16." titleEm="240+ جدول · SQLAlchemy 2.0." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {DB_FACTS.map((f) => (
            <div key={f.label} className="card-surface p-6">
              <div className="text-[10px] uppercase tracking-[2px] text-rp-ink">{f.label}</div>
              <div className="mt-2 font-mono text-2xl font-bold text-rp-gold-bright">{f.value}</div>
              <div className="mt-1 text-xs text-rp-silver">{f.note}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-rp-gold/30 bg-rp-gold/5 p-6">
          <h3 className="mb-4 font-display text-lg font-bold text-rp-gold-bright">مبادئ قاعدة البيانات</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Alembic هو مصدر الحقيقة الوحيد — لا create_all() أو ensure_tables()",
              "كل جدول أعمال يحمل factory_id FK — العزل هيكلي",
              "SQLAlchemy 2.0 style: select() + session.execute() فقط",
              "asyncpg لأداء عالٍ ومعالجة غير متزامنة",
              "14+ migration pack في infra/scripts/ — مرقّمة ومرتّبة",
              "لا cross-factory data لمستخدم factory_scoped — مستحيل هيكلياً",
            ].map((p) => (
              <li key={p} className="flex gap-2 text-sm text-rp-silver">
                <span className="mt-0.5 h-4 w-4 shrink-0 text-rp-gold">◆</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="security" className="deck-section">
        <SectionHeader eyebrow="بنية الأمان" title="أمان متعدد الطبقات." titleEm="Blockchain + RBAC + 4-eyes." />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SECURITY_ITEMS.map((item) => (
            <article key={item.title} className="card-surface p-6">
              <div className="flex items-start gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <h3 className="font-bold text-rp-ivory">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-rp-silver">{item.detail}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border-2 border-rp-gold/40 bg-gradient-to-br from-rp-gold/10 to-rp-bg1/30 p-6 text-center">
          <p className="font-display text-xl font-black text-rp-gold-bright">
            Blockchain SHA-256 Audit Trail — لا يوجد في Odoo · SAP فقط في Beta
          </p>
          <p className="mt-2 text-sm text-rp-silver">
            كل أمر تصنيع حساس يُسجَّل في سلسلة تجزئة غير قابلة للتعديل — أعلى مستوى ثقة للمراجعين والجهات التنظيمية.
          </p>
        </div>
      </section>

      <section id="devops" className="deck-section">
        <SectionHeader eyebrow="البنية التحتية و DevOps" title="13 حاوية Docker." titleEm="نشر يومي · مراقبة 24/7." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {DEVOPS_ITEMS.map((item) => (
            <article key={item.title} className="card-surface p-6">
              <span className="text-2xl">{item.icon}</span>
              <h3 className="mt-3 font-bold text-rp-ivory">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-rp-silver">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="addons" className="deck-section">
        <SectionHeader eyebrow="بنية الإضافات" title="18 إضافة." titleEm="قابلة للتوسع بلا تعديل في القلب." />
        <div className="mt-10 rounded-2xl border border-rp-gold/30 bg-gradient-to-br from-rp-gold/5 to-rp-bg1/40 p-8">
          <p className="border-r-[3px] border-rp-gold pr-5 text-sm leading-[1.9] text-rp-silver">
            كل نطاق عمل هو <strong className="text-rp-ivory">إضافة مستقلة</strong> في{" "}
            <code className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-rp-gold-bright text-xs">apps/api/src/addons/&lt;name&gt;/</code>.
            المُحمِّل يكتشفها تلقائياً عند التشغيل — لا تسجيل يدوي، لا تعديل في القلب.
          </p>
          <div className="mt-8">
            <h4 className="mb-4 text-[11px] font-bold uppercase tracking-[3px] text-rp-gold">إضافة نطاق جديد — 5 خطوات</h4>
            <div className="space-y-3">
              {ADDON_STEPS.map((s) => (
                <div key={s.step} className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-black/20 p-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rp-gold/20 font-mono text-sm font-bold text-rp-gold">{s.step}</div>
                  <p className="text-sm text-rp-silver">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 rounded-xl border border-white/[0.06] bg-black/20 p-5">
            <div className="font-mono text-[11px] text-rp-ink">هيكل الإضافة</div>
            <pre className="mt-3 font-mono text-xs leading-[1.8] text-rp-silver">{`addons/<name>/
├── manifest.json   # name, dependencies, sidebar config, permissions
├── models/         # SQLAlchemy models
├── schemas/        # Pydantic schemas
├── routers/        # FastAPI routers (thin, delegate to services)
└── services/       # Business logic`}</pre>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { label: "الإضافات النشطة", value: "18" },
            { label: "اكتشاف تلقائي", value: "manifest.json" },
            { label: "المسار", value: "/api/v1" },
          ].map((f) => (
            <div key={f.label} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 text-center">
              <div className="text-[10px] uppercase tracking-[2px] text-rp-ink">{f.label}</div>
              <div className="mt-2 font-mono text-xl font-bold text-rp-gold-bright">{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="testing" className="deck-section">
        <SectionHeader eyebrow="تغطية الاختبارات" title="766+ اختبار آلي." titleEm="8,926 سطر اختبار." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "اختبار آلي", value: "766+", sub: "pytest" },
            { label: "أسطر اختبار", value: "8,926", sub: "test lines" },
            { label: "ملفات اختبار", value: "38", sub: "test files" },
            { label: "Commits Git", value: "221", sub: "تاريخ تراكمي" },
          ].map((s) => (
            <div key={s.label} className="card-surface p-6 text-center">
              <div className="text-[10px] uppercase tracking-[2px] text-rp-ink">{s.label}</div>
              <div className="mt-2 font-display text-4xl font-black text-rp-gold-bright">{s.value}</div>
              <div className="mt-1 font-mono text-xs text-rp-ink">{s.sub}</div>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-rp-gold/30 bg-rp-gold/5 p-6">
          <h3 className="mb-4 font-display text-lg font-bold text-rp-gold-bright">نهج الاختبار</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "اختبارات طبقة الخدمة — منطق عمل كامل",
              "اختبارات تكامل — مسارات حرجة من الطلب حتى DB",
              "pytest مع fixtures لبيانات اختبار معزولة",
              "221 git commit — تاريخ تطوير تراكمي موثّق",
              "لا mock على DB — اختبارات تكامل حقيقية",
              "CI قابل للتطبيق — كل اختبار محدد ومعزول",
            ].map((p) => (
              <li key={p} className="flex gap-2 text-sm text-rp-silver">
                <span className="mt-0.5 text-rp-gold">◆</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="deck-section">
        <div className="rounded-xl3 border border-rp-gold/30 bg-gradient-to-br from-rp-gold/[0.06] to-rp-bg1/40 px-10 py-16 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[8px] text-rp-gold">جاهز للإنتاج</p>
          <h2 className="mt-6 font-display text-[clamp(28px,4vw,42px)] font-black text-rp-gold-bright">
            جاهزون للبدء الفوري
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-rp-silver">
            البنية التقنية مُختبَرة ومُنشرة على الخادم — 13 حاوية، 766+ اختبار آلي، أمان متعدد الطبقات.
          </p>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { l: "إطار API", v: "FastAPI" },
              { l: "قاعدة البيانات", v: "PostgreSQL 16" },
              { l: "التخزين المؤقت", v: "Redis 7" },
              { l: "الحاويات", v: "13 Docker" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-rp-gold/20 bg-rp-gold/5 p-4">
                <div className="text-[10px] uppercase tracking-[2px] text-rp-ink">{s.l}</div>
                <div className="mt-1 font-mono text-base font-bold text-rp-gold">{s.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/presentation/phase-4" className="btn-ghost inline-flex">← المرحلة الرابعة</Link>
            <Link href="/presentation/roadmap" className="btn-primary inline-flex">الخارطة الكاملة</Link>
          </div>
        </div>
      </section>

      <DeckFooter meta="FastAPI · PostgreSQL 16 · Redis 7 · 13 Docker Containers · 766+ Tests · 2026" />
    </>
  );
}
