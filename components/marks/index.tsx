/**
 * MarkSet — custom line-icon layer over lucide-react.
 *
 * Two exports:
 *  - ModuleMark   – renders the right icon for a module ID
 *  - NamedMark    – renders a lucide icon from a string name (for data-driven icons)
 *
 * 24px grid, 1.5px stroke, inherits currentColor unless overridden.
 * No emoji. Never.
 */

import {
  Users,
  Boxes,
  TrendingUp,
  BarChart3,
  Factory,
  PackageSearch,
  UserCheck,
  ShoppingBag,
  Truck,
  Megaphone,
  ShieldCheck,
  Wrench,
  LayoutDashboard,
  Building2,
  Globe,
  Headphones,
  SlidersHorizontal,
  ClipboardList,
  // NamedMark palette
  KeyRound,
  Zap,
  BarChart2,
  Shield,
  Activity,
  Globe2,
  Building,
  Mic,
  Link2,
  Unlock,
  type LucideProps,
} from "lucide-react";

type IconComponent = React.ComponentType<LucideProps>;

// Module id → lucide icon
const MODULE_ICON_MAP: Record<string, IconComponent> = {
  hr: Users,
  warehouses: Boxes,
  sales: TrendingUp,
  finance: BarChart3,
  manufacturing: Factory,
  procurement: PackageSearch,
  crm: UserCheck,
  ecommerce: ShoppingBag,
  logistics: Truck,
  marketing: Megaphone,
  it_governance: ShieldCheck,
  maintenance: Wrench,
  productivity: LayoutDashboard,
  rental: Building2,
  website: Globe,
  services: Headphones,
  settings: SlidersHorizontal,
  survey: ClipboardList,
};

// String name → lucide icon (for data-driven fields)
const NAMED_ICON_MAP: Record<string, IconComponent> = {
  KeyRound,
  Globe,
  Zap,
  BarChart2,
  Shield,
  Activity,
  Globe2,
  Building,
  Factory,
  Mic,
  Link2,
  Unlock,
  Users,
  TrendingUp,
  ShieldCheck,
};

interface ModuleMarkProps extends Omit<LucideProps, "ref"> {
  id: string;
}

export function ModuleMark({ id, size = 22, ...rest }: ModuleMarkProps) {
  const Icon = MODULE_ICON_MAP[id] ?? LayoutDashboard;
  return <Icon size={size} strokeWidth={1.5} {...rest} />;
}

interface NamedMarkProps extends Omit<LucideProps, "ref"> {
  name: string;
}

export function NamedMark({ name, size = 22, ...rest }: NamedMarkProps) {
  const Icon = NAMED_ICON_MAP[name] ?? Activity;
  return <Icon size={size} strokeWidth={1.5} {...rest} />;
}
