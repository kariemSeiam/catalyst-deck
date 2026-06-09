import type { Phase1ModuleDetail } from "@/lib/types";

export const PHASE3_COVER_META = [
  { label: "موديولات", value: "4" },
  { label: "مسارات API", value: "48" },
  { label: "مدة التفعيل", value: "30 يوم" },
  { label: "التكلفة", value: "80,000 جنيه" },
  { label: "تراكم النظام", value: "75%" },
  { label: "Blockchain + Voice", value: "مُفعَّل" },
];

export const PHASE3_RATIONALE = [
  {
    icon: "🛡",
    title: "الحوكمة بعد التشغيل",
    description:
      "بعد ستة أشهر تشغيل، البيانات متراكمة والحاجة للحوكمة والتدقيق تصبح أولوية — هذا هو التوقيت الصحيح.",
  },
  {
    icon: "🔗",
    title: "Blockchain للمراجعين",
    description:
      "أوامر التصنيع الحساسة مسجلة بسلسلة SHA-256 — المراجع يرى سجلاً لا يُحذف ولا يُعدَّل.",
  },
  {
    icon: "⚡",
    title: "Voice Commands لأرض المصنع",
    description:
      "الموظف يسجل الحضور وينجز مهام بالصوت — لا توقف خط الإنتاج بسبب الأجهزة.",
  },
  {
    icon: "🔧",
    title: "صيانة وقائية تُلغي التوقف",
    description:
      "جدولة صيانة دورية آلية مع تنبيهات مبكرة — التوقف المخطط أرخص 10× من الطارئ.",
  },
];

