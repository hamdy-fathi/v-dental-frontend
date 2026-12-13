import { MessageCircle } from "lucide-react";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import type { Language } from "@/lib/unified-data";

export type BlogFaqItem = { question: string; answer: string };

const UI: Record<
  Language,
  { eyebrow: string; title: string; text: string; askTitle: string; askCta: string }
> = {
  en: {
    eyebrow: "FAQ",
    title: "Questions about this topic",
    text: "Quick answers to the questions patients ask us most.",
    askTitle: "Didn’t find your answer?",
    askCta: "Ask us on WhatsApp",
  },
  ar: {
    eyebrow: "أسئلة شائعة",
    title: "أسئلة حول هذا الموضوع",
    text: "إجابات سريعة لأكثر الأسئلة التي يطرحها علينا المرضى.",
    askTitle: "لم تجد إجابتك؟",
    askCta: "اسألنا عبر واتساب",
  },
};

/** Questions and answers saved with a blog post (admin: "Questions & answers"). */
export function blogFaqs(
  faqs: Array<{ question?: string | null; answer?: string | null }> | null | undefined,
): BlogFaqItem[] {
  if (!Array.isArray(faqs)) return [];
  return faqs.flatMap((faq) => {
    const question = faq?.question?.trim();
    const answer = faq?.answer?.trim();
    return question && answer ? [{ question, answer }] : [];
  });
}

type BlogFaqProps = {
  faqs: BlogFaqItem[];
  language: Language;
  whatsappUrl: string;
};

/** Full-width FAQ band under a blog post: heading and WhatsApp box beside numbered questions. */
export default function BlogFaq({ faqs, language, whatsappUrl }: BlogFaqProps) {
  if (faqs.length === 0) return null;
  const ui = UI[language];

  return (
    <section aria-labelledby="blog-faq-title" className="bg-[#F6F4E5] py-14 lg:py-20">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="m-0 text-xs font-semibold uppercase tracking-[0.16em] text-[#5f724f] rtl:tracking-normal">
              {ui.eyebrow}
            </p>
            <h2
              id="blog-faq-title"
              className="mb-0 mt-3 text-3xl font-semibold leading-tight text-[#2F3C2B]"
            >
              {ui.title}
            </h2>
            <p className="mb-0 mt-3 text-base leading-relaxed text-[#4B5A45]">{ui.text}</p>
          </div>

          <div className="border-0 border-t border-solid border-[#D9D7C6] lg:col-start-2 lg:row-span-2 lg:row-start-1">
            {faqs.map((faq, index) => (
              <details
                key={`${index}-${faq.question}`}
                open={index === 0}
                className="group border-0 border-b border-solid border-[#D9D7C6] py-5 sm:py-6"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-start text-[#2F3C2B] [&::-webkit-details-marker]:hidden">
                  <h3 className="m-0 flex gap-3.5 text-[17px] font-semibold leading-snug sm:text-lg">
                    <span className="w-7 flex-none tabular-nums text-[#8C6D33]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <span
                    aria-hidden="true"
                    className="flex-none text-2xl leading-6 text-[#5E734D] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mb-0 mt-3 whitespace-pre-line text-[15px] leading-[1.75] text-[#4B5A45] ps-[2.625rem]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="self-start rounded-3xl border border-solid border-[#E5E7E0] bg-white p-6 lg:col-start-1 lg:row-start-2">
            <p className="m-0 text-[17px] font-semibold text-[#2F3C2B]">{ui.askTitle}</p>
            <TrackedWhatsAppLink
              href={whatsappUrl}
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#5f724f] px-5 text-sm font-semibold text-white hover:bg-[#4E5E3F] hover:text-white"
            >
              <MessageCircle aria-hidden className="h-[18px] w-[18px]" strokeWidth={2} />
              {ui.askCta}
            </TrackedWhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
