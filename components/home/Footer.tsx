"use client";

import { useSearchParams } from "next/navigation";
import { Facebook, Instagram } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import { BRANCHES } from "@/lib/branches";
import { normalizeLanguage, withLanguage as localizedHref } from "@/lib/i18n";
import { t } from "@/lib/translations";
import type { Language } from "@/lib/unified-data";

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

type HomeFooterProps = {
  storeDescription: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  /** Visible treatments in order (admin → Services), named in both languages. */
  services: Array<{ slug: string; name: Record<Language, string> }>;
};

export type { HomeFooterProps };

export default function HomeFooter({ storeDescription, instagramUrl, facebookUrl, tiktokUrl, services }: HomeFooterProps) {
  const currentYear = new Date().getFullYear();
  const searchParams = useSearchParams();
  const language = normalizeLanguage(searchParams?.get("lang"));
  const withLanguage = (href: string) => localizedHref(href, language);

  return (
    <footer className="bg-[#5f724f] py-12 text-white">
      <div className="container">
        <div className="grid gap-8 text-center sm:grid-cols-2 sm:text-start lg:grid-cols-[1.2fr_0.8fr_1fr_0.9fr]">
          <div>
            <TransitionLink href={withLanguage("/")} className="inline-flex items-center">
              <img src="/svg/logo-light.svg" alt="V Dental Clinics" width="150" height="60" className="h-12 w-auto" />
            </TransitionLink>
            <p className="mt-4 text-sm text-white/80">
              <span className="font-semibold text-white">V Dental Clinics</span> {storeDescription}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">{t(language, "footer.quick_links")}</h4>
            <ul className="mt-4 space-y-2 list-none p-0 text-sm text-white/80">
              <li>
                <TransitionLink href={withLanguage("/")} className="text-white/90 hover:text-white">{t(language, "nav.home")}</TransitionLink>
              </li>
              <li>
                <TransitionLink href={withLanguage("/about")} className="text-white/90 hover:text-white">{t(language, "nav.about")}</TransitionLink>
              </li>
              <li>
                <TransitionLink href={withLanguage("/services")} className="text-white/90 hover:text-white">{t(language, "nav.services")}</TransitionLink>
              </li>
              <li>
                <TransitionLink href={withLanguage("/before-after")} className="text-white/90 hover:text-white">
                  {t(language, "nav.before_after")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink href={withLanguage("/blogs")} className="text-white/90 hover:text-white">{t(language, "nav.blogs")}</TransitionLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">{t(language, "footer.services")}</h4>
            <ul className="mt-4 space-y-2 list-none p-0 text-sm text-white/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <TransitionLink href={withLanguage(`/services/${service.slug}`)} className="text-white/90 hover:text-white">
                    {service.name[language]}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">{t(language, "footer.branches")}</h4>
            <ul className="mt-4 space-y-3 list-none p-0 text-sm text-white/80">
              {BRANCHES.map((branch) => (
                <li key={branch.id}>
                  <TransitionLink href={withLanguage(branch.path)} className="font-semibold text-white/90 hover:text-white">
                    {branch.copy[language].name}
                  </TransitionLink>
                  <p className="mb-0 mt-1 text-xs text-white/70">{branch.copy[language].address}</p>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.15em] text-white">{t(language, "footer.social")}</h4>
            <div className="mt-4 flex items-center justify-center gap-3 text-white/90 sm:justify-start">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white/90 transition-colors hover:border-white hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white/90 transition-colors hover:border-white hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={tiktokUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white/90 transition-colors hover:border-white hover:text-white"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 border-t border-white/30 pt-6 text-center text-xs uppercase tracking-[0.18em] text-white/70 md:justify-between md:text-start">
          <p>
            © {currentYear} <span className="text-white">V Dental Clinics</span>
          </p>
          <span>{t(language, "footer.copyright")}</span>
        </div>
      </div>
    </footer>
  );
}

