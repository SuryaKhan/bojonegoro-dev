import type { Metadata } from "next";
import { AnggotaClient } from "@/components/anggota/AnggotaClient";

export const metadata: Metadata = {
  title: "Direktori Anggota — BojonegoroDev",
  description:
    "Temukan developer, UI/UX designer, dan pegiat teknologi lokal dari BojonegoroDev untuk berkolaborasi.",
};

export default function AnggotaPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] py-14 sm:py-20 dark:bg-[#070B14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
            Direktori Talenta
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Anggota BojonegoroDev
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Kenali talenta digital Bojonegoro berdasarkan bidang keahlian dan tingkat partisipasi
            di komunitas.
          </p>
        </div>

        <AnggotaClient />
      </div>
    </div>
  );
}
