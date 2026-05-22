"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, Globe, Layers, Map, Server, Shield, Activity } from "lucide-react";

const DECKS = [
  {
    href: "/presentation/roadmap",
    icon: Map,
    tag: "الخارطة الاستراتيجية",
    title: "الخارطة الاستراتيجية",
    titleEm: "18 موديول · 4 مراحل",
    description: "نظام مُكتمل، مُختبَر، ويعمل الآن على السيرفر — جاهز للنشر على 4 مراحل تشغيل سلس.",
    stats: ["18 موديول جاهز", "727 مسار يعمل", "4 أشهر نشر"],
    status: "جاهز",
  },
  {
    href: "/presentation/phase-1",
    icon: Layers,
    tag: "المرحلة الأولى — العمود الفقري",
    title: "المرحلة الأولى",
    titleEm: "العمود الفقري",
    description: "HR + مخازن + مبيعات + مالية + تصنيع + مشتريات — 413 مسار API مُختبَر وجاهز للتركيب.",
    stats: ["6 موديولات جاهزة", "413 مسار يعمل", "30 يوم تركيب"],
    status: "جاهز",
  },
  {
    href: "/presentation/phase-2",
    icon: Globe,
    tag: "المرحلة الثانية — القنوات الرقمية",
    title: "المرحلة الثانية",
    titleEm: "القنوات الرقمية",
    description: "CRM + متجر إلكتروني + لوجستيات + تسويق — كل الموديولات مبنية ومُختبَرة.",
    stats: ["4 موديولات جاهزة", "83 مسار يعمل", "30 يوم تركيب"],
    status: "جاهز",
  },
  {
    href: "/presentation/phase-3",
    icon: Shield,
    tag: "المرحلة الثالثة — الحوكمة",
    title: "المرحلة الثالثة",
    titleEm: "الحوكمة والتميّز",
    description: "IT Governance + صيانة + إنتاجية + إيجار — Blockchain + Voice Commands مُفعَّلة.",
    stats: ["4 موديولات جاهزة", "48 مسار يعمل", "30 يوم تركيب"],
    status: "جاهز",
  },
  {
    href: "/presentation/phase-4",
    icon: CheckCircle,
    tag: "المرحلة الرابعة — الإتمام",
    title: "المرحلة الرابعة",
    titleEm: "التكامل النهائي",
    description: "موقع + خدمة عملاء + إعدادات + استبيانات — المنظومة الكاملة مُختبَرة بنسبة 100%.",
    stats: ["4 موديولات جاهزة", "55 مسار يعمل", "30 يوم تركيب"],
    status: "جاهز",
  },
  {
    href: "/presentation/tech",
    icon: Server,
    tag: "البنية التقنية",
    title: "البنية التقنية",
    titleEm: "جاهز للإنتاج",
    description: "FastAPI + PostgreSQL + Redis + Docker — 13 حاوية تعمل، 766+ اختبار ناجح، أمان متعدد الطبقات.",
    stats: ["727 مسار يعمل", "240+ جدول", "13 حاوية تعمل"],
    status: "يعمل",
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-rp-bg0">
        <div className="absolute left-[-10%] top-[-10%] h-[40%] w-[40%] rounded-full bg-rp-gold/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-rp-emerald/5 blur-[120px]" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-8 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-8"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-rp-gold/30 bg-rp-gold/[0.08] font-display text-4xl font-black text-rp-gold-bright">
            RP
          </div>
          <div className="absolute -inset-4 -z-10 rounded-full bg-rp-gold/5 blur-2xl" />
        </motion.div>

        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-[12px] text-rp-gold opacity-80">2026 | Royal Palace ERP</p>
          <div className="h-px w-24 bg-gradient-to-r from-rp-gold to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-rp-emerald/40 bg-rp-emerald/10 px-4 py-2"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rp-emerald opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rp-emerald" />
          </span>
          <span className="font-mono text-[11px] font-bold tracking-[2px] text-rp-emerald">
            النظام يعمل · 18/18 موديول جاهز
          </span>
        </motion.div>

        <h1 className="mt-8 font-display text-[clamp(48px,10vw,110px)] font-black leading-[0.9] tracking-tighter">
          <span className="gold-gradient-text block">جاهز للإنتاج</span>
          <span className="block text-rp-ivory">· 2026</span>
        </h1>

        <p className="mt-8 max-w-2xl text-xl font-medium leading-relaxed text-rp-silver/90">
          منظومة <strong className="text-rp-gold-bright">Royal Palace ERP</strong> مكتملة الآن — 18 موديول مبني، 727 مسار API مُختبَر،
          ونشر تدريجي محسوب على <strong className="text-rp-gold-bright">4 مراحل</strong> لضمان انتقال آمن وبلا توقف عمل.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { v: "18/18", l: "موديولات مبنية" },
            { v: "727", l: "مسارات تعمل" },
            { v: "766+", l: "اختبار ناجح" },
            { v: "v1.0", l: "إصدار الإنتاج" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-rp-emerald/20 bg-rp-emerald/[0.04] px-4 py-3">
              <div className="font-mono text-lg font-black text-rp-emerald">{s.v}</div>
              <div className="mt-0.5 text-[10px] tracking-[2px] text-rp-ink">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DECKS.map((deck, i) => (
            <motion.div
              key={deck.href}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
            >
              <Link
                href={deck.href}
                className="group card-surface relative flex h-full flex-col overflow-hidden p-8 transition duration-500 hover:-translate-y-2 hover:border-rp-gold/40 hover:shadow-gold"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-transparent via-rp-gold to-transparent opacity-0 transition-opacity group-hover:opacity-60" />

                <div className="mb-6 flex items-start justify-between gap-3">
                  <deck.icon className="h-10 w-10 shrink-0 text-rp-gold transition-transform duration-500 group-hover:scale-110" strokeWidth={1.2} />
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-rp-emerald/40 bg-rp-emerald/10 px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rp-emerald" />
                    <span className="font-mono text-[9px] font-bold tracking-[1.5px] text-rp-emerald">{deck.status}</span>
                  </div>
                </div>

                <div className="text-[10px] font-bold tracking-[3px] text-rp-gold/70">{deck.tag}</div>
                <h2 className="mt-4 font-display text-3xl font-black leading-tight text-rp-ivory">
                  {deck.title}
                  <span className="mt-2 block text-lg font-bold text-rp-gold-bright opacity-90">{deck.titleEm}</span>
                </h2>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-rp-silver/80">{deck.description}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {deck.stats.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-medium text-rp-gold-bright transition-colors group-hover:border-rp-gold/20 group-hover:bg-rp-gold/5"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-2 text-xs font-black tracking-[2px] text-rp-gold transition-all group-hover:gap-4 group-hover:text-rp-gold-bright">
                  ادخل العرض
                  <ArrowLeft className="h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 flex flex-col items-center gap-4 text-center">
          <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[5px] text-rp-ink">
            <Activity className="h-3 w-3 text-rp-emerald" />
            إنتاج · v1.0 · جميع الأنظمة تعمل · 2026
          </div>
        </div>
      </div>
    </main>
  );
}
