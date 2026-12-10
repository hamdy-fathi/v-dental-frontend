import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page not found – V Dental Clinics" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5EA] px-6 py-24 text-center">
      <div className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#5E6F4C]">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-[#2F3C2B] sm:text-4xl">This page could not be found</h1>
        <p className="mt-3 text-base text-[#6C7A65]" lang="ar" dir="rtl">
          الصفحة غير موجودة
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-[#5E6F4C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#4E5E3F]">
            Home
          </Link>
          <Link
            href="/blogs"
            className="rounded-full border border-[#5E6F4C] px-6 py-3 text-sm font-semibold text-[#5E6F4C] hover:bg-[#5E6F4C] hover:text-white"
          >
            Blog
          </Link>
          <Link
            href="/?lang=ar"
            className="rounded-full border border-[#5E6F4C] px-6 py-3 text-sm font-semibold text-[#5E6F4C] hover:bg-[#5E6F4C] hover:text-white"
          >
            الرئيسية
          </Link>
        </div>
      </div>
    </main>
  );
}