export const PHASE3_DETAILS: Phase1ModuleDetail[] = [
  {
    id: "itgov",
    name: "حوكمة تقنية المعلومات",
    nameEn: "IT Governance",
    icon: "🛡",
    score: 9.2,
    endpoints: 14,
    phase: 3,
    color: "#4A9B8E",
    vsOdoo: "أقوى بكثير",
    vsSAP: "أقوى",
    vsDynamics: "يعادل",
    unique: "RBAC 80+ صلاحية مع سجل مراجعة Blockchain — غير موجود في Odoo.",
    features: [
      "إدارة صلاحيات 80+ نوع",
      "سجل عمليات Blockchain SHA-256",
      "نسخ احتياطية مع اختبار استعادة",
      "مراقبة أداء Grafana",
      "إدارة تحديثات النظام",
      "تقارير الامتثال والتدقيق",
    ],
    code: "MOD-ITG-01",
    subtitle: "IT Governance & Compliance",
    summary:
      "طبقة حوكمة كاملة — RBAC دقيق على مستوى الصف والموديول، Blockchain Audit Trail، ومراقبة 24/7.",
    stats: [
      { label: "مسارات API", value: "14" },
      { label: "التقييم", value: "9.2/10" },
      { label: "حصة النظام", value: "2%" },
      { label: "وقت التفعيل", value: "7 أيام" },
    ],
    outputs: [
      "RBAC 80+ صلاحية",
      "Blockchain audit",
      "نسخ احتياطية آلية",
      "لوحة Grafana",
      "تقارير امتثال",
      "سجل تدقيق كامل",
    ],
    deliverables: [
      "هيكل صلاحيات مُعدّ",
      "Blockchain مُفعَّل",
      "Grafana مُعدّ",
      "نسخ احتياطية مُجدوَلة",
    ],
    systemShare: "2%",
  },
  {
    id: "maintenance",
    name: "الصيانة",
    nameEn: "Maintenance",
    icon: "🔧",
    score: 8.9,
    endpoints: 12,
    phase: 3,
    color: "#E8A317",
    vsOdoo: "أقوى",
    vsSAP: "يعادل",
    vsDynamics: "أقوى",
    unique: "جدولة صيانة وقائية تلقائية مع تنبيهات Voice Commands.",
    features: [
      "أوامر عمل الصيانة",
      "جدولة صيانة وقائية",
      "سجل معدات المصنع",
      "تكاليف وقطع غيار",
      "تنبيهات الإخفاق المبكر",
      "تقارير وقف التشغيل",
    ],
    code: "MOD-MNT-01",
    subtitle: "Preventive Maintenance Management",
    summary:
      "نظام صيانة يحول التوقف الطارئ إلى صيانة مخططة — جدولة آلية ونظام تنبيه مبكر لكل معدة.",
    stats: [
      { label: "مسارات API", value: "12" },
      { label: "التقييم", value: "8.9/10" },
      { label: "حصة النظام", value: "2%" },
      { label: "وقت التفعيل", value: "7 أيام" },
    ],
    outputs: [
      "جدولة صيانة آلية",
      "سجل معدات كامل",
      "تنبيهات مبكرة",
      "تكاليف صيانة",
      "أوامر عمل موثّقة",
      "تقارير كفاءة معدات",
    ],
    deliverables: [
      "سجل معدات مُدخَل",
      "جداول صيانة مُعدّة",
      "نظام تنبيه مُفعَّل",
      "تقارير توقف مُعدّة",
    ],
    systemShare: "2%",
  },
  {
    id: "productivity",
    name: "الإنتاجية",
    nameEn: "Productivity",
    icon: "⚡",
    score: 8.8,
    endpoints: 11,
    phase: 3,
    color: "#C8A96E",
    vsOdoo: "أقوى",
    vsSAP: "أقوى بكثير",
    vsDynamics: "أقوى",
    unique: "Voice Commands عربية — تسجيل حضور وإنجاز مهام بالصوت من أرض المصنع.",
    features: [
      "Voice Commands عربية",
      "مهام مدمجة مع HR",
      "لوحة إنتاجية لحظية",
      "أهداف يومية وأسبوعية",
      "تقارير وقت الإنجاز",
      "ربط مع نظام التقييم",
    ],
    code: "MOD-PRD-01",
    subtitle: "Workforce Productivity & Voice",
    summary:
      "أدوات إنتاجية لأرض المصنع — Voice Commands عربية تُلغي الحاجة للأجهزة وتُبقي الموظف في الإنتاج.",
    stats: [
      { label: "مسارات API", value: "11" },
      { label: "التقييم", value: "8.8/10" },
      { label: "حصة النظام", value: "2%" },
      { label: "وقت التفعيل", value: "5 أيام" },
    ],
    outputs: [
      "Voice Commands مُفعَّلة",
      "إنتاجية فريق لحظية",
      "أهداف يومية",
      "وقت إنجاز موثّق",
      "ربط مع HR",
      "تقارير أداء",
    ],
    deliverables: [
      "Voice Commands مُعدّة",
      "لوحة إنتاجية مُعدّة",
      "أهداف فريق مُدخَلة",
      "ربط HR-إنتاجية",
    ],
    systemShare: "2%",
  },
  {
    id: "rental",
    name: "الإيجار",
    nameEn: "Rental",
    icon: "🏗",
    score: 8.7,
    endpoints: 11,
    phase: 3,
    color: "#7B5EA7",
    vsOdoo: "أقوى",
    vsSAP: "أقوى بكثير",
    vsDynamics: "أقوى بكثير",
    unique: "إدارة عقود إيجار المعدات مع تتبع مخزون الإيجار مستقلاً.",
    features: [
      "عقود إيجار المعدات",
      "جدولة التسليم والاستلام",
      "فواتير دورية آلية",
      "تتبع حالة المعدات المؤجَّرة",
      "ضمانات وتأمينات",
      "تقارير إيرادات الإيجار",
    ],
    code: "MOD-RNT-01",
    subtitle: "Equipment Rental Management",
    summary:
      "نظام إيجار معدات مستقل — عقود، فوترة دورية آلية، وتتبع حالة كل معدة مؤجَّرة في الوقت الفعلي.",
    stats: [
      { label: "مسارات API", value: "11" },
      { label: "التقييم", value: "8.7/10" },
      { label: "حصة النظام", value: "2%" },
      { label: "وقت التفعيل", value: "5 أيام" },
    ],
    outputs: [
      "عقود إيجار موثّقة",
      "فواتير دورية آلية",
      "تتبع معدات مؤجَّرة",
      "إيرادات إيجار لحظية",
      "ضمانات وتأمينات",
      "تقارير مخزون الإيجار",
    ],
    deliverables: [
      "قاعدة معدات مُدخَلة",
      "نماذج عقود مُعدّة",
      "فوترة دورية مُفعَّلة",
      "لوحة إيجار مُعدّة",
    ],
    systemShare: "2%",
  },
];

export const PHASE3_CAPABILITY = {
  summary:
    "7% إضافية من قدرات المنظومة — طبقة الحوكمة والتميّز التشغيلي مع Blockchain و Voice Commands.",
  pillars: [
    {
      label: "الحوكمة",
      title: "Blockchain لا يُعدَّل",
      text: "كل عملية حساسة مسجلة بـ SHA-256 — المراجع الخارجي يرى سجلاً كاملاً لا يُحذف ولا يُعدَّل.",
    },
    {
      label: "الكفاءة",
      title: "Voice يُبقي الموظف في الإنتاج",
      text: "تسجيل حضور وإنجاز مهام بالصوت — لا توقف خط الإنتاج، لا تداخل بين العمل واللوجستيات.",
    },
    {
      label: "الاستمرارية",
      title: "صيانة وقائية تُلغي الطوارئ",
      text: "جدولة صيانة دورية آلية — التوقف المخطط أرخص 10× من الطارئ.",
    },
  ],
};
