import { optimizedImage } from "@/lib/images";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/site/PageShell";
import TrackedCallLink from "@/components/TrackedCallLink";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import {
  ArrowIcon,
  Avatar,
  ChatIcon,
  ClockIcon,
  EYEBROW,
  H2,
  LIGHT,
  OUTLINE,
  OUTLINE_LIGHT,
  PRIMARY,
  PhoneIcon,
  PinIcon,
  WRAP,
} from "@/components/site/blocks";
import {
  BRANCHES,
  BRANCH_UI,
  cmsBranchFor,
  doctorsForBranch,
  getBranch,
  type BranchId,
} from "@/lib/branches";
import {
  branchBookingMessage,
  formatPhone,
  telHref,
  whatsappHref,
} from "@/lib/contact";
import { normalizeLanguage, withLanguage } from "@/lib/i18n";
import { loadSiteData } from "@/lib/page-data";
import { CRUMB_LABELS, branchSchema, breadcrumbSchema } from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import { SERVICE_UI, serviceHref, serviceText } from "@/lib/services";
import { fetchServices } from "@/lib/services/data";
import { apiImageUrl, extractIframeSrc } from "@/lib/unified-data";

export type BranchPageProps = {
  searchParams?: Promise<{ lang?: string }>;
};

/** Shown in the header until the clinic uploads branch photos in the admin. */
const FALLBACK_PHOTO = "/images/services/v-dental-clinics-team.webp";

const fill = (template: string, name: string) =>
  template.replace("{name}", name);

export async function branchMetadata(
  id: BranchId,
  { searchParams }: BranchPageProps,
): Promise<Metadata> {
  const branch = getBranch(id);
  const language = normalizeLanguage((await searchParams)?.lang);
  const copy = branch.copy[language];
  return buildPageMetadata({
    path: branch.path,
    lang: language,
    title: copy.seoTitle,
    description: copy.seoDescription,
  });
}

