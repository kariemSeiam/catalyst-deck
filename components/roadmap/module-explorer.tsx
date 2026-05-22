"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Module, ModuleFilter } from "@/lib/types";
import { filterModules } from "@/lib/data/modules";
import { PhasePill, ScoreBar, VsPill } from "@/components/ui/primitives";
import { ModuleMark } from "@/components/marks";
import { cn } from "@/lib/utils/cn";

const FILTERS: { id: ModuleFilter; label: string; count: number }[] = [
  { id: "all", label: "الكل", count: 18 },
  { id: "ph1", label: "المرحلة الأولى", count: 6 },
  { id: "ph2", label: "المرحلة الثانية", count: 4 },
  { id: "ph3", label: "المرحلة الثالثة", count: 4 },
  { id: "ph4", label: "المرحلة الرابعة", count: 4 },
];

function ModuleCard({ module, index }: { module: Module; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="card-surface group cursor-pointer overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.12]"
      style={{ borderColor: open ? module.color : undefined }}
      onClick={() => setOpen(!open)}
    >
      <div className="h-1 opacity-70 transition group-hover:opacity-100" style={{ background: module.color }} />
      <div className="p-6">
        <div className="flex items-start gap-3.5">
          <div
            className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] shadow-rim"
            style={{ background: `linear-gradient(135deg, ${module.color}, rgba(0,0,0,0.2))` }}
          >
            <ModuleMark id={module.id} size={22} color="rgba(255,255,255,0.92)" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-bold text-rp-ivory">{module.name}</div>
          </div>
          <PhasePill phase={module.phase} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] p-2.5 text-center">
            <div className="text-[10px] tracking-wider text-rp-ink">مسارات API</div>
            <div className="font-mono text-sm font-bold text-rp-ivory">{module.endpoints}</div>
          </div>
          <div className="rounded-[10px] border border-white/[0.06] bg-white/[0.03] p-2.5 text-center">
            <div className="text-[10px] tracking-wider text-rp-ink">التقييم</div>
            <div className="font-mono text-sm font-bold text-rp-gold-bright">{module.score}/10</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex justify-between text-[10px] tracking-wider text-rp-ink">
            <span>التقييم</span>
            <span className="font-mono text-rp-gold">{module.score}/10</span>
          </div>
          <ScoreBar score={module.score} color={module.color} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <VsPill who="مقابل Odoo" rating={String(module.vsOdoo)} />
          <VsPill who="مقابل SAP" rating={String(module.vsSAP)} />
          <VsPill who="مقابل Dynamics" rating={String(module.vsDynamics)} />
        </div>

        <p className="mt-4 border-r-[3px] bg-gradient-to-l from-rp-gold/5 to-transparent py-3 pr-4 text-xs leading-relaxed text-rp-silver" style={{ borderColor: module.color }}>
          ✦ {module.unique}
        </p>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <ul className="mt-4 space-y-1.5 border-t border-dashed border-white/[0.06] pt-4">
                {module.features.map((f) => (
                  <li key={f} className="flex gap-2 text-xs leading-relaxed text-rp-silver">
                    <span className="mt-1.5 text-[8px]" style={{ color: module.color }}>◆</span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="mt-4 w-full border-t border-white/[0.06] py-3 text-[11px] font-bold tracking-label text-rp-gold"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
        >
          {open ? "إخفاء المميزات ▲" : "عرض المميزات ▼"}
        </button>
      </div>
    </motion.article>
  );
}

export function ModuleExplorer() {
  const [filter, setFilter] = useState<ModuleFilter>("all");
  const items = useMemo(() => filterModules(filter), [filter]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-2.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-semibold transition",
              filter === f.id
                ? "border-rp-gold bg-gradient-to-br from-rp-gold to-rp-gold-deep text-rp-bg0"
                : "border-white/[0.06] bg-white/[0.03] text-rp-silver hover:border-rp-gold hover:text-rp-gold-bright"
            )}
          >
            {f.label}
            <span className="rounded-full bg-black/20 px-1.5 py-0.5 font-mono text-[11px]">{f.count}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((m, i) => (
          <ModuleCard key={m.id} module={m} index={i} />
        ))}
      </div>
    </div>
  );
}
