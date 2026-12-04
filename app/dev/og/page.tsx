import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "OG image", robots: { index: false } };

// Source for app/opengraph-image.png (1200x630), captured by scripts/og-image.mjs. Dev only.
export default function OgImage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="theme-light fixed inset-0 z-[100] grid h-[630px] w-[1200px] grid-cols-[minmax(0,1fr)_380px] items-center gap-12 overflow-hidden bg-cream px-20 text-ink">
      <div aria-hidden="true" className="absolute -right-40 -top-56 h-[720px] w-[720px] rounded-full bg-[radial-gradient(closest-side,rgb(12_140_233/0.3),transparent)]" />
      <div aria-hidden="true" className="absolute -bottom-72 -left-60 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgb(232_87_30/0.2),transparent)]" />
      <div className="relative">
        <p className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-4 py-2 text-lg font-bold">
          <span className="h-3 w-3 rounded-full bg-[#22a35a]" />
          {site.status}
        </p>
        <h1 className="mt-7 font-display font-extrabold tracking-[-0.02em] text-[76px] leading-[0.95]">Rahmandhika</h1>
        <p className="mt-4 text-[30px] font-bold text-muted">{site.headline}</p>
        <p className="mt-6 max-w-[560px] text-2xl leading-snug">Stride on the App Store · live web systems for a retail client</p>
        <p className="mt-10 text-xl font-bold text-blue-ink">rahmandhika.com</p>
      </div>
      <div className="relative w-[380px]">
        <div className="absolute inset-x-[6%] bottom-0 top-[12%] rounded-[32px] bg-blue" />
        <Image src="/me/sticker.webp" alt="" width={1000} height={1000} priority className="relative" />
      </div>
    </div>
  );
}