export default async function BranchPage({
  id,
  searchParams,
}: { id: BranchId } & BranchPageProps) {
  const branch = getBranch(id);
  const language = normalizeLanguage((await searchParams)?.lang);
  const rtl = language === "ar";
  const copy = branch.copy[language];
  const ui = BRANCH_UI[language];
  const serviceUi = SERVICE_UI[language];
  const other = BRANCHES.find((item) => item.id !== branch.id)!;

  const [{ chrome, sameAs, doctors, cmsBranches }, services] = await Promise.all([
    loadSiteData(language),
    fetchServices(),
  ]);
  const cmsBranch = cmsBranchFor(branch, cmsBranches);
  const mapSrc = extractIframeSrc(cmsBranch?.iframe);
  const photos = (cmsBranch?.images ?? [])
    .map((image) => apiImageUrl(image))
    .filter((url): url is string => Boolean(url));
  const gallery = photos.slice(1);
  const branchDoctors = doctorsForBranch(branch, doctors);
  // The WhatsApp message stays in Arabic (the clinic's chosen pre-fill), naming the branch.
  const bookingUrl = whatsappHref(
    chrome.phone,
    branchBookingMessage(branch.copy.ar.name),
  );
  // Calls go to the branch's own number when it has one; WhatsApp stays on the main number.
  const callPhone = branch.phone ?? chrome.phone;
  const phoneLabel = formatPhone(callPhone);

  const crumbs = [
    { name: CRUMB_LABELS[language].home, path: "/" },
    { name: copy.name, path: branch.path },
  ];

  return (
    <PageShell language={language} chrome={chrome} callPhone={branch.phone}>
      <JsonLd data={breadcrumbSchema(crumbs, language)} />
      <JsonLd
        data={branchSchema(branch, {
          phone: chrome.phone,
          sameAs,
          lang: language,
          images: photos,
        })}
      />

      {/* Hero: the cream background runs up behind the fixed header. */}
      <section className="-mt-32 bg-[#F7F5EA] pb-[84px] pt-[calc(8rem+2.5rem)] lg:pt-[calc(8rem+4rem)]">
        <div
          className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14`}
        >
          <div className="flex flex-col gap-5 text-start">
            <nav aria-label="Breadcrumb">
              <ol className="flex list-none flex-wrap gap-2 p-0 text-[13px] text-[#4B5A45]">
                <li>
                  <Link
                    href={withLanguage("/", language)}
                    className="hover:text-[#2F3C2B]"
                  >
                    {CRUMB_LABELS[language].home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{copy.name}</li>
              </ol>
            </nav>
            <p className={EYEBROW}>{copy.area}</p>
            <h1 className="text-[32px] font-semibold leading-[1.1] text-[#2F3C2B] [text-wrap:balance] sm:text-[40px] lg:text-[46px]">
              {copy.h1}
            </h1>
            <p className="max-w-[540px] text-[17px] leading-[1.65] text-[#4B5A45] sm:text-[18px]">
              {copy.intro[0]}
            </p>
            <div className="flex flex-wrap gap-3 pt-1.5">
              <TrackedWhatsAppLink href={bookingUrl} className={PRIMARY}>
                <ChatIcon />
                {fill(ui.bookAt, copy.short)}
              </TrackedWhatsAppLink>
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={OUTLINE}
              >
                <PinIcon />
                {ui.getDirections}
              </a>
            </div>
          </div>
          <img
            {...optimizedImage(
              photos[0] ?? FALLBACK_PHOTO,
              "(min-width: 1024px) 560px, 92vw",
            )}
            fetchPriority="high"
            alt={
              photos[0]
                ? `${branch.businessName} – ${copy.short}`
                : rtl
                  ? "فريق أطباء V Dental Clinics"
                  : "The V Dental Clinics team"
            }
            width={1200}
            height={800}
            className="h-[260px] w-full rounded-[28px] object-cover sm:h-[340px] lg:h-[400px]"
          />
        </div>
      </section>

      <section className={`${WRAP} relative -mt-7`}>
        <dl className="grid gap-4 md:grid-cols-3">
          <div className="flex items-start gap-4 rounded-[22px] border border-solid border-[#E3E1D3] bg-white p-6 text-start">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#E8EFE1] text-[#2F3C2B]"
            >
              <PinIcon size={20} />
            </span>
            <div>
              <dt className="mb-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4B5A45]">
                {ui.address}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#2F3C2B]">
                <address className="not-italic">{copy.address}</address>
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-[22px] border border-solid border-[#E3E1D3] bg-white p-6 text-start">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#E8EFE1] text-[#2F3C2B]"
            >
              <ClockIcon size={20} />
            </span>
            <div>
              <dt className="mb-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4B5A45]">
                {serviceUi.hours}
              </dt>
              <dd className="text-[15px] leading-relaxed text-[#2F3C2B]">
                {serviceUi.hoursValue}
                <br />
                {serviceUi.fridayClosed}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-[22px] border border-solid border-[#E3E1D3] bg-white p-6 text-start">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#E8EFE1] text-[#2F3C2B]"
            >
              <PhoneIcon size={20} />
            </span>
            <div>
              <dt className="mb-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#4B5A45]">
                {branch.phone ? ui.phoneOnly : ui.phone}
              </dt>
              <dd className="text-[15px] leading-relaxed">
                <TrackedCallLink
                  href={telHref(callPhone)}
                  className="font-semibold text-[#2F3C2B] hover:text-[#5E734D]"
                >
                  <span dir="ltr">{phoneLabel}</span>
                </TrackedCallLink>
              </dd>
            </div>
          </div>
        </dl>
      </section>

      <section className="py-16 lg:py-20">
        <div
          className={`${WRAP} grid items-center gap-10 ${mapSrc ? "lg:grid-cols-[0.85fr_1.15fr] lg:gap-14" : ""}`}
        >
          <div className="flex flex-col gap-4 text-start">
            <h2 className={H2}>{ui.directions}</h2>
            {copy.directions.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-[1.75] text-[#4B5A45]"
              >
                {paragraph}
              </p>
            ))}
            <div className="pt-1.5">
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={PRIMARY}
              >
                <PinIcon />
                {ui.getDirections}
              </a>
            </div>
          </div>
          {mapSrc && (
            <iframe
              src={mapSrc}
              title={`${ui.mapTitle}: ${branch.businessName} – ${copy.short}`}
              className="h-[300px] w-full rounded-[28px] border-0 lg:h-[360px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          )}
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className={`${WRAP} flex flex-col gap-7 text-start`}>
            <h2 className={H2}>{ui.photosTitle}</h2>
            <ul
              className={`grid list-none gap-4 p-0 ${
                gallery.length >= 3
                  ? "sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]"
                  : gallery.length === 2
                    ? "sm:grid-cols-2"
                    : ""
              }`}
            >
              {gallery.map((photo, index) => (
                <li
                  key={photo}
                  className={
                    gallery.length >= 3 && index === 0
                      ? "sm:col-span-2 lg:col-span-1 lg:row-span-2"
                      : ""
                  }
                >
                  <img
                    {...optimizedImage(photo, "(min-width: 1024px) 50vw, 92vw")}
                    alt={`${branch.businessName} – ${copy.short} (${index + 2})`}
                    loading="lazy"
                    className={`w-full rounded-[24px] object-cover ${
                      gallery.length >= 3 && index === 0
                        ? "h-[260px] lg:h-full lg:min-h-[456px]"
                        : gallery.length === 1
                          ? "h-[260px] sm:h-[420px]"
                          : "h-[220px]"
                    }`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-[#F7F5EA] py-16 lg:py-20">
        <div className={`${WRAP} flex flex-col gap-8 text-start`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2}>
              {branchDoctors.tagged ? ui.doctorsTitle : ui.teamTitle}
            </h2>
            <Link
              href={withLanguage("/about", language)}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
            >
              {serviceUi.teamLink}
              <ArrowIcon size={16} rtl={rtl} />
            </Link>
          </div>
          {!branchDoctors.tagged && (
            <p className="-mt-3 max-w-3xl text-[15px] leading-7 text-[#4B5A45]">
              {ui.doctorsFallback}
            </p>
          )}
          {branchDoctors.doctors.length > 0 && (
            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {branchDoctors.doctors.map((doctor) => {
                const name = doctor.name?.trim() || "V Dental Clinics";
                return (
                  <li
                    key={name}
                    className="flex items-center gap-3.5 rounded-[20px] bg-white px-5 py-4 sm:rounded-[24px] sm:p-6"
                  >
                    <Avatar
                      name={name}
                      photo={apiImageUrl(doctor.small_image)}
                      size={64}
                    />
                    <div>
                      <p
                        className="text-[15px] font-semibold text-[#2F3C2B]"
                        dir="ltr"
                      >
                        {name}
                      </p>
                      {doctor.short_description && (
                        <p className="mt-0.5 whitespace-pre-line text-[13px] leading-[1.45] text-[#4B5A45]">
                          {doctor.short_description.trim()}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className={`${WRAP} flex flex-col gap-7 text-start`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2}>{fill(ui.treatmentsAt, copy.short)}</h2>
            <Link
              href={withLanguage("/services", language)}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
            >
              {ui.allServices}
              <ArrowIcon size={16} rtl={rtl} />
            </Link>
          </div>
          <ul className="grid list-none gap-x-12 border-t border-solid border-[#E3E1D3] p-0 lg:grid-cols-2">
            {services.map((service, index) => (
              <li
                key={service.slug}
                className="border-b border-solid border-[#E3E1D3]"
              >
                <Link
                  href={serviceHref(service.slug, language)}
                  className="group flex items-start gap-5 px-1 py-[22px] text-[#2F3C2B]"
                >
                  <span className="pt-0.5 text-sm font-semibold tracking-[0.12em] text-[#7A5F24]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="text-lg font-semibold group-hover:text-[#5E734D]">
                      {serviceText(service, language).name}
                    </span>
                    <span className="text-sm leading-[1.55] text-[#4B5A45]">
                      {serviceText(service, language).summary}
                    </span>
                  </span>
                  <ArrowIcon
                    size={20}
                    rtl={rtl}
                    className="mt-1 flex-shrink-0 text-[#5E734D] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20">
        <div className={WRAP}>
          <div className="grid items-center gap-10 rounded-[32px] bg-[#2F3C2B] p-8 text-white sm:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="flex flex-col gap-4 text-start">
              <h2 className="text-[28px] font-semibold leading-[1.15] lg:text-[36px]">
                {fill(ui.bookTitle, copy.short)}
              </h2>
              <p className="text-base leading-[1.7] text-white/85">
                {ui.bookText}
              </p>
              <div className="flex flex-wrap gap-3 pt-1.5">
                <TrackedWhatsAppLink href={bookingUrl} className={LIGHT}>
                  <ChatIcon />
                  {serviceUi.bookWhatsapp}
                </TrackedWhatsAppLink>
                <TrackedCallLink
                  href={telHref(callPhone)}
                  className={OUTLINE_LIGHT}
                >
                  <PhoneIcon />
                  <span dir="ltr">{phoneLabel}</span>
                </TrackedCallLink>
              </div>
            </div>
            <Link
              href={withLanguage(other.path, language)}
              className="flex flex-col gap-2 rounded-[22px] bg-white/[0.08] p-7 text-start text-white transition-colors hover:bg-white/[0.14]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8A867]">
                {fill(ui.closerTo, other.copy[language].short)}
              </span>
              <span className="text-xl font-semibold">
                {other.copy[language].name}
              </span>
              <span className="text-[15px] leading-relaxed text-white/85">
                {other.copy[language].address}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-2 text-sm font-semibold">
                {ui.visitBranch}
                <ArrowIcon size={16} rtl={rtl} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
