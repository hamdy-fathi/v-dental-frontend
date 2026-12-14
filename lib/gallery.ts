import { BRANCHES, type BranchId } from "@/lib/branches";
import { apiImageUrl, type Language } from "@/lib/unified-data";

/** A filter button. Photos point to it by id, so renaming a category keeps its photos. */
export type GalleryCategory = { id: string; label: string };

/** Categories used by the built-in photos, and the CMS defaults until an admin saves their own. */
const DEFAULT_CATEGORY_IDS = ["reception", "rooms", "entrance", "team", "equipment"] as const;
type DefaultCategoryId = (typeof DEFAULT_CATEGORY_IDS)[number];

/** The `section_gallery` block of the unified CMS data. */
export type CmsGallery = {
  is_active?: boolean;
  content?: Array<{ language_id?: number; title?: string | null; subtitle?: string | null }>;
  /** Filter buttons in display order. */
  categories?: Array<{ id?: string | null; name_en?: string | null; name_ar?: string | null }> | null;
  photos?: Array<{
    image?: string | null;
    caption_en?: string | null;
    caption_ar?: string | null;
    /** The category id. */
    area?: string | null;
    branch?: string | null;
  }>;
} | null;

export type GalleryPhoto = {
  src: string;
  caption: string;
  category: string | null;
  categoryLabel: string | null;
  /** Short branch name ("Nasr City") when the photo is from one branch only. */
  branch: string | null;
};

export type GalleryData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
  /** Filter buttons: the categories that have photos, in the admin's order. */
  categories: GalleryCategory[];
};

export const GALLERY_UI: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    filterLabel: string;
    categories: Record<DefaultCategoryId, string>;
    open: string;
    more: string;
    close: string;
    previous: string;
    next: string;
    photoOf: string;
    swipeHint: string;
  }
> = {
  en: {
    eyebrow: "Inside the clinic",
    title: "Take a look around before your visit",
    subtitle: "Our reception, waiting areas and treatment rooms in New Cairo and Nasr City.",
    all: "All",
    filterLabel: "Filter photos",
    categories: {
      reception: "Reception & waiting",
      rooms: "Treatment rooms",
      entrance: "Entrance",
      team: "Our team",
      equipment: "Equipment",
    },
    open: "Open photo",
    more: "more",
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
    photoOf: "Photo {n} of {total}",
    swipeHint: "Swipe for more",
  },
  ar: {
    eyebrow: "داخل العيادة",
    title: "تعرّف على العيادة قبل زيارتك",
    subtitle: "الاستقبال ومناطق الانتظار وغرف العلاج في فرعي التجمع الخامس ومدينة نصر.",
    all: "الكل",
    filterLabel: "تصفية الصور",
    categories: {
      reception: "الاستقبال والانتظار",
      rooms: "غرف العلاج",
      entrance: "المدخل",
      team: "فريقنا",
      equipment: "الأجهزة",
    },
    open: "عرض الصورة",
    more: "صور أخرى",
    close: "إغلاق",
    previous: "الصورة السابقة",
    next: "الصورة التالية",
    photoOf: "صورة {n} من {total}",
    swipeHint: "اسحب لرؤية المزيد",
  },
};

/** Shown until photos are saved in the CMS: the clinic's own photos from /public/images/gallery. */
const DEFAULT_PHOTOS: Array<{
  file: string;
  en: string;
  ar: string;
  area: DefaultCategoryId;
  branch?: BranchId;
}> = [
  { file: "v-dental-clinic-entrance", en: "Clinic entrance", ar: "مدخل العيادة", area: "entrance" },
  { file: "v-dental-reception", en: "Reception", ar: "الاستقبال", area: "reception" },
  {
    file: "v-dental-treatment-room-patient-screen",
    en: "Treatment room with a patient screen",
    ar: "غرفة علاج مجهزة بشاشة للمريض",
    area: "rooms",
  },
  { file: "v-dental-treatment-room", en: "Treatment room", ar: "غرفة العلاج", area: "rooms" },
  {
    file: "v-dental-treatment-room-seating",
    en: "Seating corner in a treatment room",
    ar: "ركن الجلوس في غرفة العلاج",
    area: "rooms",
  },
  {
    file: "v-dental-clinic-417-sign",
    en: "Clinic 417 sign",
    ar: "لافتة العيادة رقم 417",
    area: "entrance",
    branch: "nasr-city",
  },
  {
    file: "v-dental-reception-waiting-area",
    en: "Reception and waiting area",
    ar: "الاستقبال ومنطقة الانتظار",
    area: "reception",
  },
];

const LANGUAGE_IDS: Record<Language, number> = { en: 1, ar: 2 };

function clean(value?: string | null) {
  const text = value?.trim();
  return text ? text : null;
}

function branchName(id: string | null | undefined, language: Language) {
  const branch = BRANCHES.find((item) => item.id === id);
  return branch ? branch.copy[language].short : null;
}

function defaultCategories(language: Language): GalleryCategory[] {
  return DEFAULT_CATEGORY_IDS.map((id) => ({ id, label: GALLERY_UI[language].categories[id] }));
}

/** The admin's categories with names in this language (or the other one); null if none saved. */
function cmsCategories(cms: CmsGallery | undefined, language: Language): GalleryCategory[] | null {
  if (!Array.isArray(cms?.categories)) return null;
  const other = language === "en" ? "ar" : "en";
  return cms.categories.flatMap((category) => {
    const id = clean(category?.id);
    const label = clean(category?.[`name_${language}`]) ?? clean(category?.[`name_${other}`]);
    return id && label ? [{ id, label }] : [];
  });
}

/**
 * The homepage gallery, or null when an admin has hidden it. Uses the CMS photos when there are
 * any, otherwise the built-in clinic photos; CMS title/subtitle override the default copy.
 */
export function resolveGallery(cms: CmsGallery | undefined, language: Language): GalleryData | null {
  if (cms && cms.is_active === false) return null;
  const ui = GALLERY_UI[language];

  const text = cms?.content?.find((item) => item.language_id === LANGUAGE_IDS[language]);
  const other = language === "en" ? "ar" : "en";

  const cmsList = cmsCategories(cms, language) ?? defaultCategories(language);
  const cmsLabels = new Map(cmsList.map((category) => [category.id, category.label]));

  const cmsPhotos: GalleryPhoto[] = (cms?.photos ?? []).flatMap((photo) => {
    const src = apiImageUrl(clean(photo.image));
    if (!src) return [];
    const id = clean(photo.area);
    const category = id && cmsLabels.has(id) ? id : null;
    const categoryLabel = category ? cmsLabels.get(category) ?? null : null;
    // Without a caption in this language, the category name ("Treatment rooms") reads better
    // than text in the other language.
    const caption =
      clean(photo[`caption_${language}`]) ?? categoryLabel ?? clean(photo[`caption_${other}`]) ?? ui.eyebrow;
    return [{ src, caption, category, categoryLabel, branch: branchName(photo.branch, language) }];
  });

  const [photos, list] = cmsPhotos.length
    ? [cmsPhotos, cmsList]
    : [
        DEFAULT_PHOTOS.map((photo) => ({
          src: `/images/gallery/${photo.file}.webp`,
          caption: photo[language],
          category: photo.area,
          categoryLabel: ui.categories[photo.area],
          branch: branchName(photo.branch, language),
        })),
        defaultCategories(language),
      ];

  return {
    eyebrow: ui.eyebrow,
    title: clean(text?.title) ?? ui.title,
    subtitle: clean(text?.subtitle) ?? ui.subtitle,
    photos,
    categories: list.filter((category) => photos.some((photo) => photo.category === category.id)),
  };
}
