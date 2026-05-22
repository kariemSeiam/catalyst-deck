import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import type { DeckNavLink } from "@/lib/types";

interface DeckNavProps {
  title: string;
  subtitle: string;
  links: DeckNavLink[];
  cta?: { href: string; label: string };
  back?: { href: string; label: string };
}

export function DeckNav({ title, subtitle, links, cta, back }: DeckNavProps) {
  return (
    <nav className="glass-nav">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-8 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rp-gold/25 bg-rp-gold/[0.08] font-display text-xs font-bold text-rp-gold-bright">
            RP
          </div>
          <div className="min-w-0">
            <div className="font-display text-base font-bold text-rp-gold-bright">{title}</div>
            <div className="font-mono text-[10px] uppercase tracking-label text-rp-ink">{subtitle}</div>
          </div>
        </div>

        <div className="hidden flex-wrap gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-[13px] text-rp-silver transition hover:bg-white/[0.03] hover:text-rp-gold-bright"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-3">
          {back && (
            <Link href={back.href} className="btn-ghost !px-4 !py-2 text-xs">
              {back.label}
            </Link>
          )}
          {cta && (
            <a href={cta.href} className={cn("btn-primary !px-5 !py-2.5 text-xs", !back && "")}>
              {cta.label}
            </a>
          )}
        </div>
      </div>
    </nav>
  );
}

export function DeckFooter({ meta }: { meta: string }) {
  return (
    <footer className="mt-16 border-t border-white/[0.06] py-12 text-center text-[11px] tracking-[3px] text-rp-ink">
      مجموعة Royal Palace · تخطيط موارد المؤسسة
      <div className="mt-3 font-mono text-[10px] opacity-60">{meta}</div>
    </footer>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow-label mb-4 inline-flex items-center gap-2.5">
      <span className="h-px w-8 bg-gradient-to-l from-rp-gold/70 to-transparent" />
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  titleEm,
  lede,
}: {
  eyebrow: string;
  title: string;
  titleEm?: string;
  lede?: React.ReactNode;
}) {
  return (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="section-title">
        {title}
        {titleEm && (
          <>
            <br />
            <em className="gold-gradient-text not-italic">{titleEm}</em>
          </>
        )}
      </h2>
      {lede && <p className="mt-5 max-w-3xl text-base leading-[1.9] text-rp-silver">{lede}</p>}
    </>
  );
}
