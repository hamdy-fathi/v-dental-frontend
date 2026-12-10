"use client";

import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent } from "react";
import { reportCallConversion } from "@/lib/gtag";

type TrackedCallLinkProps = ComponentPropsWithoutRef<"a"> & {
  href: string;
};

/** tel: link that reports the Google Ads call conversion before dialing (same as the header and floating buttons). */
const TrackedCallLink = forwardRef<HTMLAnchorElement, TrackedCallLinkProps>(function TrackedCallLink(
  { href, onClick, ...props },
  ref,
) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    reportCallConversion(href);
    event.preventDefault();
    onClick?.(event);
  };

  return <a ref={ref} href={href} onClick={handleClick} {...props} />;
});

export default TrackedCallLink;
