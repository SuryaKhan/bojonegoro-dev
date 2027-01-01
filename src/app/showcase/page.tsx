import type { Metadata } from "next";
import { ShowcaseClient } from "@/components/showcase/ShowcaseClient";

export const metadata: Metadata = {
  title: "Showcase Karya — BojonegoroDev",
  description:
    "Kumpulan proyek digital, aplikasi web, mobile, dan inisiatif open-source dari talenta teknologi Bojonegoro.",
};

export default function ShowcasePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] py-14 sm:py-20 dark:bg-[#070B14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
            Showcase / Karya Lokal
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Proyek &amp; Open Source Anggota
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Eksplorasi produk digital, eksperimen teknis, dan proyek kolaborasi yang dibangun oleh
            komunitas BojonegoroDev.
          </p>
        </div>

        <ShowcaseClient />
      </div>
    </div>
  );
}
