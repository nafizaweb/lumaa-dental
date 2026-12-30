/*
  إعدادات الموقع
  ---------------
  - لو supabaseUrl و supabaseAnonKey فاضيين: الموقع شغال "وضع تجريبي".
    لوحة التحكم بتحفظ التعديلات على نفس الجهاز والمتصفح بس (مناسب للعرض على الدكتور).
  - لما تربط Supabase (شوف ملف SETUP.md): التعديلات بتتحفظ أونلاين وتظهر لكل الناس.
*/
window.SITE_CONFIG = {
  supabaseUrl: "",       // مثال: "https://abcdxyz.supabase.co"
  supabaseAnonKey: "",   // الـ anon public key من Supabase → Project Settings → API
  showDemoBanner: true   // خليها false لما الموقع يبقى لعيادة حقيقية
};
