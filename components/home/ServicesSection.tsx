"use client";

import { optimizedImage } from "@/lib/images";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import TransitionLink from "@/components/TransitionLink";
import { gsap } from "gsap";
import { normalizeLanguage, withLanguage } from "@/lib/i18n";
import { t } from "@/lib/translations";

type ServicesSectionProps = {
  mainHeadline: string;
  description: string;
  servicesImages: string[];
  beforeImage: string;
  afterImage: string;
};

export default function ServicesSection({
  mainHeadline,
  description,
  servicesImages,
  beforeImage,
  afterImage,
}: ServicesSectionProps) {
  const [split, setSplit] = useState(50);
  const searchParams = useSearchParams();
  const language = normalizeLanguage(searchParams?.get("lang"));
  const beforeAfterHref = withLanguage("/before-after", language);

  useEffect(() => {
    const tweenState = { value: 20 };
    const tween = gsap.to(tweenState, {
      value: 50,
      duration: 0.9,
      ease: "power2.out",
      onUpdate: () => {
        setSplit(Math.round(tweenState.value));
      },
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section id="services" className="bg-white py-16">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center md:mx-0 md:text-left">
          <h2 className="text-3xl font-semibold text-[#2F3C2B] sm:text-4xl">
            {mainHeadline}
          </h2>
          <p className="mt-4 text-base text-[#6C7A65]">{description}</p>
        </div>
        <div className="mt-10 p-0 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {servicesImages.map((img, index) => (
            <div
              key={`${img}-${index}`}
              className="rounded-2xl bg-white p-4 shadow-sm"
            >
              <img
                className="h-40 w-full rounded-xl object-cover"
                {...optimizedImage(
                  img,
                  "(min-width: 1280px) 290px, (min-width: 640px) 45vw, 92vw",
                )}
                loading="lazy"
                decoding="async"
                alt={`${language === "ar" ? "علاج أسنان في V Dental Clinics" : "Dental treatment at V Dental Clinics"} (${index + 1})`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="container mt-6">
        <div
          dir="ltr"
          className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-[#5f724f] bg-[#5f724f] shadow-lg"
        >
          <div className="relative h-[220px] w-full overflow-hidden rounded-3xl sm:h-[280px]">
            <img
              className="absolute inset-0 h-full w-full object-cover"
              {...optimizedImage(beforeImage, "(min-width: 640px) 512px, 92vw")}
              loading="lazy"
              decoding="async"
              alt={
                language === "ar"
                  ? "الابتسامة قبل العلاج في V Dental Clinics"
                  : "Smile before treatment at V Dental Clinics"
              }
            />
            <img
              className="absolute inset-0 h-full w-full object-cover"
              {...optimizedImage(afterImage, "(min-width: 640px) 512px, 92vw")}
              loading="lazy"
              decoding="async"
              alt={
                language === "ar"
                  ? "الابتسامة بعد العلاج في V Dental Clinics"
                  : "Smile after treatment at V Dental Clinics"
              }
              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2F3C2B]">
              Before
            </span>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#2F3C2B]">
              After
            </span>
            <div
              className="absolute inset-y-0"
              style={{ left: `calc(${split}% - 1px)` }}
            >
              <div className="h-full w-0.5 bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />
              <div className="absolute -left-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white text-[10px] font-semibold text-[#2F3C2B] shadow">
                ↔
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              aria-label="Before and after comparison slider"
              className="absolute inset-0 h-full w-full cursor-col-resize opacity-0"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-center">
          <TransitionLink
            href={beforeAfterHref}
            className="rounded-full border border-[#5f724f] px-5 py-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#5f724f] transition-colors hover:bg-[#5f724f] hover:text-white"
            data-translate="before_after.view_gallery"
          >
            <span data-translate="before_after.view_gallery">
              {t(language, "before_after.view_gallery")}
            </span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
