import type { VsRating } from "@/lib/types";

export function vsTone(rating: string): "win" | "eq" | "mwin" | "lose" {
  if (rating === "أقوى بكثير") return "mwin";
  if (rating === "أقوى") return "win";
  if (rating === "يعادل") return "eq";
  return "lose";
}

export const VS_STYLES: Record<
  ReturnType<typeof vsTone>,
  string
> = {
  win: "text-rp-emerald border-emerald-500/40 bg-emerald-500/10",
  mwin: "text-green-400 border-green-500/40 bg-green-500/10",
  eq: "text-rp-gold border-rp-gold/40 bg-rp-gold/10",
  lose: "text-rp-ruby border-rp-ruby/30 bg-rp-ruby/5",
};

export const PHASE_LABEL: Record<number, string> = {
  1: "المرحلة الأولى",
  2: "المرحلة الثانية",
  3: "المرحلة الثالثة",
  4: "المرحلة الرابعة",
};

export const PHASE_PILL: Record<number, string> = {
  1: "text-rp-p1 border-rp-p1 bg-rp-p1/10",
  2: "text-rp-p2 border-rp-p2 bg-rp-p2/10",
  3: "text-rp-p3 border-rp-p3 bg-rp-p3/10",
  4: "text-rp-p4 border-rp-p4 bg-rp-p4/10",
};

export function isVsRating(v: string): v is VsRating {
  return ["أقوى بكثير", "أقوى", "يعادل", "أقل قليلاً"].includes(v);
}
