import type { Language } from "@/lib/unified-data";
import type { ServiceSlug } from "./types";

export type ServiceCatalogItem = {
  slug: ServiceSlug;
  emoji: string;
  /** Short name for menus, cards, breadcrumbs and the service schema. */
  name: Record<Language, string>;
  /** One sentence for menus and service cards. */
  summary: Record<Language, string>;
};

/**
 * Treatments on the services page, in display order: name, one-line summary and icon. Used by the
 * header menu and footer too, so it stays small; card text and FAQs are in ./details.ts.
 */
export const SERVICE_CATALOG: ServiceCatalogItem[] = [
  {
    slug: "dental-implants",
    emoji: "🦷",
    name: { en: "Dental Implants & All-on-4", ar: "زراعة الأسنان و All-on-4" },
    summary: {
      en: "Replace one tooth or a full arch with fixed implants, planned with CBCT 3D scans and guided surgery.",
      ar: "تعويض سن واحد أو فك كامل بأسنان ثابتة على زراعات، بتخطيط دقيق بأشعة CBCT ثلاثية الأبعاد.",
    },
  },
  {
    slug: "veneers-hollywood-smile",
    emoji: "✨",
    name: { en: "Veneers & Hollywood Smile", ar: "الفينير وابتسامة هوليود" },
    summary: {
      en: "Reshape and brighten your smile with custom E-max veneers, planned digitally around your face.",
      ar: "ابتسامة أجمل وأكثر إشراقًا بقشور فينير E-max مصممة رقميًا لتناسب ملامح وجهك.",
    },
  },
  {
    slug: "teeth-whitening",
    emoji: "🌟",
    name: { en: "Teeth Whitening", ar: "تبييض الأسنان" },
    summary: {
      en: "Professional in-clinic and take-home whitening to lift stains safely, supervised by a dentist.",
      ar: "تبييض احترافي بالعيادة أو بالمنزل تحت إشراف الطبيب لإزالة التصبغات بأمان.",
    },
  },
  {
    slug: "orthodontics",
    emoji: "📐",
    name: { en: "Orthodontics & Clear Aligners", ar: "تقويم الأسنان والتقويم الشفاف" },
    summary: {
      en: "Straighten teeth and correct your bite with fixed braces or clear aligners, planned by an orthodontist.",
      ar: "ترتيب الأسنان وتصحيح العضة بالتقويم الثابت أو التقويم الشفاف بخطة يضعها أخصائي تقويم.",
    },
  },
  {
    slug: "pediatric-dentistry",
    emoji: "🧒",
    name: { en: "Pediatric Dentistry", ar: "طب أسنان الأطفال" },
    summary: {
      en: "Gentle check-ups, fillings and preventive care for babies, children and teenagers.",
      ar: "كشف دوري وحشوات ووقاية لطيفة لأسنان الرضع والأطفال والمراهقين.",
    },
  },
  {
    slug: "root-canal-treatment",
    emoji: "🩺",
    name: { en: "Root Canal Treatment", ar: "علاج وحشو العصب" },
    summary: {
      en: "Save an inflamed or infected tooth by cleaning and sealing its root canals instead of extracting it.",
      ar: "إنقاذ السن الملتهبة أو المصابة بتنظيف قنوات العصب وحشوها بدلاً من خلعها.",
    },
  },
  {
    slug: "dental-cleaning-checkup",
    emoji: "🪥",
    name: { en: "Dental Cleaning & Check-up", ar: "تنظيف الأسنان والكشف الدوري" },
    summary: {
      en: "Professional scaling, polishing and a full dental check-up to keep your teeth and gums healthy.",
      ar: "تنظيف الجير وتلميع الأسنان مع كشف شامل للحفاظ على صحة الأسنان واللثة.",
    },
  },
  {
    slug: "crowns-bridges",
    emoji: "👑",
    name: { en: "Crowns & Bridges", ar: "تركيبات الأسنان: التيجان والجسور" },
    summary: {
      en: "Zirconia and E-max crowns and bridges to restore damaged teeth and replace missing ones.",
      ar: "طرابيش وكباري الزيركون والإي ماكس لترميم الأسنان التالفة وتعويض الأسنان المفقودة.",
    },
  },
];

export function catalogItem(slug: string) {
  return SERVICE_CATALOG.find((item) => item.slug === slug);
}
