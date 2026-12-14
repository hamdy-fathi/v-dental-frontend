import type { DoctorItem } from "@/components/home/types";
import { publicBlogSlug } from "@/lib/blog-slugs";
import { withLanguage } from "@/lib/i18n";
import { apiImageUrl, type Language } from "@/lib/unified-data";
import type { ServiceRecord, ServiceText } from "./types";

export type { ServiceRecord, ServiceText } from "./types";

/** Photo for a treatment that has none set in the admin. */
const FALLBACK_IMAGE = "/images/services/v-dental-clinics-team.webp";

/** Path of a treatment's own page, e.g. /services/dental-implants. */
export function servicePath(slug: string) {
  return `/services/${slug}`;
}

/** Link to a treatment's own page in a language, e.g. /services/dental-implants?lang=ar. */
export function serviceHref(slug: string, language: Language) {
  return withLanguage(servicePath(slug), language);
}

/** Shortens text to at most `max` characters at a word break. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max / 2 ? cut.slice(0, space) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

/**
 * A treatment's text in one language. Empty fields are filled from the same language where it can
 * (the name for the heading, the summary for the intro), else from the other language, so a
 * half-filled service still makes a complete page.
 */
export function serviceText(
  service: ServiceRecord,
  language: Language,
): ServiceText {
  const own = service.content[language];
  const other = service.content[language === "ar" ? "en" : "ar"];
  const name = own.name || other.name;
  const summary = own.summary || other.summary;
  const description = own.description || other.description;
  const siteName = "V Dental Clinics";
  return {
    name,
    summary,
    short: own.short || own.name || other.short || name,
    book: own.book || SERVICE_UI[language].bookWhatsapp,
    description,
    good_for: own.good_for.length ? own.good_for : other.good_for,
    h1: own.h1 || own.name || other.h1 || name,
    lead: own.lead || own.summary || other.lead || summary,
    steps: own.steps.length ? own.steps : other.steps,
    faqs: own.faqs.length ? own.faqs : other.faqs,
    seo_title:
      own.seo_title ||
      (own.name && `${own.name} – ${siteName}`) ||
      other.seo_title ||
      `${name} – ${siteName}`,
    seo_description:
      own.seo_description ||
      clip(own.summary || own.description, 155) ||
      other.seo_description ||
      clip(summary || description, 155),
  };
}

/** The treatment's photo, as a URL for <img> (site photos stay relative). */
export function serviceImage(service: ServiceRecord) {
  if (!service.image) return FALLBACK_IMAGE;
  if (service.image.startsWith("/images/")) return service.image;
  return apiImageUrl(service.image) ?? FALLBACK_IMAGE;
}

/** CMS doctors whose title matches the treatment (e.g. "Consultant in Orthodontics"). */
export function doctorsForService(
  service: ServiceRecord,
  doctors: DoctorItem[],
) {
  const keywords = service.doctor_keywords;
  if (keywords.length === 0) return [];
  return doctors.filter((doctor) => {
    const title = (doctor.short_description ?? "").toLowerCase();
    return keywords.some((keyword) => title.includes(keyword.toLowerCase()));
  });
}

/** The first related blog post that is published, for the "Read our guide" link. */
export function serviceGuide<T extends { slug: string; title: string }>(
  service: ServiceRecord,
  blogs: T[],
) {
  return (
    service.blog_slugs
      .map((slug) => blogs.find((blog) => blog.slug === publicBlogSlug(slug)))
      .find((blog) => blog?.title) ?? null
  );
}

/**
 * Before & after cases for each treatment (by slug). A case goes to the treatment its description
 * mentions most often (ties go to the earlier treatment), so the same photos never show twice on
 * the page.
 */
export function casesByService<T extends { description: string }>(
  cases: T[],
  services: ServiceRecord[],
) {
  const result = new Map<string, T[]>();
  for (const item of cases) {
    const text = item.description.toLowerCase();
    let best: string | null = null;
    let bestCount = 0;
    for (const service of services) {
      const count = service.case_keywords.reduce(
        (total, keyword) =>
          total + text.split(keyword.toLowerCase()).length - 1,
        0,
      );
      if (count > bestCount) {
        best = service.slug;
        bestCount = count;
      }
    }
    if (best) result.set(best, [...(result.get(best) ?? []), item]);
  }
  return result;
}

const NUMBER_WORDS: Record<Language, string[]> = {
  en: [
    "",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
  ],
  ar: [
    "",
    "",
    "",
    "ثلاثة",
    "أربعة",
    "خمسة",
    "ستة",
    "سبعة",
    "ثمانية",
    "تسعة",
    "عشرة",
  ],
};

/** "Eight treatments" / "ثمانية علاجات", for the services page intro. */
export function treatmentCount(count: number, language: Language) {
  if (language === "en") {
    const word = NUMBER_WORDS.en[count] ?? String(count);
    return `${word} ${count === 1 ? "treatment" : "treatments"}`;
  }
  if (count === 1) return "علاج واحد";
  if (count === 2) return "علاجان";
  if (count <= 10) return `${NUMBER_WORDS.ar[count]} علاجات`;
  return `${count} علاجًا`;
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
    /** "{treatments}" is replaced by treatmentCount(). */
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
      "{treatments}, one team of specialists. Every plan starts with a proper examination and, where needed, a 3D CBCT scan, so you know the plan and the cost before anything begins.",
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
      "{treatments} وفريق واحد من الأطباء المتخصصين. تبدأ كل خطة بكشف دقيق، وبأشعة CBCT ثلاثية الأبعاد عند الحاجة، لتعرف الخطة والتكلفة قبل أن نبدأ.",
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
