export type PhaseId = 1 | 2 | 3 | 4;

export type VsRating =
  | "أقوى بكثير"
  | "أقوى"
  | "يعادل"
  | "أقل قليلاً";

export interface Module {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  score: number;
  endpoints: number;
  phase: PhaseId;
  color: string;
  vsOdoo: VsRating | string;
  vsSAP: VsRating | string;
  vsDynamics: VsRating | string;
  unique: string;
  features: string[];
}

export interface Phase {
  id: PhaseId;
  label: string;
  labelEn: string;
  title: string;
  titleEm: string;
  accent: string;
  endpoints: number;
  months: string;
  moduleCount: number;
  days: number;
  cost: string;
  payment: string;
  description: string;
  modules: { icon: string; name: string; endpoints: number }[];
  roi: { value: string; label: string }[];
}

export interface ComparisonRow {
  criterion: string;
  us: string;
  odoo: string;
  sap: string;
  dynamics: string;
  usWin?: boolean;
}

export interface Phase1ModuleDetail extends Module {
  code: string;
  subtitle: string;
  summary: string;
  stats: { label: string; value: string }[];
  outputs: string[];
  deliverables: string[];
  systemShare: string;
}

export interface DeckNavLink {
  href: string;
  label: string;
}

export type ModuleFilter = "all" | "ph1" | "ph2" | "ph3" | "ph4";

export type ViewMode = "grid" | "list";
