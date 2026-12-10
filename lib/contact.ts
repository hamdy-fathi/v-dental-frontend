export const DEFAULT_PHONE = "+201050800531";
export const WHATSAPP_BOOKING_MESSAGE = "مرحباً، أريد حجز موعد";

/** Digits only, e.g. "+20 105 080 0531" -> "201050800531". The CMS stores the number with a leading "+". */
export function phoneDigits(phone?: string | null) {
  const digits = (phone ?? "").replace(/\D/g, "");
  return digits || DEFAULT_PHONE.replace(/\D/g, "");
}

export function telHref(phone?: string | null) {
  return `tel:+${phoneDigits(phone)}`;
}

export function whatsappHref(
  phone?: string | null,
  message = WHATSAPP_BOOKING_MESSAGE,
) {
  return `https://wa.me/${phoneDigits(phone)}?text=${encodeURIComponent(message)}`;
}

export function doctorBookingMessage(doctorName: string) {
  return `${WHATSAPP_BOOKING_MESSAGE} مع ${doctorName}`;
}

/** "مرحباً، أريد حجز موعد (تبييض الأسنان)": tells the clinic which treatment the patient wants. */
export function serviceBookingMessage(serviceName: string) {
  return `${WHATSAPP_BOOKING_MESSAGE} (${serviceName})`;
}

/** "مرحباً، أريد حجز موعد (فرع التجمع الخامس)": tells the clinic which branch the patient wants. */
export const branchBookingMessage = serviceBookingMessage;

/** +201050800531 -> +20 105 080 0531 (display only; links use telHref). */
export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("20")) {
    return `+20 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return phone;
}

/**
 * Returns the URL only when it points at a specific profile. The CMS holds placeholders like
 * "https://www.instagram.com/" for doctors without a profile; those return null.
 */
export function socialProfileUrl(url?: string | null): string | null {
  if (!url?.trim()) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.pathname.replace(/\/+$/, "") === "") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}
