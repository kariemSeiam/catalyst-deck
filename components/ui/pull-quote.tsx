/**
 * PullQuote — editorial large-quote block.
 *
 * Use for executive statements, key differentiators, or single
 * impactful claims that deserve full visual weight.
 *
 * Never use for lists. Never use more than once per section.
 */

import { cn } from "@/lib/utils/cn";

export interface PullQuoteProps {
  /** The quote text — Arabic or English, keep under 40 words */
  quote: string;
  /** Name or role attributed to the quote */
  attribution?: string;
  /** Optional sub-label (title, company, date) */
  meta?: string;
  /** Visual variant */
  variant?: "default" | "large" | "centered";
  className?: string;
}

export function PullQuote({
  quote,
  attribution,
  meta,
  variant = "default",
  className,
}: PullQuoteProps) {
  return (
    <blockquote
      className={cn(
        "relative my-2",
        variant === "centered" && "text-center",
        className
      )}
    >
      {/* Top rule */}
      <div
        className={cn(
          "mb-6 h-px bg-gradient-to-r from-rp-gold via-rp-gold/40 to-transparent",
          variant === "centered" && "mx-auto max-w-[120px] bg-rp-gold"
        )}
      />

      {/* Quote mark — decorative, not semantic */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-2 font-display font-black leading-none text-rp-gold/10 select-none",
          variant === "centered" ? "-left-2 text-[140px]" : "-right-2 text-[120px]",
          variant === "large" && "text-[180px]"
        )}
      >
        "
      </span>

      {/* Quote body */}
      <p
        className={cn(
          "relative font-display font-bold italic leading-snug tracking-tight text-rp-ivory",
          variant === "large"
            ? "text-[clamp(28px,4vw,52px)]"
            : "text-[clamp(22px,3vw,38px)]",
          variant === "centered" && "mx-auto max-w-3xl"
        )}
      >
        {quote}
      </p>

      {/* Attribution */}
      {(attribution || meta) && (
        <footer className={cn("mt-6", variant === "centered" && "text-center")}>
          {attribution && (
            <cite className="not-italic text-sm font-semibold text-rp-gold-bright block">
              — {attribution}
            </cite>
          )}
          {meta && (
            <span className="text-[11px] uppercase tracking-[2px] text-rp-ink block mt-1">
              {meta}
            </span>
          )}
        </footer>
      )}

      {/* Bottom rule */}
      <div
        className={cn(
          "mt-6 h-px bg-gradient-to-r from-transparent via-rp-gold/30 to-transparent",
          variant === "centered" && "mx-auto max-w-[200px]"
        )}
      />
    </blockquote>
  );
}
