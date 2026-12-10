import type { ReactNode } from "react";
import { FloatingActions, HomeFooter, HomeHeader } from "@/components/home";
import LanguageClientInit from "@/components/LanguageClientInit";
import type { loadSiteData } from "@/lib/page-data";
import type { Language } from "@/lib/unified-data";

export type SiteChrome = Awaited<ReturnType<typeof loadSiteData>>["chrome"];

/** Header, footer and floating buttons shared by the service and branch pages. */
export default function PageShell({
  language,
  chrome,
  children,
}: {
  language: Language;
  chrome: SiteChrome;
  children: ReactNode;
}) {
  return (
    <div className="page-wraper">
      <LanguageClientInit language={language} />
      <HomeHeader
        phone={chrome.phone}
        email={chrome.email}
        instagramUrl={chrome.instagramUrl}
        facebookUrl={chrome.facebookUrl}
        whatsappUrl={chrome.whatsappUrl}
        language={language}
      />
      <main className="page-content site-page pt-32">{children}</main>
      <HomeFooter
        storeDescription={chrome.storeDescription}
        instagramUrl={chrome.instagramUrl}
        facebookUrl={chrome.facebookUrl}
        tiktokUrl={chrome.tiktokUrl}
      />
      <FloatingActions phone={chrome.phone} />
    </div>
  );
}
