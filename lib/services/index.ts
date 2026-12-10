import type { DoctorItem } from "@/components/home/types";
import { withLanguage } from "@/lib/i18n";
import type { Language } from "@/lib/unified-data";
import { SERVICE_DETAILS } from "./details";
import { SERVICE_SLUGS, type ServiceSlug } from "./types";

export type { ServiceSlug } from "./types";

/** Path of a treatment's own page, e.g. /services/dental-implants. */
export function servicePath(slug: ServiceSlug | string) {
  return `/services/${slug}`;
}

/** Link to a treatment's own page in a language, e.g. /services/dental-implants?lang=ar. */
export function serviceHref(slug: ServiceSlug | string, language: Language) {
  return withLanguage(servicePath(slug), language);
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

/** CMS doctors whose title matches the treatment (e.g. "Consultant in Orthodontics"). */
export function doctorsForService(slug: ServiceSlug, doctors: DoctorItem[]) {
  const keywords = SERVICE_DETAILS[slug].doctorKeywords;
  if (keywords.length === 0) return [];
  return doctors.filter((doctor) => {
    const title = (doctor.short_description ?? "").toLowerCase();
    return keywords.some((keyword) => title.includes(keyword.toLowerCase()));
  });
}

/**
 * Before & after cases for each treatment. A case goes to the treatment its description mentions
 * most often (ties go to the earlier treatment), so the same photos never show twice on the page.
 */
export function casesByService<T extends { description: string }>(cases: T[]) {
  const result = new Map<ServiceSlug, T[]>();
  for (const item of cases) {
    const text = item.description.toLowerCase();
    let best: ServiceSlug | null = null;
    let bestCount = 0;
    for (const slug of SERVICE_SLUGS) {
      const count = SERVICE_DETAILS[slug].caseKeywords.reduce(
        (total, keyword) =>
          total + text.split(keyword.toLowerCase()).length - 1,
        0,
      );
      if (count > bestCount) {
        best = slug;
        bestCount = count;
      }
    }
    if (best) result.set(best, [...(result.get(best) ?? []), item]);
  }
  return result;
}

/** Closing FAQ on the services page, after one question per treatment. */
export const COST_FAQ: Record<Language, { question: string; answer: string }> =
  {
    en: {
      question: "How much do dental treatments cost at V Dental Clinics?",
      answer:
        "The cost depends on your case: the number of teeth, the materials and the treatment plan. Your dentist gives you the exact plan and cost after a consultation and examination. Message us on WhatsApp or call to book.",
    },
    ar: {
      question: "كم تكلفة علاج الأسنان في V Dental Clinics؟",
      answer:
        "تختلف التكلفة حسب الحالة: عدد الأسنان والخامات المستخدمة وخطة العلاج. يحدد لك الطبيب الخطة والتكلفة بدقة بعد الاستشارة والكشف. راسلنا على واتساب أو اتصل بنا للحجز.",
    },
  };

/** Labels used only on a treatment's own page (/services/<slug>). */
export const SERVICE_PAGE_UI: Record<
  Language,
  {
    whatIs: string;
    goodFor: string;
    steps: string;
    stepsLead: string;
    results: string;
    otherTreatments: string;
    allServices: string;
    ctaTitle: string;
    ctaText: string;
  }
> = {
  en: {
    whatIs: "About the treatment",
    goodFor: "Is it right for you?",
    steps: "How the treatment works",
    stepsLead:
      "Every plan starts with an examination, so you know the steps, the timeline and the cost before treatment begins.",
    results: "Real results",
    otherTreatments: "Other treatments",
    allServices: "All services",
    ctaTitle: "Book your consultation",
    ctaText:
      "Your dentist examines you, explains your options and gives you the plan and cost before anything starts. Visit either branch, no referral needed.",
  },
  ar: {
    whatIs: "عن العلاج",
    goodFor: "هل يناسبك هذا العلاج؟",
    steps: "خطوات العلاج",
    stepsLead:
      "تبدأ كل خطة بكشف دقيق، لتعرف الخطوات والمدة والتكلفة قبل بدء العلاج.",
    results: "نتائج حقيقية",
    otherTreatments: "علاجات أخرى",
    allServices: "كل الخدمات",
    ctaTitle: "احجز استشارتك",
    ctaText:
      "يفحصك الطبيب ويشرح لك الخيارات المتاحة ويحدد لك الخطة والتكلفة قبل أي خطوة. زُرنا في أي من الفرعين دون الحاجة إلى تحويل.",
  },
};

/** UI labels used on the services and branch pages. */
export const SERVICE_UI: Record<
  Language,
  {
    services: string;
    servicesTitle: string;
    specialists: string;
    readGuide: string;
    faqTitle: string;
    bookWhatsapp: string;
    call: string;
    hours: string;
    hoursValue: string;
    fridayClosed: string;
    teamLink: string;
    learnMore: string;
    heroLead: string;
    facts: string[];
    jumpTo: string;
    anyDentist: string;
    anyDentistNote: string;
    notSureTitle: string;
    notSureText: string;
    branchPage: string;
    before: string;
    after: string;
    realResult: string;
    moreResults: string;
  }
> = {
  en: {
    services: "Our services",
    servicesTitle: "Specialist dental care in New Cairo & Nasr City",
    specialists: "Specialists",
    readGuide: "Read our guide",
    faqTitle: "Frequently asked questions",
    bookWhatsapp: "Book on WhatsApp",
    call: "Call",
    hours: "Opening hours",
    hoursValue: "Saturday – Thursday, 2:00 PM – 10:00 PM",
    fridayClosed: "Friday: closed",
    teamLink: "Meet the whole team",
    learnMore: "Learn more",
    heroLead:
      "Eight treatments, one team of specialists. Every plan starts with a proper examination and, where needed, a 3D CBCT scan, so you know the plan and the cost before anything begins.",
    facts: [
      "Sat – Thu · 2 – 10 PM",
      "2 branches",
      "A specialist for each treatment",
    ],
    jumpTo: "Jump to",
    anyDentist: "Any of our dentists",
    anyDentistNote: "At both branches, no referral needed",
    notSureTitle: "Not sure which treatment you need?",
    notSureText:
      "Book a consultation. Your dentist examines you, explains your options and gives you the plan and cost before anything starts.",
    branchPage: "Branch page",
    before: "Before",
    after: "After",
    realResult: "A real V Dental patient",
    moreResults: "More results",
  },
  ar: {
    services: "خدماتنا",
    servicesTitle: "رعاية أسنان متخصصة في التجمع الخامس ومدينة نصر",
    specialists: "الأطباء المتخصصون",
    readGuide: "اقرأ دليلنا",
    faqTitle: "الأسئلة الشائعة",
    bookWhatsapp: "احجز عبر واتساب",
    call: "اتصل بنا",
    hours: "مواعيد العمل",
    hoursValue: "السبت – الخميس، من 2:00 مساءً حتى 10:00 مساءً",
    fridayClosed: "الجمعة: مغلق",
    teamLink: "تعرّف على الفريق الطبي",
    learnMore: "اعرف أكثر",
    heroLead:
      "ثمانية علاجات وفريق واحد من الأطباء المتخصصين. تبدأ كل خطة بكشف دقيق، وبأشعة CBCT ثلاثية الأبعاد عند الحاجة، لتعرف الخطة والتكلفة قبل أن نبدأ.",
    facts: ["السبت – الخميس · 2 – 10 مساءً", "فرعان", "طبيب متخصص لكل علاج"],
    jumpTo: "انتقل إلى",
    anyDentist: "جميع أطبائنا",
    anyDentistNote: "في الفرعين، دون الحاجة إلى تحويل",
    notSureTitle: "لست متأكدًا من العلاج المناسب لك؟",
    notSureText:
      "احجز استشارة. يفحصك الطبيب ويشرح لك الخيارات المتاحة ويحدد لك الخطة والتكلفة قبل أي خطوة.",
    branchPage: "صفحة الفرع",
    before: "قبل",
    after: "بعد",
    realResult: "حالة حقيقية من مرضى V Dental",
    moreResults: "المزيد من النتائج",
  },
};
