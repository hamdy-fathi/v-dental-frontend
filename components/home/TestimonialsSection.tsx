import { optimizedImage } from "@/lib/images";
import { Star } from "lucide-react";
import type { ReviewItem } from "./types";
import type { Language } from "@/lib/unified-data";
import { t } from "@/lib/translations";

type TestimonialsSectionProps = {
  talkDoctorsImages: string[];
  doctorCountText: string;
  reviews: ReviewItem[];
  language: Language;
};

export default function TestimonialsSection({
  talkDoctorsImages,
  doctorCountText,
  reviews,
  language,
}: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="bg-gradient-to-b from-[#5E6F4C] to-[#4E5E3F] py-16 text-white overflow-hidden"
    >
      <div className="container">
        <div className="flex flex-wrap items-end justify-center gap-6 text-center md:justify-between md:text-left">
          <div className="max-w-xl">
            <h2
              className="text-3xl font-semibold"
              data-translate="section.patient_testimonials"
            >
              {t(language, "section.patient_testimonials")}
            </h2>
          </div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">
            <div className="flex items-center min-h-[36px]">
              {talkDoctorsImages.map((img, index) => (
                <img
                  key={`${img}-${index}`}
                  className="h-9 w-9 rounded-full border border-white object-cover"
                  {...optimizedImage(img, "36px")}
                  loading="lazy"
                  decoding="async"
                  alt={
                    language === "ar"
                      ? "أطباء V Dental Clinics"
                      : "V Dental Clinics dentists"
                  }
                  width="36"
                  height="36"
                  style={{
                    marginLeft: index > 0 ? "-8px" : "0",
                    zIndex: talkDoctorsImages.length - index,
                  }}
                />
              ))}
            </div>
            <div className="mt-2 text-sm">
              {t(language, "doctors.talk_to_over")} {doctorCountText}{" "}
              {t(language, "doctors.doctor")}
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={`${review.reviewer_name ?? "review"}-${index}`}
              className="flex min-w-0 flex-col rounded-3xl bg-white/10 p-6 backdrop-blur"
            >
              <div className="mb-3 flex items-center gap-1 text-[#F8D38E]">
                {Array.from({ length: Number(review.rating ?? 5) }).map(
                  (_, starIndex) => (
                    <Star
                      key={`${review.reviewer_name ?? "review"}-${index}-star-${starIndex}`}
                      className="h-4 w-4 fill-current"
                    />
                  ),
                )}
              </div>
              <h3 className="text-lg font-semibold break-words">
                {review.rating_text ?? "Best Treatment"}
              </h3>
              <p className="mt-3 text-sm text-white/80 break-words">
                {review.review_text ?? ""}
              </p>
              <div className="mt-auto pt-6">
                <h5 className="m-0 border-solid border-white/15 pt-5 [border-width:1px_0_0] text-sm font-semibold break-words">
                  {review.reviewer_name ?? ""}
                </h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
