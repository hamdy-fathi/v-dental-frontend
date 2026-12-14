import type { Language } from "@/lib/unified-data";

export type ServiceStep = { title: string; text: string };
export type ServiceFaq = { question: string; answer: string };

/** One language's text for a treatment (admin → Services). */
export type ServiceText = {
  /** Name in menus, cards, the footer, the breadcrumb and the service schema. */
  name: string;
  /** One sentence for the branch pages and the "Other treatments" cards. */
  summary: string;
  /** Label of the "Jump to" link on the services page. */
  short: string;
  /** Text of the booking button. */
  book: string;
  /** Paragraph on the services page and under "About the treatment". */
  description: string;
  /** "Is it right for you?" points. */
  good_for: string[];
  /** H1 of the treatment's page. */
  h1: string;
  /** Intro under the H1. */
  lead: string;
  /** How the treatment works, in order. */
  steps: ServiceStep[];
  /** The treatment's questions; the first one also goes in the services page FAQ. */
  faqs: ServiceFaq[];
  seo_title: string;
  seo_description: string;
};

/** A treatment as the CMS sends it (GET clinic-services/active), in display order. */
export type ServiceRecord = {
  /** Page address: /services/<slug>. */
  slug: string;
  /** An upload name, or a photo in /public (/images/services/...); null when none is set. */
  image: string | null;
  content: Record<Language, ServiceText>;
  /** Doctors whose title contains one of these words are the treatment's specialists. */
  doctor_keywords: string[];
  /** Words in a before & after case description that point to this treatment. */
  case_keywords: string[];
  /** Related blog posts (public slugs); the first published one is the "Read our guide" link. */
  blog_slugs: string[];
};
