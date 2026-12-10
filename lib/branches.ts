import type { BranchItem, DoctorItem } from "@/components/home/types";
import type { Language } from "@/lib/unified-data";

export type BranchId = "new-cairo" | "nasr-city";

type BranchCopy = {
  /** Branch name as shown on the page (keep in line with the Google Business Profile). */
  name: string;
  /** Short place name for buttons and headings ("New Cairo"). */
  short: string;
  area: string;
  address: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  intro: string[];
  directions: string[];
};

export type Branch = {
  id: BranchId;
  path: `/${BranchId}`;
  /** Exact name on the Google Business Profile (from the CMS map embed). */
  businessName: string;
  /**
   * The branch's own phone number for calls, when it differs from the clinic's main number (the CMS
   * store phone). WhatsApp booking stays on the main number. Keep it the same as on the branch's
   * Google Business Profile.
   */
  phone?: string;
  streetAddress: string;
  addressLocality: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  /** Google Maps place link (from the CMS map embed). */
  mapsUrl: string;
  /** Words that identify this branch in the CMS branch address. */
  cmsAddressKeywords: string[];
  copy: Record<Language, BranchCopy>;
};

export const BRANCHES: Branch[] = [
  {
    id: "new-cairo",
    path: "/new-cairo",
    businessName: "V Dental Clinics",
    streetAddress: "Clinic 121, The Fount Mall, Abdullah Ibn Salamah St.",
    addressLocality: "New Cairo",
    postalCode: "11865",
    latitude: 30.034657,
    longitude: 31.482618,
    mapsUrl: "https://www.google.com/maps?cid=7674280289262839077",
    cmsAddressKeywords: ["new cairo", "fount", "التجمع"],
    copy: {
      en: {
        name: "New Cairo branch",
        short: "New Cairo",
        area: "New Cairo (Fifth Settlement)",
        address:
          "Clinic 121, The Fount Mall, Abdullah Ibn Salamah St., New Cairo, Cairo",
        seoTitle: "Dentist in New Cairo – V Dental Clinics, The Fount Mall",
        seoDescription:
          "V Dental Clinics New Cairo: specialist dentists at The Fount Mall, Fifth Settlement. Open Sat–Thu 2–10 PM. Book on WhatsApp or call +20 105 080 0531.",
        h1: "V Dental Clinics New Cairo – Dental Clinic in the Fifth Settlement",
        subtitle: "Clinic 121, The Fount Mall, Abdullah Ibn Salamah St.",
        intro: [
          "Our New Cairo branch is inside The Fount Mall in the Fifth Settlement. Specialist dentists and consultants cover every treatment, from check-ups, cleaning and fillings to implants, veneers, orthodontics and children's dentistry.",
          "Book a consultation on WhatsApp or by phone, and tell us you'd like the New Cairo branch.",
        ],
        directions: [
          "We're in Clinic 121 inside The Fount Mall on Abdullah Ibn Salamah Street, New Cairo.",
          'Search "V Dental Clinics" in Google Maps or use the directions button for turn-by-turn navigation.',
        ],
      },
      ar: {
        name: "فرع التجمع الخامس",
        short: "التجمع الخامس",
        area: "التجمع الخامس، القاهرة الجديدة",
        address:
          "عيادة 121، ذا فاونت مول (The Fount Mall)، شارع عبد الله بن سلامة، التجمع الخامس، القاهرة الجديدة",
        seoTitle: "دكتور أسنان في التجمع الخامس – V Dental Clinics",
        seoDescription:
          "فرع V Dental Clinics بالتجمع الخامس داخل ذا فاونت مول: أطباء أسنان متخصصون. مفتوح السبت–الخميس 2–10 مساءً. احجز عبر واتساب أو اتصل 01050800531.",
        h1: "V Dental Clinics التجمع الخامس – عيادة أسنان في القاهرة الجديدة",
        subtitle: "عيادة 121، ذا فاونت مول، شارع عبد الله بن سلامة",
        intro: [
          "يقع فرعنا في التجمع الخامس داخل ذا فاونت مول (The Fount Mall). يضم الفرع أطباء أسنان متخصصين واستشاريين في جميع التخصصات، من الكشف والتنظيف والحشوات إلى زراعة الأسنان والفينير والتقويم وطب أسنان الأطفال.",
          "احجز استشارتك عبر واتساب أو بالاتصال، واذكر أنك تفضّل فرع التجمع الخامس.",
        ],
        directions: [
          "نحن في عيادة 121 داخل ذا فاونت مول بشارع عبد الله بن سلامة، التجمع الخامس.",
          'ابحث عن "V Dental Clinics" على خرائط جوجل أو استخدم زر الاتجاهات للوصول بسهولة.',
        ],
      },
    },
  },
  {
    id: "nasr-city",
    path: "/nasr-city",
    phone: "+201080979977",
    businessName: "V Dental Clinics Nasr City",
    streetAddress: "Clinic 417, Medical Center 3",
    addressLocality: "Nasr City",
    postalCode: "4450113",
    latitude: 30.059419,
    longitude: 31.365957,
    mapsUrl: "https://www.google.com/maps?cid=13576372414351112345",
    cmsAddressKeywords: ["nasr", "مدينة نصر"],
    copy: {
      en: {
        name: "Nasr City branch",
        short: "Nasr City",
        area: "Nasr City",
        address: "Clinic 417, Medical Center 3, Nasr City, Cairo",
        seoTitle: "Dentist in Nasr City – V Dental Clinics",
        seoDescription:
          "V Dental Clinics Nasr City: specialist dentists at Medical Center 3, Clinic 417. Open Sat–Thu 2–10 PM. Book on WhatsApp or call +20 108 097 9977.",
        h1: "V Dental Clinics Nasr City – Dental Clinic in Nasr City, Cairo",
        subtitle: "Clinic 417, Medical Center 3, Nasr City",
        intro: [
          "Our Nasr City branch is in Clinic 417 at Medical Center 3. Specialist dentists and consultants offer the full range of treatments, from check-ups, cleaning and fillings to implants, veneers, orthodontics and children's dentistry.",
          "Book a consultation on WhatsApp or by phone, and tell us you'd like the Nasr City branch.",
        ],
        directions: [
          "We're in Clinic 417, Medical Center 3, Nasr City.",
          'Search "V Dental Clinics Nasr City" in Google Maps or use the directions button for turn-by-turn navigation.',
        ],
      },
      ar: {
        name: "فرع مدينة نصر",
        short: "مدينة نصر",
        area: "مدينة نصر",
        address: "عيادة 417، Medical Center 3، مدينة نصر، القاهرة",
        seoTitle: "دكتور أسنان في مدينة نصر – V Dental Clinics",
        seoDescription:
          "فرع V Dental Clinics بمدينة نصر، عيادة 417 بالمركز الطبي 3: أطباء أسنان متخصصون. مفتوح السبت–الخميس 2–10 مساءً. احجز عبر واتساب أو اتصل 01080979977.",
        h1: "V Dental Clinics مدينة نصر – عيادة أسنان في مدينة نصر",
        subtitle: "عيادة 417، Medical Center 3، مدينة نصر",
        intro: [
          "يقع فرعنا في مدينة نصر بعيادة 417 في Medical Center 3. يقدّم الفرع جميع خدمات طب الأسنان على يد أطباء متخصصين واستشاريين، من الكشف والتنظيف والحشوات إلى زراعة الأسنان والفينير والتقويم وطب أسنان الأطفال.",
          "احجز استشارتك عبر واتساب أو بالاتصال، واذكر أنك تفضّل فرع مدينة نصر.",
        ],
        directions: [
          "نحن في عيادة 417، Medical Center 3، مدينة نصر.",
          'ابحث عن "V Dental Clinics Nasr City" على خرائط جوجل أو استخدم زر الاتجاهات للوصول بسهولة.',
        ],
      },
    },
  },
];

