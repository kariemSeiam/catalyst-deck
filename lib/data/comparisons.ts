import type { ComparisonRow } from "@/lib/types";

export const KPI_BAND = [
  { icon: "Package", label: "موديولات", value: "18" },
  { icon: "GitBranch", label: "مسارات API", value: "727" },
  { icon: "CheckCircle", label: "اختبارات ناجحة", value: "766+" },
  { icon: "Server", label: "حاويات Docker", value: "13" },
  { icon: "Database", label: "جداول DB", value: "240+" },
  { icon: "Shield", label: "إصدار", value: "v1.0" },
];

export const HERO_STATS = [
  { label: "موديولات مبنية", value: "18 / 18" },
  { label: "مسارات API", value: "727" },
  { label: "اختبارات ناجحة", value: "766+" },
  { label: "حاويات Docker", value: "13" },
  { label: "مدة النشر", value: "4 أشهر" },
  { label: "التكلفة الإجمالية", value: "300k جنيه" },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "التخصيص للسوق المصري",
    us: "مبني من الأساس للسوق المصري — عربي، RTL، ضرائب مصرية",
    odoo: "قالب دولي يحتاج تخصيصاً",
    sap: "قالب دولي يحتاج تخصيصاً مكلفاً",
    dynamics: "قالب دولي يحتاج شريك تطبيق",
    usWin: true,
  },
  {
    criterion: "Blockchain Audit Trail",
    us: "SHA-256 على أوامر التصنيع — مدمج",
    odoo: "غير متوفر",
    sap: "Beta — غير مستقر",
    dynamics: "غير متوفر",
    usWin: true,
  },
  {
    criterion: "Voice Commands عربية",
    us: "مفعّل — عربية فصحى وعامية",
    odoo: "غير متوفر",
    sap: "غير متوفر",
    dynamics: "غير متوفر",
    usWin: true,
  },
  {
    criterion: "عزل بيانات المصانع",
    us: "factory_id FK هيكلي — مستحيل الخلط",
    odoo: "منطقي فقط — إعداد يدوي",
    sap: "هيكلي — مكلف الإعداد",
    dynamics: "منطقي فقط",
    usWin: true,
  },
  {
    criterion: "وقت التفعيل",
    us: "30 يوم / مرحلة — النظام مبني مسبقاً",
    odoo: "3–6 أشهر من الصفر",
    sap: "6–18 شهر",
    dynamics: "6–12 شهر",
    usWin: true,
  },
  {
    criterion: "التكلفة الإجمالية",
    us: "300,000 جنيه — ثابتة",
    odoo: "تراخيص سنوية + تطوير",
    sap: "ملايين جنيهات + سنوية",
    dynamics: "تراخيص + شريك تطبيق",
    usWin: true,
  },
  {
    criterion: "ملكية الكود",
    us: "ملكية كاملة — لا تراخيص، لا اعتماد",
    odoo: "مفتوح المصدر + تراخيص Enterprise",
    sap: "مغلق بالكامل",
    dynamics: "مغلق + Cloud إلزامي",
    usWin: true,
  },
  {
    criterion: "تطبيقات موبايل",
    us: "3 تطبيقات Expo — Manager · Store · Worker",
    odoo: "تطبيق واحد محدود",
    sap: "تطبيق محدود — يحتاج Add-on",
    dynamics: "تطبيق واحد",
    usWin: true,
  },
];

export const ADVANTAGES = [
  {
    icon: "Flag",
    title: "مبني للسوق المصري",
    description:
      "عربي أولاً، RTL هيكلي، ضرائب مصرية، نظام حضور يتوافق مع قانون العمل — وليس قالباً دولياً مترجماً.",
  },
  {
    icon: "Shield",
    title: "Blockchain Audit Trail",
    description:
      "أوامر التصنيع الحساسة مسجلة بسلسلة SHA-256 غير قابلة للتعديل — غير متوفر في Odoo، وفي SAP فقط كـ Beta.",
  },
  {
    icon: "Mic",
    title: "Voice Commands عربية",
    description:
      "الموظف على أرض المصنع يسجل الحضور وينجز مهام بالصوت — لا كيبورد، لا توقف خط الإنتاج.",
  },
  {
    icon: "Lock",
    title: "عزل المصانع هيكلي",
    description:
      "factory_id FK على كل جدول أعمال — مستحيل هيكلياً أن يرى مستخدم مصنع A بيانات مصنع B.",
  },
  {
    icon: "Zap",
    title: "30 يوم / مرحلة",
    description:
      "النظام مبني ومُختبَر — نافذة التفعيل هي للتركيب والتدريب، وليس للبناء من الصفر.",
  },
  {
    icon: "Key",
    title: "ملكية كاملة",
    description:
      "لا تراخيص سنوية، لا اعتماد على بائع، لا cloud إلزامي — الكود ملكك بالكامل.",
  },
];
