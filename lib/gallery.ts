import { BRANCHES, type BranchId } from "@/lib/branches";
import { apiImageUrl, type Language } from "@/lib/unified-data";

/** Where a photo was taken; each area present becomes a filter button. Same list as the CMS. */
export type GalleryArea = "reception" | "rooms" | "entrance" | "team" | "equipment";

/** The `section_gallery` block of the unified CMS data. */
export type CmsGallery = {
  is_active?: boolean;
  content?: Array<{ language_id?: number; title?: string | null; subtitle?: string | null }>;
  photos?: Array<{
    image?: string | null;
    caption_en?: string | null;
    caption_ar?: string | null;
    area?: string | null;
    branch?: string | null;
  }>;
} | null;

export type GalleryPhoto = {
  src: string;
  caption: string;
  area: GalleryArea | null;
  /** Short branch name ("Nasr City") when the photo is from one branch only. */
  branch: string | null;
};

export type GalleryData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
};

const AREAS: GalleryArea[] = ["reception", "rooms", "entrance", "team", "equipment"];

export const GALLERY_UI: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    filterLabel: string;
    areas: Record<GalleryArea, string>;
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
    areas: {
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
    areas: {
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
  area: GalleryArea;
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

function asArea(value: string | null | undefined): GalleryArea | null {
  return AREAS.includes(value as GalleryArea) ? (value as GalleryArea) : null;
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

  const cmsPhotos: GalleryPhoto[] = (cms?.photos ?? []).flatMap((photo) => {
    const src = apiImageUrl(clean(photo.image));
    if (!src) return [];
    const area = asArea(photo.area);
    // Without a caption in this language, the area name ("Treatment rooms") reads better than
    // text in the other language.
    const caption =
      clean(photo[`caption_${language}`]) ??
      (area ? ui.areas[area] : null) ??
      clean(photo[`caption_${other}`]) ??
      ui.eyebrow;
    return [{ src, caption, area, branch: branchName(photo.branch, language) }];
  });

  const photos = cmsPhotos.length
    ? cmsPhotos
    : DEFAULT_PHOTOS.map((photo) => ({
        src: `/images/gallery/${photo.file}.webp`,
        caption: photo[language],
        area: photo.area,
        branch: branchName(photo.branch, language),
      }));

  return {
    eyebrow: ui.eyebrow,
    title: clean(text?.title) ?? ui.title,
    subtitle: clean(text?.subtitle) ?? ui.subtitle,
    photos,
  };
}

/** Areas that have photos, in a fixed order, for the filter buttons. */
export function galleryAreas(photos: GalleryPhoto[]): GalleryArea[] {
  return AREAS.filter((area) => photos.some((photo) => photo.area === area));
}