export const BRANCH_UI: Record<
  Language,
  {
    branches: string;
    address: string;
    phone: string;
    /** Label when the branch has its own call-only number. */
    phoneOnly: string;
    directions: string;
    getDirections: string;
    mapTitle: string;
    photosTitle: string;
    doctorsTitle: string;
    teamTitle: string;
    doctorsFallback: string;
    treatmentsTitle: string;
    otherBranch: string;
    visitBranch: string;
    /** "{name}" is replaced with the branch's short name. */
    bookAt: string;
    bookTitle: string;
    bookText: string;
    closerTo: string;
    treatmentsAt: string;
    allServices: string;
  }
> = {
  en: {
    branches: "Branches",
    address: "Address",
    phone: "Phone & WhatsApp",
    phoneOnly: "Phone",
    directions: "How to find us",
    getDirections: "Get directions",
    mapTitle: "Map",
    photosTitle: "Inside the clinic",
    doctorsTitle: "Dentists at this branch",
    teamTitle: "Our dentists",
    doctorsFallback:
      "Ask us on WhatsApp which of our dentists are available at this branch.",
    treatmentsTitle: "Treatments",
    otherBranch: "Our other branch",
    visitBranch: "View branch",
    bookAt: "Book at {name}",
    bookTitle: "Book your visit at {name}",
    bookText:
      "Message us on WhatsApp or call, and we’ll find a time that suits you.",
    closerTo: "Closer to {name}?",
    treatmentsAt: "Treatments at {name}",
    allServices: "All services",
  },
  ar: {
    branches: "الفروع",
    address: "العنوان",
    phone: "الهاتف وواتساب",
    phoneOnly: "الهاتف",
    directions: "كيف تصل إلينا",
    getDirections: "الاتجاهات على الخريطة",
    mapTitle: "الخريطة",
    photosTitle: "من داخل العيادة",
    doctorsTitle: "أطباء هذا الفرع",
    teamTitle: "أطباؤنا",
    doctorsFallback:
      "راسلنا على واتساب لمعرفة أي من أطبائنا متاح في هذا الفرع.",
    treatmentsTitle: "العلاجات",
    otherBranch: "فرعنا الآخر",
    visitBranch: "صفحة الفرع",
    bookAt: "احجز في فرع {name}",
    bookTitle: "احجز زيارتك في فرع {name}",
    bookText: "راسلنا على واتساب أو اتصل بنا، وسنحدد لك الموعد المناسب.",
    closerTo: "أقرب إلى {name}؟",
    treatmentsAt: "العلاجات في فرع {name}",
    allServices: "كل الخدمات",
  },
};

export function getBranch(id: BranchId): Branch {
  const branch = BRANCHES.find((item) => item.id === id);
  if (!branch) throw new Error(`Unknown branch ${id}`);
  return branch;
}

/** CMS branch entry (map embed, photos) for this branch, matched on the address text. */
export function cmsBranchFor(
  branch: Branch,
  cmsBranches: BranchItem[],
): BranchItem | undefined {
  return cmsBranches.find((item) => {
    const address = (item.address ?? "").toLowerCase();
    return branch.cmsAddressKeywords.some((keyword) =>
      address.includes(keyword),
    );
  });
}

/**
 * Doctors tagged with this branch in the admin ("Branches" on each doctor). Until any doctor is
 * tagged, returns the whole team with `tagged: false` so the page can say so.
 */
export function doctorsForBranch(branch: Branch, doctors: DoctorItem[]) {
  const tagged = doctors.filter((doctor) =>
    doctor.branches?.includes(branch.id),
  );
  return tagged.length
    ? { doctors: tagged, tagged: true }
    : { doctors, tagged: false };
}
