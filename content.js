/*
  البيانات الافتراضية + تحميل وحفظ البيانات.
  الموقع (index.html) ولوحة التحكم (admin.html) الاتنين بيستخدموا الملف ده.
*/
(function () {
  const DEFAULT_CONTENT = {
    clinic: {
      name:      { ar: "لُمعة لطب الأسنان", en: "Lumaa Dental Studio" },
      doctor:    { ar: "د. اسم الدكتور", en: "Dr. Doctor Name" },
      specialty: { ar: "أخصائي تجميل وزراعة الأسنان", en: "Cosmetic & Implant Dentist" },
      phone:     "201000000000",
      address:   { ar: "شارع عباس العقاد، مدينة نصر، القاهرة", en: "Abbas El Akkad St, Nasr City, Cairo" },
      mapQuery:  "Abbas El Akkad, Nasr City, Cairo"
    },
    offer: {
      show: true,
      text: { ar: "الكشف مجاني لو حجزت من الموقع الشهر ده", en: "Free check-up when you book online this month" }
    },
    stats:     { years: 10, patients: 5000, doctors: 4, rating: 4.9 },
    prices:    { checkup: 200, cleaning: 400, filling: 500, rootCanal: 1500, whitening: 2000, veneer: 2500 },
    guarantee: { implantYears: 10, veneerYears: 5 },
    brands:    "Straumann, Ivoclar, Dentsply Sirona, 3M",
    hours: [
      { day: { ar: "السبت – الخميس", en: "Sat – Thu" }, time: { ar: "2 ظهراً – 10 مساءً", en: "2 PM – 10 PM" } },
      { day: { ar: "الجمعة", en: "Friday" },            time: { ar: "إجازة", en: "Closed" } }
    ],
    // تقييمات حقيقية بس، منقولة من جوجل ماب بإذن العيادة
    reviews: []
  };

  const CFG = window.SITE_CONFIG || {};
  const hasDB = !!(CFG.supabaseUrl && CFG.supabaseAnonKey);
  const LS_KEY = "clinic_content_v1";

  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  function merge(base, over) {
    if (!isObj(base)) return over === undefined || over === null ? base : over;
    const out = { ...base };
    if (isObj(over)) for (const k of Object.keys(over)) out[k] = merge(base[k], over[k]);
    return out;
  }
  const clone = o => JSON.parse(JSON.stringify(o));

  async function load() {
    let saved = null;
    if (hasDB) {
      try {
        const r = await fetch(`${CFG.supabaseUrl}/rest/v1/site_content?id=eq.1&select=data`, {
          headers: { apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}` }
        });
        if (r.ok) { const rows = await r.json(); saved = rows[0] && rows[0].data; }
      } catch (e) { console.warn("Could not load content", e); }
    } else {
      try { saved = JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch (e) {}
    }
    return merge(clone(DEFAULT_CONTENT), saved || {});
  }

  window.ClinicStore = { DEFAULT_CONTENT, CFG, hasDB, LS_KEY, merge, clone, load };
})();
