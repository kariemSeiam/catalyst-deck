"use client";

/**
 * HeroSpread — the canonical first section of every deck.
 *
 * Editorial rules:
 * - One promise. One numeral. Three stats max.
 * - No bullets. No paragraphs.
 * - Type carries everything.
 */

import Link from "next/link";
import { useReducedMotion, motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

export interface HeroStat {
  value: string;
  label: string;
}

export interface HeroAction {
  href: string;
  label: string;
  variant: "primary" | "ghost";
  /** Use next/link for internal routes */
  internal?: boolean;
}

export interface HeroSpreadProps {
  /** Tracked-uppercase string, rendered in gold mono */
  eyebrow: string;
  /** Large display title — gold gradient */
  title: string;
  /** Arabic tagline, below the divider */
  tagline: string;
  /** Up to 6 stats rendered in a grid */
  stats?: HeroStat[];
  /** Up to 2 CTAs */
  actions?: HeroAction[];
  className?: string;
}

const fadeItem = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] },
  }),
};

export function HeroSpread({
  eyebrow,
  title,
  tagline,
  stats = [],
  actions = [],
  className,
}: HeroSpreadProps) {
  const reduced = useReducedMotion();

  return (
    <header
      className={cn(
        "relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center",
        className
      )}
    >
      {/* Ambient light — soft, no muddy blur stacks */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_700px_420px_at_center,rgba(200,169,110,0.08),transparent_65%)]" />

        {!reduced && (
          <>
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.03, 0.06, 0.03],
              }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-[8%] -top-[15%] h-[55%] w-[55%] rounded-full bg-rp-gold/10 blur-[100px]"
            />
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.02, 0.05, 0.02],
              }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
              className="absolute -bottom-[15%] -right-[8%] h-[55%] w-[55%] rounded-full bg-rp-emerald/8 blur-[100px]"
            />
          </>
        )}
      </div>

      {/* Monogram */}
      <motion.div
        className="relative mb-8"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={-0.1}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-rp-gold/30 bg-rp-gold/[0.08] font-display text-4xl font-black text-rp-gold-bright">
          RP
        </div>
      </motion.div>

      {/* Live System Badge */}
      <motion.div
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={-0.08}
        className="relative mb-5 inline-flex items-center gap-2 rounded-full border border-rp-emerald/30 bg-rp-emerald/[0.06] px-3.5 py-1.5"
      >
        <span className="h-2 w-2 rounded-full bg-rp-emerald ring-2 ring-rp-emerald/25" />
        <span className="font-mono text-[10px] font-medium tracking-label text-rp-emerald">
          النظام يعمل · إصدار v1.0
        </span>
      </motion.div>

      {/* Brand eyebrow */}
      <motion.p
        className="eyebrow-label relative mb-6 opacity-90"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={-0.05}
      >
        2026 | Royal Palace ERP
      </motion.p>

      {/* Title */}
      <motion.h1
        className="relative font-display text-[clamp(44px,9vw,96px)] font-bold leading-[1.05] tracking-tight gold-gradient-text"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={0}
      >
        {title}
      </motion.h1>

      {/* Tagline */}
      <motion.p
        className="relative mt-5 max-w-3xl text-[clamp(20px,3vw,32px)] font-medium leading-snug text-rp-ivory"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={0.1}
      >
        {tagline}
      </motion.p>

      {/* Divider */}
      <motion.div
        className="relative my-8 flex items-center gap-4"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={0.18}
      >
        <div className="h-px w-14 bg-gradient-to-r from-transparent to-rp-gold/60" />
        <div className="h-1.5 w-1.5 rotate-45 bg-rp-gold/80" />
        <div className="h-px w-14 bg-gradient-to-l from-transparent to-rp-gold/60" />
      </motion.div>

      {/* Deck eyebrow */}
      <motion.p
        className="eyebrow-label relative text-rp-ink opacity-80"
        variants={fadeItem}
        initial={reduced ? "show" : "hidden"}
        animate="show"
        custom={0.24}
      >
        {eyebrow}
      </motion.p>

      {/* Stats grid */}
      {stats.length > 0 && (
        <motion.div
          className="relative mt-14 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          variants={fadeItem}
          initial={reduced ? "show" : "hidden"}
          animate="show"
          custom={0.32}
        >
          {stats.map((s) => (
            <div key={s.label} className="stat-cell text-center">
              <div className="font-display text-[clamp(28px,4vw,36px)] font-bold text-rp-gold-bright">
                {s.value}
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-label text-rp-ink">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* Actions */}
      {actions.length > 0 && (
        <motion.div
          className="relative mt-12 flex flex-wrap justify-center gap-3"
          variants={fadeItem}
          initial={reduced ? "show" : "hidden"}
          animate="show"
          custom={0.42}
        >
          {actions.map((a) =>
            a.internal ? (
              <Link
                key={a.href}
                href={a.href}
                className={a.variant === "primary" ? "btn-primary" : "btn-ghost"}
              >
                {a.label}
              </Link>
            ) : (
              <a
                key={a.href}
                href={a.href}
                className={a.variant === "primary" ? "btn-primary" : "btn-ghost"}
              >
                {a.label}
              </a>
            )
          )}
        </motion.div>
      )}
    </header>
  );
}
