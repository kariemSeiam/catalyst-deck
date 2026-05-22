import { VS_STYLES, vsTone } from "@/lib/utils/vs";
import { cn } from "@/lib/utils/cn";

export function VsPill({ who, rating }: { who: string; rating: string }) {
  const tone = vsTone(rating);
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold", VS_STYLES[tone])}>
      <span className="text-rp-ink">{who}</span>
      {rating}
    </span>
  );
}

export function ScoreBar({ score, color }: { score: number; color?: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-black/40">
      <div
        className="h-full rounded-full bg-gradient-to-l from-rp-gold to-rp-gold-bright transition-all duration-1000"
        style={{ width: `${score * 10}%`, ...(color ? { background: color } : {}) }}
      />
    </div>
  );
}

export function PhasePill({ phase }: { phase: number }) {
  const styles: Record<number, string> = {
    1: "text-rp-p1 border-rp-p1 bg-rp-p1/10",
    2: "text-rp-p2 border-rp-p2 bg-rp-p2/10",
    3: "text-rp-p3 border-rp-p3 bg-rp-p3/10",
    4: "text-rp-p4 border-rp-p4 bg-rp-p4/10",
  };
  const labels: Record<number, string> = {
    1: "المرحلة الأولى",
    2: "المرحلة الثانية",
    3: "المرحلة الثالثة",
    4: "المرحلة الرابعة",
  };
  return (
    <span className={cn("whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-wide", styles[phase])}>
      {labels[phase]}
    </span>
  );
}
