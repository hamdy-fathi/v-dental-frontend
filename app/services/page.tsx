import { optimizedImage } from "@/lib/images";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageShell from "@/components/site/PageShell";
import {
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
import {
  fetchBeforeAfterCases,
  fetchBlogSummaries,
  loadSiteData,
} from "@/lib/page-data";
import {
  CRUMB_LABELS,
  breadcrumbSchema,
  faqSchema,
  servicesListSchema,
} from "@/lib/schema";
import { PAGE_SEO, buildPageMetadata } from "@/lib/seo";
import {
  COST_FAQ,
  SERVICE_UI,
  casesByService,
  doctorsForService,
  serviceGuide,
  serviceHref,
  serviceImage,
  serviceText,
  treatmentCount,
} from "@/lib/services";
import { fetchServices } from "@/lib/services/data";
import { apiImageUrl } from "@/lib/unified-data";

export const revalidate = 10;

type ServicesPageProps = {
  searchParams?: Promise<{ lang?: string }>;
};

export async function generateMetadata({
  searchParams,
}: ServicesPageProps): Promise<Metadata> {
  const language = normalizeLanguage((await searchParams)?.lang);
  return buildPageMetadata({
    path: "/services",
    lang: language,
    ...PAGE_SEO.services[language],
  });
}

export default async function ServicesPage({
  searchParams,
}: ServicesPageProps) {
  const language = normalizeLanguage((await searchParams)?.lang);
  const ui = SERVICE_UI[language];
  const arrow = language === "ar" ? "←" : "→";
  const [{ chrome, doctors }, blogs, beforeAfter, records] = await Promise.all([
    loadSiteData(language),
    fetchBlogSummaries(language),
    fetchBeforeAfterCases(),
    fetchServices(),
  ]);
  const cases = casesByService(beforeAfter, records);
  const phoneLabel = formatPhone(chrome.phone);

  const services = records.map((record, index) => {
    const text = serviceText(record, language);
    const guide = serviceGuide(record, blogs);
    return {
      slug: record.slug,
      href: serviceHref(record.slug, language),
      number: String(index + 1).padStart(2, "0"),
      name: text.name,
      short: text.short,
      book: text.book,
      image: serviceImage(record),
      description: text.description,
      goodFor: text.good_for,
      firstFaq: text.faqs[0] ?? null,
      // The WhatsApp message stays in Arabic (the clinic's chosen pre-fill), naming the treatment.
      whatsappUrl: whatsappHref(
        chrome.phone,
        serviceBookingMessage(serviceText(record, "ar").name),
      ),
      specialists: doctorsForService(record, doctors)
        .filter((doctor) => doctor.name?.trim())
        .slice(0, 2)
        .map((doctor) => ({
          name: doctor.name!.trim(),
          role: doctor.short_description?.trim().split("\n")[0] ?? "",
          photo: apiImageUrl(doctor.small_image),
        })),
      guideHref: guide ? withLanguage(blogPath(guide.slug), language) : null,
      // One real case per treatment; the rest are on /before-after.
      result: cases.get(record.slug)?.[0] ?? null,
    };
  });
  const faqs = [
    ...services.flatMap((service) =>
      service.firstFaq ? [service.firstFaq] : [],
    ),
    COST_FAQ[language],
  ];

  const crumbs = [
    { name: CRUMB_LABELS[language].home, path: "/" },
    { name: CRUMB_LABELS[language].services, path: "/services" },
  ];

  return (
    <PageShell language={language} chrome={chrome}>
      <JsonLd data={breadcrumbSchema(crumbs, language)} />
      <JsonLd
        data={servicesListSchema({
          lang: language,
          services: services.map((service) => ({
            slug: service.slug,
            name: service.name,
            description: service.description,
          })),
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero: the cream background runs up behind the fixed header. */}
      <section className="-mt-32 bg-[#F7F5EA] pb-14 pt-[calc(8rem+3rem)] lg:pt-[calc(8rem+4.5rem)]">
        <div
          className={`${WRAP} grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14`}
        >
          <div className="flex flex-col gap-5 text-start">
            <p className={EYEBROW}>{ui.services}</p>
            <h1 className="text-[34px] font-semibold leading-[1.1] text-[#2F3C2B] [text-wrap:balance] sm:text-[44px] lg:text-[54px]">
              {ui.servicesTitle}
            </h1>
            <p className="max-w-[540px] text-[17px] leading-[1.65] text-[#4B5A45] sm:text-[18px]">
              {ui.heroLead.replace(
                "{treatments}",
                treatmentCount(services.length, language),
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1.5">
              <TrackedWhatsAppLink
                href={chrome.whatsappUrl}
                className={PRIMARY}
              >
                <ChatIcon />
                {ui.bookWhatsapp}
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
            {...optimizedImage(
              "/images/services/v-dental-clinics-team.webp",
              "(min-width: 1024px) 560px, 92vw",
            )}
            fetchPriority="high"
            alt={
              language === "ar"
                ? "فريق أطباء V Dental Clinics"
                : "The V Dental Clinics team"
            }
            width={1200}
            height={430}
            className="h-[260px] w-full rounded-[28px] object-cover sm:h-[360px] lg:h-[420px]"
          />
        </div>
      </section>

      <nav
        aria-label={ui.jumpTo}
        className="border-b border-solid border-[#E3E1D3] bg-white py-[18px]"
      >
        <div className={`${WRAP} flex flex-wrap items-center gap-2.5`}>
          <span className="me-1.5 text-[13px] font-semibold text-[#4B5A45]">
            {ui.jumpTo}
          </span>
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="rounded-full border border-solid border-[#D9D6C4] px-4 py-2 text-sm text-[#2F3C2B] transition-colors hover:border-[#5E734D] hover:bg-[#F7F5EA]"
            >
              {service.short}
            </a>
          ))}
        </div>
      </nav>

      <div className={WRAP}>
        {services.map((service, index) => (
          <section
            key={service.slug}
            id={service.slug}
            className="scroll-mt-32 border-b border-solid border-[#E3E1D3] py-12 lg:py-16"
          >
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-x-16 lg:gap-y-5">
              <div
                className={`min-w-0 lg:row-start-1 ${index % 2 === 0 ? "lg:col-start-1" : "lg:col-start-2"} ${service.result ? "lg:self-end" : ""}`}
              >
                <img
                  {...optimizedImage(
                    service.image,
                    "(min-width: 1024px) 568px, 92vw",
                  )}
                  alt={`${service.name} – V Dental Clinics`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[4/3] h-auto w-full rounded-[28px] bg-[#EFE9D7] object-cover"
                />
              </div>
              <div
                className={`flex min-w-0 flex-col gap-4 text-start lg:row-start-1 ${index % 2 === 0 ? "lg:col-start-2" : "lg:col-start-1"} ${service.result ? "lg:row-span-2" : ""}`}
              >
                <p className="text-sm font-semibold tracking-[0.2em] text-[#7A5F24]">
                  {service.number}
                </p>
                <h2 className={H2}>
                  <Link href={service.href} className="hover:text-[#5E734D]">
                    {service.name}
                  </Link>
                </h2>
                {service.description && (
                  <p className="text-base leading-[1.75] text-[#4B5A45]">
                    {service.description}
                  </p>
                )}
                <ul className="flex list-none flex-col gap-2.5 p-0">
                  {service.goodFor.map((point, pointIndex) => (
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
                <div className="flex flex-wrap gap-x-8 gap-y-3 pb-1 pt-3">
                  {service.specialists.length > 0 ? (
                    service.specialists.map((doctor) => (
                      <div
                        key={doctor.name}
                        className="flex items-center gap-3"
                      >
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
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <TrackedWhatsAppLink
                    href={service.whatsappUrl}
                    className={PRIMARY}
                  >
                    <ChatIcon />
                    {service.book}
                  </TrackedWhatsAppLink>
                  <Link
                    href={service.href}
                    className="text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
                  >
                    {ui.learnMore} {arrow}
                  </Link>
                  {service.guideHref && (
                    <Link
                      href={service.guideHref}
                      className="text-[15px] font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
                    >
                      {ui.readGuide} {arrow}
                    </Link>
                  )}
                </div>
              </div>
              {service.result && (
                <figure
                  className={`flex min-w-0 flex-col gap-3 lg:row-start-2 lg:self-start ${index % 2 === 0 ? "lg:col-start-1" : "lg:col-start-2"}`}
                >
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        src: service.result.before,
                        label: ui.before,
                        alt:
                          language === "ar"
                            ? `${service.name} – قبل العلاج`
                            : `${service.result.description || service.name} – before treatment`,
                      },
                      {
                        src: service.result.after,
                        label: ui.after,
                        alt:
                          language === "ar"
                            ? `${service.name} – بعد العلاج`
                            : `${service.result.description || service.name} – after treatment`,
                      },
                    ].map((photo) => (
                      <div key={photo.label} className="relative">
                        <img
                          {...optimizedImage(
                            photo.src,
                            "(min-width: 1024px) 280px, 46vw",
                          )}
                          alt={photo.alt}
                          width={1040}
                          height={693}
                          loading="lazy"
                          className="aspect-[3/2] h-auto w-full rounded-[20px] bg-[#EFE9D7] object-cover"
                        />
                        <span className="absolute start-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2F3C2B]">
                          {photo.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-start text-[13px] leading-relaxed text-[#4B5A45]">
                    <span>
                      <span className="font-semibold text-[#2F3C2B]">
                        {ui.realResult}
                      </span>
                      {language === "en" && service.result.description && (
                        <> · {service.result.description}</>
                      )}
                    </span>
                    <Link
                      href={withLanguage("/before-after", language)}
                      className="whitespace-nowrap font-semibold text-[#5E734D] hover:text-[#2F3C2B]"
                    >
                      {ui.moreResults} {arrow}
                    </Link>
                  </figcaption>
                </figure>
              )}
            </div>
          </section>
        ))}
      </div>

      <section className="py-16 lg:py-20">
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

      <section className="pb-20">
        <div className={WRAP}>
          <div className="grid items-center gap-10 rounded-[32px] bg-[#2F3C2B] p-8 text-white sm:p-14 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="flex flex-col gap-4 text-start">
              <h2 className="text-[30px] font-semibold leading-[1.15] lg:text-[38px]">
                {ui.notSureTitle}
              </h2>
              <p className="text-base leading-[1.7] text-white/85">
                {ui.notSureText}
              </p>
              <div className="flex flex-wrap gap-3 pt-1.5">
                <TrackedWhatsAppLink
                  href={chrome.whatsappUrl}
                  className={LIGHT}
                >
                  <ChatIcon />
                  {ui.bookWhatsapp}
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
