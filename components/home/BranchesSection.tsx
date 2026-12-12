import { Clock, MapPin } from "lucide-react";
import { extractIframeSrc, normalizeLineBreaks } from "@/lib/unified-data";
import type { BranchItem } from "./types";
import type { Language } from "@/lib/unified-data";
import { t } from "@/lib/translations";
import { SERVICE_UI } from "@/lib/services";

type BranchesSectionProps = {
  branches: BranchItem[];
  language: Language;
};

export default function BranchesSection({ branches, language }: BranchesSectionProps) {
  // Both branches keep the same hours. They come from the site's shared text (also used on the branch
  // and service pages and in the schema) rather than the CMS field, so they are translated and can't
  // drift from the rest of the site.
  // "Saturday – Thursday, 2:00 PM – 10:00 PM" → days and times on their own lines, then Friday.
  const { hoursValue, fridayClosed } = SERVICE_UI[language];
  const hoursLines = [...hoursValue.split(/[,،]\s*/), fridayClosed];

  return (
    <section id="branches" className="bg-[#F7F5EA] py-16">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-2">
          {branches.map((branch, index) => {
            const iframeSrc = extractIframeSrc(branch.iframe) ?? branch.iframe ?? "";
            const addressLines = normalizeLineBreaks(branch.address) as string[];

            return (
              <div key={`${iframeSrc}-${index}`} className="overflow-hidden rounded-3xl border border-[#E5E7E0] bg-white shadow-sm">
                {iframeSrc && (
                  <div className="w-full overflow-hidden bg-white">
                    <iframe
                      src={iframeSrc}
                      className="h-full w-full border-0 aspect-[4/3] sm:aspect-[16/10]"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                )}
                <div className="grid gap-6 p-6 sm:grid-cols-2">
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#5E6F4C] text-white"
                    >
                      <Clock className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h5 className="m-0 pt-3 text-sm font-semibold leading-5 text-[#2F3C2B]" data-translate="branch.working_hours">
                        {t(language, "branch.working_hours")}
                      </h5>
                      <p className="mb-0 mt-1.5 text-sm leading-relaxed text-[#6C7A65]">
                        {hoursLines.map((line, lineIndex) => (
                          <span key={line}>
                            {line}
                            {lineIndex < hoursLines.length - 1 && <br />}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#C9A26A] text-white"
                    >
                      <MapPin className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      <h5 className="m-0 pt-3 text-sm font-semibold leading-5 text-[#2F3C2B]" data-translate="branch.office_address">
                        {t(language, "branch.office_address")}
                      </h5>
                      <p className="mb-0 mt-1.5 text-sm leading-relaxed text-[#6C7A65]">
                        {addressLines.map((line: string, lineIndex: number) => (
                          <span key={`${line}-${lineIndex}`}>
                            {line}
                            {lineIndex < addressLines.length - 1 && <br />}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

