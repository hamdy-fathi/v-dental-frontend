import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/site/PageShell";
import {
  ArrowIcon,
  Avatar,
  CheckIcon,
  ChatIcon,
  EYEBROW,
  H2,
  LIGHT,
  OUTLINE,
  OUTLINE_LIGHT,
  PRIMARY,
  PhoneIcon,
  WRAP,
} from "@/components/site/blocks";
import TrackedCallLink from "@/components/TrackedCallLink";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import { blogPath } from "@/lib/blog-slugs";
import { BRANCHES } from "@/lib/branches";
import {
  formatPhone,
  serviceBookingMessage,
  telHref,
  whatsappHref,
} from "@/lib/contact";
import { normalizeLanguage, withLanguage } from "@/lib/i18n";
import { optimizedImage } from "@/lib/images";
import {
  fetchBeforeAfterCases,
  fetchBlogSummaries,
  loadSiteData,
} from "@/lib/page-data";
import {
  CRUMB_LABELS,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/schema";
import { SITE_URL, buildPageMetadata } from "@/lib/seo";
import {
  COST_FAQ,
  SERVICE_PAGE_UI,
  SERVICE_UI,
  casesByService,
  doctorsForService,
  serviceGuide,
  serviceHref,
  serviceImage,
  servicePath,
  serviceText,
} from "@/lib/services";
import { fetchServices } from "@/lib/services/data";
import { apiImageUrl } from "@/lib/unified-data";

export const revalidate = 10;

// Services added in the admin get their page on first visit; removed ones return 404.
export async function generateStaticParams() {
  return (await fetchServices()).map((service) => ({ slug: service.slug }));
}

async function findService(slug: string) {
  const services = await fetchServices();
  const record = services.find((service) => service.slug === slug);
  if (!record) notFound();
  return { record, services };
}

type ServicePageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lang?: string }>;
};

