import { optimizedImage } from "@/lib/images";
/** Shared look for the services and branch pages (cream hero, olive buttons, 1200px content). */

export const WRAP = "mx-auto w-full max-w-[1264px] px-5 sm:px-8";
export const PRIMARY =
  "inline-flex items-center gap-2.5 rounded-full bg-[#5E734D] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#4E6140]";
export const OUTLINE =
  "inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-solid border-[#5E734D] px-6 py-3.5 text-[15px] font-semibold text-[#2F3C2B] transition-colors hover:bg-[#5E734D] hover:text-white";
export const LIGHT =
  "inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-[#2F3C2B] transition-colors hover:bg-[#EFE9D7]";
export const OUTLINE_LIGHT =
  "inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-solid border-white/60 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10";
export const EYEBROW =
  "text-[13px] font-semibold uppercase tracking-[0.24em] text-[#7A5F24]";
export const H2 =
  "text-[28px] font-semibold leading-[1.15] text-[#2F3C2B] lg:text-[36px]";

type IconProps = { size?: number; className?: string };

function Icon({
  size = 18,
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.9-.9L3 21l2-5.1A8.4 8.4 0 0 1 3.6 11.5 8.5 8.5 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z" />
    </Icon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </Icon>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </Icon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}

/** Arrow that points forward in the reading direction. */
export function ArrowIcon({ rtl, ...props }: IconProps & { rtl?: boolean }) {
  return (
    <Icon
      {...props}
      className={`${props.className ?? ""} ${rtl ? "-scale-x-100" : ""}`}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Icon>
  );
}

function initials(name: string) {
  return name
    .replace(/^Dr\s*\.?\s*/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Round doctor photo (the CMS small image), or initials when there is none. */
export function Avatar({
  name,
  photo,
  size = 48,
  label,
}: {
  name: string;
  photo?: string | null;
  size?: number;
  label?: string;
}) {
  const style = { width: size, height: size };
  if (photo) {
    return (
      <img
        {...optimizedImage(photo, `${size}px`)}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        style={style}
        className="flex-shrink-0 rounded-full object-cover object-top"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={style}
      className="flex flex-shrink-0 items-center justify-center rounded-full bg-[#E8EFE1] text-[15px] font-semibold text-[#2F3C2B]"
    >
      {label ?? initials(name)}
    </span>
  );
}
