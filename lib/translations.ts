import type { Language } from "@/lib/unified-data";

const translations: Record<Language, Record<string, string>> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.before_after": "Before & After",
    "nav.blogs": "Blogs",
    "nav.services": "Services",
    "nav.our_services": "Our services",
    "nav.all_services": "All services",
    "nav.quick_links": "Quick links",
    "footer.quick_links": "Quick links",
    "footer.services": "Services",
    "footer.branches": "Branches",
    "footer.social": "Social",
    "button.call_now": "Call Now",
    "button.appointment": "Appointment",
    "button.book_appointment": "Book appointment",
    "doctors.available": "Available Doctors",
    "doctors.select": "Select Doctor",
    "doctors.talk_to_over": "Talk to over",
    "reviews.google_from": "From",
    "reviews.google_count": "+400",
    "reviews.google_reviews": "Google reviews",
    "doctors.doctor": "doctors",
    "doctors.talk_to_over_count": "",
    "branch.working_hours": "Working Hours:",
    "branch.office_address": "Clinic Address:",
    "footer.copyright": "All Rights Reserved.",
    "section.best_dentist": "Best Dentist",
    "section.about_services": "About Services",
    "section.about_services.blog_text": "To learn more about dental services and treatment options, please visit our blog.",
    "section.about_services.visit_blog": "Visit Blog",
    "section.patient_testimonials": "What our patients say about us",
    "before_after.hero.tag": "Before & After",
    "before_after.hero.title": "Before & After Gallery",
    "before_after.hero.subtitle": "Real transformations from our patients. See the difference our care makes.",
    "before_after.view_gallery": "View All Before & After Cases",
    "blogs.hero.tag": "Blogs",
    "blogs.hero.title": "Latest insights from V Dental Clinics",
    "blogs.hero.subtitle": "Explore new treatments, oral health tips, and technology updates from our specialists.",
    "blogs.empty": "No blogs are available right now. Please check back soon.",
    "blogs.categories": "Categories",
    "blogs.categories.empty": "No categories available.",
    "blogs.sidebar.title": "Need an appointment?",
    "blogs.sidebar.text": "Talk to our dental team and book your next visit today.",
    "blogs.sidebar.cta": "Book on WhatsApp",
    "blogs.back": "Back to blogs",
    "blogs.detail.tag": "Blog",
    "blogs.detail.missing": "This blog could not be found.",
    "blogs.related": "Related blogs",
    "blogs.related.empty": "No related blogs found.",
    "blogs.services.title": "Want to look at our services?",
    "blogs.services.current": "This article’s treatment",
    "blogs.services.all": "All services",
    "blogs.category.tag": "Category",
    "blogs.category.subtitle": "Explore the latest articles in this category.",
    "blogs.category.empty": "No blogs are available for this category right now."
    ,
    "about.hero.tag": "About",
    "about.hero.title": "About V Dental Clinics",
    "about.hero.subtitle": "Experience modern dentistry focused on precision, comfort, and long-lasting results."
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.before_after": "قبل وبعد ",
    "nav.blogs": "المدونة",
    "nav.services": "الخدمات",
    "nav.our_services": "خدماتنا",
    "nav.all_services": "كل الخدمات",
    "nav.quick_links": "روابط سريعة",
    "footer.quick_links": "روابط سريعة",
    "footer.services": "الخدمات",
    "footer.branches": "الفروع",
    "footer.social": "تابعنا",
    "button.call_now": "اتصل الآن",
    "button.appointment": "حجز موعد",
    "button.book_appointment": "احجز موعد",
    "doctors.available": "الأطباء المتاحون",
    "doctors.select": "اختر الطبيب",
    "doctors.talk_to_over": "تحدث مع أكثر من",
    "reviews.google_from": "من أكثر من",
    "reviews.google_count": "400",
    "reviews.google_reviews": "تقييم على جوجل",
    "doctors.doctor": "طبيب",
    "doctors.talk_to_over_count": "",
    "branch.working_hours": "ساعات العمل:",
    "branch.office_address": "عنوان المكتب:",
    "footer.copyright": "جميع الحقوق محفوظة.",
    "section.best_dentist": "أفضل طبيب أسنان",
    "section.about_services": "حول الخدمات",
    "section.about_services.blog_text": "لمعرفة المزيد عن خدمات طب الأسنان وخيارات العلاج، يرجى زيارة مدونتنا.",
    "section.about_services.visit_blog": "زيارة المدونة",
    "section.patient_testimonials": "ماذا يقول زائرينا عنا",
    
    "before_after.hero.tag": "قبل وبعد",
    "before_after.hero.title": "معرض قبل وبعد",
    "before_after.hero.subtitle": "تحولات حقيقية من مرضانا. شاهد الفرق الذي تصنعه رعايتنا.",
    "before_after.view_gallery": "عرض قبل وبعد",
    "blogs.hero.tag": "المدونة",
    "blogs.hero.title": "أحدث المقالات من عيادات ڤي دينتال",
    "blogs.hero.subtitle": "اكتشف أحدث العلاجات ونصائح صحة الفم والتقنيات من خبرائنا.",
    "blogs.empty": "لا توجد مقالات متاحة حالياً. يرجى العودة لاحقاً.",
    "blogs.categories": "التصنيفات",
    "blogs.categories.empty": "لا توجد تصنيفات متاحة.",
    "blogs.sidebar.title": "تحتاج إلى موعد؟",
    "blogs.sidebar.text": "تواصل مع فريقنا لحجز زيارتك القادمة.",
    "blogs.sidebar.cta": "احجز عبر واتساب",
    "blogs.back": "العودة إلى المدونة",
    "blogs.detail.tag": "مدونة",
    "blogs.detail.missing": "تعذر العثور على هذه المقالة.",
    "blogs.related": "مقالات ذات صلة",
    "blogs.related.empty": "لا توجد مقالات ذات صلة.",
    "blogs.services.title": "هل تريد التعرّف على خدماتنا؟",
    "blogs.services.current": "علاج هذا المقال",
    "blogs.services.all": "كل الخدمات",
    "blogs.category.tag": "تصنيف",
    "blogs.category.subtitle": "استكشف أحدث المقالات في هذا التصنيف.",
    "blogs.category.empty": "لا توجد مقالات متاحة لهذا التصنيف حالياً.",
    "about.hero.tag": "عنّا",
    "about.hero.title": "عن عيادات ڤي دينتال",
    "about.hero.subtitle": "اختبر طب الأسنان الحديث المبني على الدقة والراحة والنتائج طويلة الأمد."
  },
};

/** Translated UI string; falls back to English, then to the key. Safe on the server. */
export function t(lang: Language, key: string) {
  return translations[lang]?.[key] || translations.en[key] || key;
}

export function applyStaticTranslations(lang: Language) {
  if (typeof document === "undefined") return;

  const dictionary = translations[lang] ?? translations.en;
  document.querySelectorAll<HTMLElement>("[data-translate]").forEach((element) => {
    const key = element.getAttribute("data-translate");
    if (!key) return;

    if (key === "doctors.talk_to_over_count") {
      const count = element.getAttribute("data-count") || "215";
      const talkToOver = dictionary["doctors.talk_to_over"] || "Talk to over";
      const doctor = dictionary["doctors.doctor"] || "doctor";
      element.innerHTML = `${talkToOver} <strong>${count}</strong> ${doctor}`;
      return;
    }

    const value = dictionary[key];
    if (value) {
      element.textContent = value;
    }
  });
}

