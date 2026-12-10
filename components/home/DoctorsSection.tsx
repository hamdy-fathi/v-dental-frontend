"use client";

import { optimizedImage } from "@/lib/images";
import { useEffect, useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Facebook, Instagram } from "lucide-react";
import type { DoctorItem } from "./types";
import { resolveImageUrl } from "./utils";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import {
  doctorBookingMessage,
  socialProfileUrl,
  whatsappHref,
} from "@/lib/contact";

type DoctorsSectionProps = {
  title: string;
  description: string;
  doctors: DoctorItem[];
  phone: string;
};

export default function DoctorsSection({
  title,
  description,
  doctors,
  phone,
}: DoctorsSectionProps) {
  const [mainApi, setMainApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const total = doctors.length || 1;

  useEffect(() => {
    if (!mainApi) return;
    const onSelect = () => setCurrent(mainApi.selectedScrollSnap());
    mainApi.on("select", onSelect);
    onSelect();
    return () => {
      mainApi.off("select", onSelect);
    };
  }, [mainApi]);

  const autoplay = useMemo(
    () => Autoplay({ delay: 4500, stopOnInteraction: true }),
    [],
  );

  return (
    <section id="doctors" className="py-16 bg-white">
      {" "}
      <div className="container">
        <div className="flex flex-wrap items-start justify-center gap-8 text-center md:justify-between md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-[#2F3C2B] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base text-[#6C7A65]">{description}</p>
          </div>
        </div>

        <div className="mt-10" dir="ltr">
          <Carousel
            setApi={setMainApi}
            opts={{ align: "start", loop: true, containScroll: "trimSnaps" }}
            plugins={[autoplay]}
          >
            <CarouselContent>
              {doctors.map((doctor, index) => {
                const doctorName = doctor.name ?? "Doctor";
                const whatsappLink = whatsappHref(
                  phone,
                  doctorBookingMessage(doctorName),
                );
                const instagram = socialProfileUrl(doctor.instagram);
                const facebook = socialProfileUrl(doctor.facebook);

                return (
                  <CarouselItem
                    className="basis-full px-3 md:basis-1/2 xl:basis-1/3"
                    key={`${doctorName}-${index}`}
                  >
                    <div className="group h-full rounded-3xl border border-[#E5E7E0] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <div className="relative overflow-hidden rounded-2xl bg-[#F7F5EA] p-5">
                        <img
                          className="mx-auto h-64 w-full object-cover object-top"
                          {...optimizedImage(
                            resolveImageUrl(doctor.image_main),
                            "(min-width: 1280px) 340px, (min-width: 768px) 45vw, 85vw",
                          )}
                          alt={doctor.name ?? "v-Dental Clinic"}
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="absolute left-4 top-4">
                          <img
                            className="h-6 w-6 rounded-full object-cover"
                            {...optimizedImage(
                              resolveImageUrl(doctor.small_image),
                              "24px",
                            )}
                            loading="lazy"
                            decoding="async"
                            alt={doctor.name ?? "v-Dental Clinic"}
                          />
                        </div>
                      </div>
                      <div className="mt-5">
                        <h3 className="text-lg font-semibold text-[#2F3C2B]">
                          {doctorName}
                        </h3>
                        <p className="mt-1 text-sm text-[#C9A26A]">
                          {doctor.short_description ?? ""}
                        </p>
                        <TrackedWhatsAppLink
                          href={whatsappLink}
                          className="mt-4 inline-flex items-center justify-center rounded-full bg-[#5E6F4C] px-4 py-2 text-xs text-white font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-[#5E6F4C]/80 hover:text-white"
                        >
                          Book appointment
                        </TrackedWhatsAppLink>
                      </div>
                      <div className="mt-5 flex items-center justify-between border-t border-[#EEEDE6] pt-4 text-[#6C7A65]">
                        <div className="flex items-center gap-3">
                          {instagram && (
                            <a
                              href={instagram}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${doctorName} on Instagram`}
                            >
                              <Instagram className="h-4 w-4 text-[#5E6F4C]" />
                            </a>
                          )}
                          {facebook && (
                            <a
                              href={facebook}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${doctorName} on Facebook`}
                            >
                              <Facebook className="h-4 w-4 text-[#5E6F4C]" />
                            </a>
                          )}
                        </div>
                        <span className="text-xs text-[#5E6F4C]">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {String(total).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <CarouselPrevious className="static h-10 w-10 rounded-full border border-[#E5E7E0] bg-white text-[#5E6F4C] hover:bg-[#F3F4EF]" />
                <CarouselNext className="static h-10 w-10 rounded-full border border-[#E5E7E0] bg-white text-[#5E6F4C] hover:bg-[#F3F4EF]" />
              </div>
              <div className="text-sm text-[#5E6F4C]">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </div>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
