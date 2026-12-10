import { optimizedImage } from "@/lib/images";
import { Star } from "lucide-react";
import type { ReviewItem } from "./types";
import { resolveImageUrl } from "./utils";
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
              className="rounded-3xl bg-white/10 p-6 backdrop-blur min-w-0"
            >
              <img
                className="mb-4 h-12 w-12"
                {...optimizedImage(resolveImageUrl(review.image), "48px")}
                alt={
                  language === "ar"
                    ? `صورة من تقييم ${review.reviewer_name ?? "أحد المرضى"} – V Dental Clinics`
                    : `Photo from ${review.reviewer_name ? `${review.reviewer_name}'s` : "a patient"} review – V Dental Clinics`
                }
                width="48"
                height="48"
                loading="lazy"
                decoding="async"
              />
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
              <div className="mt-6 flex items-center gap-3">
                <img
                  className="h-10 w-10 rounded-full object-cover"
                  {...optimizedImage(
                    resolveImageUrl(review.reviewer_image),
                    "40px",
                  )}
                  alt={review.reviewer_name ?? ""}
                  width="40"
                  height="40"
                  loading="lazy"
                  decoding="async"
                />
                <h5 className="text-sm font-semibold break-words">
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
