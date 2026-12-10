"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import type { Language } from "@/lib/unified-data";
import { applyLanguage } from "@/lib/language-client";
import TransitionLink from "@/components/TransitionLink";
import { reportCallConversion } from "@/lib/gtag";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import { telHref } from "@/lib/contact";
import { withLanguage as localizedHref } from "@/lib/i18n";
import { t } from "@/lib/translations";

type HomeHeaderProps = {
  phone: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  whatsappUrl: string;
  language: Language;
};

const navItems = [
  { href: "/", label: "Home", translateKey: "nav.home" },
  { href: "/about", label: "About", translateKey: "nav.about" },
  { href: "/services", label: "Services", translateKey: "nav.services" },
  { href: "/before-after", label: "Before & After", translateKey: "nav.before_after" },
  { href: "/blogs", label: "Blogs", translateKey: "nav.blogs" },
];

export default function HomeHeader({
  phone,
  email,
  instagramUrl,
  facebookUrl,
  whatsappUrl,
  language,
}: HomeHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [activeLanguage, setActiveLanguage] = useState<Language>(language);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement | null>(null);

  const normalizeLanguage = (value: string | null): Language | null => {
    if (value === "ar") return "ar";
    if (value === "en") return "en";
    return null;
  };

  const safePathname = pathname ?? "/";

  const withLanguage = (href: string) => localizedHref(href, activeLanguage);
  const tel = telHref(phone);

  const syncLanguage = useCallback(
    (nextLanguage: Language) => {
    setActiveLanguage(nextLanguage);
    applyLanguage(nextLanguage);

    const params = new URLSearchParams(searchParams?.toString());
    params.set("lang", nextLanguage);
      const query = params.toString();
      router.push(query ? `${safePathname}?${query}` : safePathname);
    },
    [router, safePathname, searchParams]
  );

  useEffect(() => {
    setActiveLanguage(language);
  }, [language]);

  useEffect(() => {
    const saved = normalizeLanguage(typeof window !== "undefined" ? localStorage.getItem("language") : null);
    const urlLanguage = normalizeLanguage(searchParams?.get("lang") ?? null);

    if (!urlLanguage && saved && saved !== activeLanguage) {
      syncLanguage(saved);
      return;
    }

    if (urlLanguage && urlLanguage !== activeLanguage) {
      setActiveLanguage(urlLanguage);
      applyLanguage(urlLanguage);
    }
  }, [activeLanguage, searchParams, syncLanguage]);

  useEffect(() => {
    function handleScroll() {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 16) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }
      if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current + 6) {
        setIsVisible(false);
      }
      lastScrollY.current = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement;
      if (sidebarRef.current && !sidebarRef.current.contains(target) && !target.closest('[data-mobile-menu-button]')) {
        setIsMobileMenuOpen(false);
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClick);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isMobileMenuOpen]);

  return (
    <>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm xl:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <div
        ref={sidebarRef}
        className={`fixed top-0 right-0 z-50 h-full w-80 max-w-[85vw] bg-[#5f724f] text-white transform transition-transform duration-300 ease-in-out xl:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/20 p-6">
              <TransitionLink href={withLanguage("/")} className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
              <Image src="/svg/logo-light.svg" alt="V Dental Clinics" width={200} height={60} className="h-12 w-auto" priority />
              </TransitionLink>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-sm transition-colors hover:bg-white/20 active:scale-95"
              aria-label="Close menu"
            >
              <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-6">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <TransitionLink
                  key={item.label}
                  href={withLanguage(item.href)}
                  className="rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-[0.08em] transition-colors hover:bg-white/15 text-white/90 hover:text-white"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span data-translate={item.translateKey}>{t(activeLanguage, item.translateKey)}</span>
                </TransitionLink>
              ))}
            </div>
          </nav>

          <div className="space-y-3 border-t border-white/20 p-6">
            <Button variant="outline" size="sm" className="w-full justify-center border-white/40 text-white hover:bg-white/15" asChild>
              <a
                href={tel}
                data-translate="button.call_now"
                onClick={(event) => {
                  reportCallConversion(tel);
                  event.preventDefault();
                }}
              >
                {t(activeLanguage, "button.call_now")}
              </a>
            </Button>
            <Button
              size="sm"
              className="w-full justify-center rounded-full bg-white px-5 text-[#5f724f] shadow-sm hover:bg-[#efe9d7]"
              asChild
            >
              <TrackedWhatsAppLink href={whatsappUrl} data-translate="button.appointment">
                {t(activeLanguage, "button.appointment")}
              </TrackedWhatsAppLink>
            </Button>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-6 sm:px-6 lg:px-8">
        <header
          className={`relative w-full max-w-6xl rounded-3xl border border-white/15 bg-[#5f724f] px-6 py-5 text-white backdrop-blur transition-all duration-300 sm:px-8 lg:px-10 ${
            isVisible && !isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
          }`}
        >
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
            <div className="flex items-center justify-between">
              <TransitionLink href={withLanguage("/")} className="flex items-center">
                <div className="flex items-center">
                  <Image src="/svg/logo-light.svg" alt="V Dental Clinics" width={220} height={60} className="h-12 w-auto object-contain" priority />
                </div>
              </TransitionLink>

              <div className="flex items-center gap-3 xl:hidden">
                <div className="lang-switch-container">
                  <button
                    type="button"
                    onClick={() => syncLanguage("en")}
                    className={`lang-switch-button lang-switch-button--compact ${
                      activeLanguage === "en" ? "lang-switch-button--active" : ""
                    }`}
                    aria-pressed={activeLanguage === "en"}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => syncLanguage("ar")}
                    className={`lang-switch-button lang-switch-button--compact ${
                      activeLanguage === "ar" ? "lang-switch-button--active" : ""
                    }`}
                    aria-pressed={activeLanguage === "ar"}
                  >
                    AR
                  </button>
                </div>
                <button
                  data-mobile-menu-button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-sm transition-colors hover:bg-white/20 active:scale-95"
                  aria-label="Open menu"
                >
                  <svg className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>

            <nav className="hidden flex-1 items-center justify-between gap-4 whitespace-nowrap text-[15px] font-medium uppercase tracking-[0.08em] xl:flex">
              <div className="flex items-center gap-6">
                {navItems.map((item) => (
                  <TransitionLink key={item.label} href={withLanguage(item.href)} className="text-white/90 hover:text-white">
                    <span data-translate={item.translateKey}>{t(activeLanguage, item.translateKey)}</span>
                  </TransitionLink>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <div className="lang-switch-container">
                  <button
                    type="button"
                    onClick={() => syncLanguage("en")}
                    className={`lang-switch-button lang-switch-button--compact ${
                      activeLanguage === "en" ? "lang-switch-button--active" : ""
                    }`}
                    aria-pressed={activeLanguage === "en"}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => syncLanguage("ar")}
                    className={`lang-switch-button lang-switch-button--compact ${
                      activeLanguage === "ar" ? "lang-switch-button--active" : ""
                    }`}
                    aria-pressed={activeLanguage === "ar"}
                  >
                    AR
                  </button>
                </div>
                <Button variant="outline" size="sm" className="border-white/40 text-white hover:bg-white/15" asChild>
                  <a
                    href={tel}
                    data-translate="button.call_now"
                    onClick={(event) => {
                      reportCallConversion(tel);
                      event.preventDefault();
                    }}
                  >
                    {t(activeLanguage, "button.call_now")}
                  </a>
                </Button>
                <Button
                  size="sm"
                  className="rounded-full bg-white px-5 text-[#5f724f] shadow-sm hover:bg-[#efe9d7]"
                  asChild
                >
                  <TrackedWhatsAppLink href={whatsappUrl} data-translate="button.appointment">
                    {t(activeLanguage, "button.appointment")}
                  </TrackedWhatsAppLink>
                </Button>
              </div>
            </nav>
          </div>

        </header>
      </div>
    </>
  );
}

