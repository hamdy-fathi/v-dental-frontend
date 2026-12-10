import type { Metadata } from "next";
import { Cairo, Poppins } from "next/font/google";
import { headers } from "next/headers";
import Script from "next/script";
import { ViewTransitions } from "next-view-transitions";

import { GOOGLE_ADS_CONVERSION } from "@/lib/gtag-conversions";
import { LANGUAGE_HEADER, normalizeLanguage } from "@/lib/i18n";
import { DEFAULT_OG_IMAGE, PAGE_SEO, SITE_NAME, SITE_URL } from "@/lib/seo";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
});

// Site-wide defaults only. Each page sets its own title, description, canonical and hreflang
// (see lib/seo.ts); a canonical here would be inherited by every page.
export const metadata: Metadata = {
  title: PAGE_SEO.home.en.title,
  description: PAGE_SEO.home.en.description,
  applicationName: SITE_NAME,
  keywords: [
    "V Dental Clinic",
    "dentist",
    "dental care",
    "teeth cleaning",
    "dental implants",
    "cosmetic dentistry",
    "oral health",
    "family dentist",
    "dental checkup",
    "teeth whitening",
    "root canal",
    "dental hygienist",
    "emergency dentist",
    "preventive dental care",
  ],
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console "HTML tag" verification: set GOOGLE_SITE_VERIFICATION to the tag's content value.
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: {
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    type: "website",
  },
  icons: {
    icon: "/assets/ico/logo.ico",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Set by proxy.ts from ?lang=, so crawlers get the right lang/dir without running JS.
  const language = normalizeLanguage((await headers()).get(LANGUAGE_HEADER));

  return (
    <html
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
      data-theme-color="skin-2"
      className={`${poppins.variable} ${cairo.variable}`}
    >
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=AW-11483906478" strategy="afterInteractive" />
        <Script id="google-ads-gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-11483906478');
          `}
        </Script>
        <Script id="google-ads-conversions" strategy="afterInteractive">
          {`
            function gtag_open_url(url) {
              if (typeof(url) == 'undefined') return;
              if (url.indexOf('tel:') === 0) {
                var link = document.createElement('a');
                link.href = url;
                link.click();
              } else {
                window.open(url, '_blank', 'noopener,noreferrer');
              }
            }

            function gtag_report_link_conversion(url, sendTo) {
              var callbackFired = false;
              var callback = function () {
                callbackFired = true;
                gtag_open_url(url);
              };
              gtag('event', 'conversion', {
                'send_to': sendTo,
                'value': 1.0,
                'currency': 'EGP',
                'event_callback': callback
              });
              setTimeout(function () {
                if (!callbackFired) gtag_open_url(url);
              }, 1000);
              return false;
            }

            function gtag_report_conversion(url) {
              return gtag_report_link_conversion(url, '${GOOGLE_ADS_CONVERSION}');
            }

            function gtag_report_whatsapp_conversion(url) {
              return gtag_report_link_conversion(url, '${GOOGLE_ADS_CONVERSION}');
            }

            window.gtag_report_conversion = gtag_report_conversion;
            window.gtag_report_whatsapp_conversion = gtag_report_whatsapp_conversion;
          `}
        </Script>
      </head>
      <body id="bg">
        <ViewTransitions>{children}</ViewTransitions>
      </body>
    </html>
  );
}