export async function generateMetadata({
  params,
  searchParams,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { record } = await findService(slug);
  const language = normalizeLanguage((await searchParams)?.lang);
  const text = serviceText(record, language);
  return buildPageMetadata({
    path: servicePath(slug),
    lang: language,
    title: text.seo_title,
    description: text.seo_description,
    image: new URL(serviceImage(record), SITE_URL).toString(),
  });
}

/** A treatment's own page: what it is, who it suits, the steps, results, FAQs and booking. */
export default async function ServicePage({
  params,
  searchParams,
}: ServicePageProps) {
  const { slug } = await params;
  const { record, services } = await findService(slug);
  const language = normalizeLanguage((await searchParams)?.lang);
  const rtl = language === "ar";
  const arrow = rtl ? "←" : "→";
  const ui = SERVICE_UI[language];
  const pageUi = SERVICE_PAGE_UI[language];
  const text = serviceText(record, language);
  const image = serviceImage(record);

  const [{ chrome, doctors }, blogs, beforeAfter] = await Promise.all([
    loadSiteData(language),
    fetchBlogSummaries(language),
    fetchBeforeAfterCases(),
  ]);
  const name = text.name;
  const phoneLabel = formatPhone(chrome.phone);
  // The WhatsApp message stays in Arabic (the clinic's chosen pre-fill), naming the treatment.
  const whatsappUrl = whatsappHref(
    chrome.phone,
    serviceBookingMessage(serviceText(record, "ar").name),
  );
  const specialists = doctorsForService(record, doctors)
    .filter((doctor) => doctor.name?.trim())
    .map((doctor) => ({
      name: doctor.name!.trim(),
      role: doctor.short_description?.trim().split("\n")[0] ?? "",
      photo: apiImageUrl(doctor.small_image),
    }));
  const guide = serviceGuide(record, blogs);
  const result = casesByService(beforeAfter, services).get(slug)?.[0] ?? null;
  const faqs = [...text.faqs, COST_FAQ[language]];
  const others = services
    .map((service, index) => ({
      slug: service.slug,
      number: String(index + 1).padStart(2, "0"),
      text: serviceText(service, language),
    }))
    .filter((service) => service.slug !== slug);

  const crumbs = [
    { name: CRUMB_LABELS[language].home, path: "/" },
    { name: CRUMB_LABELS[language].services, path: "/services" },
    { name, path: servicePath(slug) },
  ];

  return (
    <PageShell language={language} chrome={chrome}>
      <JsonLd data={breadcrumbSchema(crumbs, language)} />
      <JsonLd
        data={serviceSchema(
          {
            slug,
            name,
            description: text.description || text.summary,
            image,
          },
          language,
        )}
      />
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero: the cream background runs up behind the fixed header. */}
      <section className="-mt-32 bg-[#F7F5EA] pb-14 pt-[calc(8rem+2rem)] lg:pt-[calc(8rem+3rem)]">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb">
            <ol className="flex list-none flex-wrap items-center gap-2 p-0 text-sm text-[#4B5A45]">
              {crumbs.map((crumb, index) => (
                <li key={crumb.path} className="flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#A3A08C]">
                      /
                    </span>
                  )}
                  {index < crumbs.length - 1 ? (
                    <Link
                      href={withLanguage(crumb.path, language)}
                      className="hover:text-[#2F3C2B] hover:underline"
                    >
                      {crumb.name}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className="font-semibold text-[#2F3C2B]"
                    >
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <div
          className={`${WRAP} mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14`}
        >
          <div className="flex flex-col gap-5 text-start">
            <p className={EYEBROW}>{ui.services}</p>
            <h1 className="text-[32px] font-semibold leading-[1.12] text-[#2F3C2B] [text-wrap:balance] sm:text-[42px] lg:text-[50px]">
              {text.h1}
            </h1>
            <p className="max-w-[560px] text-[17px] leading-[1.65] text-[#4B5A45] sm:text-[18px]">
              {text.lead}
            </p>
            <div className="flex flex-wrap gap-3 pt-1.5">
              <TrackedWhatsAppLink href={whatsappUrl} className={PRIMARY}>
                <ChatIcon />
                {text.book}
              </TrackedWhatsAppLink>
              <TrackedCallLink href={telHref(chrome.phone)} className={OUTLINE}>
                <PhoneIcon />
                <span dir="ltr">{phoneLabel}</span>
              </TrackedCallLink>
            </div>
            <ul className="flex list-none flex-wrap gap-x-7 gap-y-2 p-0 pt-2 text-sm text-[#4B5A45]">
              {ui.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <img
            {...optimizedImage(image, "(min-width: 1024px) 560px, 92vw")}
            fetchPriority="high"
            alt={`${name} – V Dental Clinics`}
            width={1200}
            height={900}
            className="aspect-[4/3] h-auto w-full rounded-[28px] bg-[#EFE9D7] object-cover"
          />
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div
          className={`${WRAP} grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16`}
        >
          <div className="flex min-w-0 flex-col gap-4 text-start">
            <p className={EYEBROW}>{pageUi.whatIs}</p>
            <h2 className={H2}>{name}</h2>
            {text.description && (
              <p className="text-base leading-[1.8] text-[#4B5A45] sm:text-[17px]">
                {text.description}
              </p>
            )}
            <div className="mt-2 flex flex-col gap-3 border-t border-solid border-[#E3E1D3] pt-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#7A5F24]">
                {ui.specialists}
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {specialists.length > 0 ? (
                  specialists.map((doctor) => (
                    <div key={doctor.name} className="flex items-center gap-3">
                      <Avatar name={doctor.name} photo={doctor.photo} />
                      <div>
                        <p
                          className="text-[15px] font-semibold text-[#2F3C2B]"
                          dir="ltr"
                        >
                          {doctor.name}
                        </p>
                        {doctor.role && (
                          <p className="text-[13px] text-[#4B5A45]">
                            {doctor.role}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-3">
                    <Avatar name={ui.anyDentist} label="VD" />
                    <div>
                      <p className="text-[15px] font-semibold text-[#2F3C2B]">
                        {ui.anyDentist}
                      </p>
                      <p className="text-[13px] text-[#4B5A45]">
                        {ui.anyDentistNote}
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
                <Link
                  href={withLanguage("/about", language)}
                  className="text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
                >
                  {ui.teamLink} {arrow}
                </Link>
                {guide && (
                  <Link
                    href={withLanguage(blogPath(guide.slug), language)}
                    className="text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
                  >
                    {ui.readGuide}: {guide.title} {arrow}
                  </Link>
                )}
              </div>
            </div>
          </div>
          <aside className="flex flex-col gap-5 self-start rounded-[28px] bg-[#F7F5EA] p-7 text-start sm:p-9">
            {text.good_for.length > 0 && (
              <h2 className="text-[22px] font-semibold leading-snug text-[#2F3C2B]">
                {pageUi.goodFor}
              </h2>
            )}
            <ul className="flex list-none flex-col gap-3 p-0 empty:hidden">
              {text.good_for.map((point, pointIndex) => (
                <li
                  key={pointIndex}
                  className="flex items-start gap-2.5 text-[15px] leading-normal text-[#2F3C2B]"
                >
                  <CheckIcon
                    size={20}
                    className="mt-px flex-shrink-0 text-[#5E734D]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <TrackedWhatsAppLink
              href={whatsappUrl}
              className={`${PRIMARY} self-start`}
            >
              <ChatIcon />
              {text.book}
            </TrackedWhatsAppLink>
          </aside>
        </div>
      </section>

      {text.steps.length > 0 && (
        <section className="border-y border-solid border-[#E3E1D3] bg-[#FBFAF4] py-14 lg:py-20">
          <div
            className={`${WRAP} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}
          >
            <div className="flex flex-col gap-4 self-start text-start">
              <h2 className={H2}>{pageUi.steps}</h2>
              <p className="max-w-[420px] text-base leading-[1.7] text-[#4B5A45]">
                {pageUi.stepsLead}
              </p>
            </div>
            <ol className="flex list-none flex-col p-0">
              {text.steps.map((step, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[auto_1fr] gap-5 border-b border-solid border-[#E3E1D3] py-6 text-start first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#5E734D] text-base font-semibold text-white">
                    {index + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="text-lg font-semibold leading-snug text-[#2F3C2B]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-[1.7] text-[#4B5A45]">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {result && (
        <section className="py-14 lg:py-20">
          <div
            className={`${WRAP} grid items-center gap-8 lg:grid-cols-2 lg:gap-16`}
          >
            <div className="grid grid-cols-2 gap-3">
              {[
                { src: result.before, label: ui.before },
                { src: result.after, label: ui.after },
              ].map((photo) => (
                <div key={photo.label} className="relative">
                  <img
                    {...optimizedImage(
                      photo.src,
                      "(min-width: 1024px) 290px, 46vw",
                    )}
                    alt={
                      language === "ar"
                        ? `${name} – ${photo.label} العلاج`
                        : `${result.description || name} – ${photo.label.toLowerCase()} treatment`
                    }
                    width={1040}
                    height={693}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] h-auto w-full rounded-[20px] bg-[#EFE9D7] object-cover sm:aspect-[4/3]"
                  />
                  <span className="absolute start-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2F3C2B]">
                    {photo.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4 text-start">
              <p className={EYEBROW}>{pageUi.results}</p>
              <h2 className={H2}>{ui.realResult}</h2>
              {language === "en" && result.description && (
                <p className="text-base leading-[1.75] text-[#4B5A45]">
                  {result.description}
                </p>
              )}
              <Link
                href={withLanguage("/before-after", language)}
                className={`${OUTLINE} self-start`}
              >
                {ui.moreResults}
                <ArrowIcon size={16} rtl={rtl} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className={result ? "pb-16 lg:pb-20" : "py-16 lg:py-20"}>
        <div className={`${WRAP} max-w-[912px]`}>
          <h2 className={H2}>{ui.faqTitle}</h2>
          <div className="mt-6 border-t border-solid border-[#E3E1D3]">
            {faqs.map((faq, faqIndex) => (
              <details
                key={faqIndex}
                className="group border-b border-solid border-[#E3E1D3] px-1 py-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-start text-[#2F3C2B]">
                  <h3 className="text-[17px] font-semibold leading-snug">
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none text-[#5E734D] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#4B5A45]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="pb-16 lg:pb-20">
          <div className={`${WRAP} flex flex-col gap-7 text-start`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={H2}>{pageUi.otherTreatments}</h2>
              <Link
                href={withLanguage("/services", language)}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
              >
                {pageUi.allServices}
                <ArrowIcon size={16} rtl={rtl} />
              </Link>
            </div>
            <ul className="grid list-none gap-x-12 border-t border-solid border-[#E3E1D3] p-0 lg:grid-cols-2">
              {others.map((service) => (
                <li
                  key={service.slug}
                  className="border-b border-solid border-[#E3E1D3]"
                >
                  <Link
                    href={serviceHref(service.slug, language)}
                    className="group flex items-start gap-5 px-1 py-[22px] text-[#2F3C2B]"
                  >
                    <span className="pt-0.5 text-sm font-semibold tracking-[0.12em] text-[#7A5F24]">
                      {service.number}
                    </span>
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="text-lg font-semibold group-hover:text-[#5E734D]">
                        {service.text.name}
                      </span>
                      <span className="text-sm leading-[1.55] text-[#4B5A45]">
                        {service.text.summary}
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
      )}

      <section className="pb-20">
        <div className={WRAP}>
          <div className="grid items-center gap-10 rounded-[32px] bg-[#2F3C2B] p-8 text-white sm:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="flex flex-col gap-4 text-start">
              <h2 className="text-[30px] font-semibold leading-[1.15] lg:text-[38px]">
                {pageUi.ctaTitle}
              </h2>
              <p className="text-base leading-[1.7] text-white/85">
                {pageUi.ctaText}
              </p>
              <div className="flex flex-wrap gap-3 pt-1.5">
                <TrackedWhatsAppLink href={whatsappUrl} className={LIGHT}>
                  <ChatIcon />
                  {text.book}
                </TrackedWhatsAppLink>
                <TrackedCallLink
                  href={telHref(chrome.phone)}
                  className={OUTLINE_LIGHT}
                >
                  <PhoneIcon />
                  <span dir="ltr">{phoneLabel}</span>
                </TrackedCallLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {BRANCHES.map((branch) => (
                <Link
                  key={branch.id}
                  href={withLanguage(branch.path, language)}
                  className="flex flex-col gap-2 rounded-[22px] bg-white/[0.08] p-6 text-start transition-colors hover:bg-white/[0.14]"
                >
                  <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C8A867]">
                    {branch.copy[language].area}
                  </span>
                  <span className="text-[15px] leading-relaxed text-white">
                    {branch.copy[language].address}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-white">
                    {ui.branchPage} {arrow}
                  </span>
                </Link>
              ))}
              <p className="text-sm text-white/80 sm:col-span-2">
                {ui.hoursValue} · {ui.fridayClosed}
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
