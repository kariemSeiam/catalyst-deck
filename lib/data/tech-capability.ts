export const TECH_CAPABILITY = {
  summary:
    "FastAPI + PostgreSQL 16 + Redis 7 + Docker — 13 حاوية تعمل، 766+ اختبار آلي، أمان متعدد الطبقات، وبنية قابلة للتوسع بلا سقف.",
  pillars: [
    {
      label: "الأداء",
      title: "FastAPI + asyncpg",
      text: "Python 3.12 + asyncpg — معالجة غير متزامنة بالكامل. Uvicorn + Gunicorn للإنتاج. Redis لجلسات وCache.",
    },
    {
      label: "الأمان",
      title: "أمان متعدد الطبقات",
      text: "JWT Bearer + RBAC 80+ صلاحية + Maker-Checker + Blockchain SHA-256 + Nginx TLS. لا ثغرة واحدة بلا سد.",
    },
    {
      label: "قاعدة البيانات",
      title: "PostgreSQL 16 · 240+ جدول",
      text: "SQLAlchemy 2.0 async style. Alembic مصدر الحقيقة الوحيد. factory_id FK على كل جدول — عزل هيكلي لا منطقي.",
    },
    {
      label: "البنية التحتية",
      title: "13 Docker Container",
      text: "Compose Stack — API · Nginx · PostgreSQL · Redis · Celery · Prometheus · Grafana. بيئة تطوير وإنتاج موحدة.",
    },
    {
      label: "الاختبارات",
      title: "766+ اختبار آلي",
      text: "pytest مع fixtures معزولة. لا mock على DB — اختبارات تكامل حقيقية. 8,926 سطر اختبار، 38 ملف.",
    },
    {
      label: "التوسع",
      title: "بنية إضافات",
      text: "كل نطاق عمل إضافة مستقلة في addons/<name>/. loader.py يكتشفها تلقائياً — لا تعديل في القلب لإضافة موديول جديد.",
    },
  ],
};
