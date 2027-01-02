import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMMUNITY_STATS, DISCORD_INVITE_URL } from "@/data/community";
import { HeroTerminal } from "@/components/home/HeroTerminal";
import { NetworkBackground } from "@/components/NetworkBackground";
import { BentoAboutStructure } from "@/components/home/BentoAboutStructure";
import { AgendaSection } from "@/components/home/AgendaSection";
import { JournalSection } from "@/components/home/JournalSection";
import { FaqAndCollabSection } from "@/components/home/FaqAndCollabSection";

export default function HomePage() {
  const groupUrl = process.env.NEXT_PUBLIC_COMMUNITY_GROUP_URL || "/daftar";
  const isExternalGroup = groupUrl.startsWith("http");

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FAFAFA] dark:bg-[#070B14]">
        {/* Subtle Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* Interactive Network & Spotlight Canvas */}
        <NetworkBackground />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 dark:bg-[#00D4FF]" />
                <span>BOJONEGORO · TECH COMMUNITY</span>
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] dark:text-white">
                Tumbuh, berkarya, dan berdampak dari{" "}
                <span className="text-cyan-600 dark:text-[#00D4FF]">Bojonegoro.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                Ruang kolaborasi bagi developer, designer, dan pegiat teknologi Bojonegoro untuk
                berdiskusi, membangun proyek terbuka, dan tumbuh bersama.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {isExternalGroup ? (
                  <a
                    href={groupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:brightness-110"
                  >
                    <span>Gabung Komunitas</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href="/daftar"
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:brightness-110"
                  >
                    <span>Daftar Anggota</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                <Link
                  href="#event"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:border-slate-700"
                >
                  <span>Agenda Kopdar</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
              </div>

              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Atau diskusi kode &amp; voice session di{" "}
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition hover:text-cyan-600 dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-[#00D4FF]"
                >
                  Discord Server ↗
                </a>
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroTerminal />
            </div>
          </div>

          {/* Hairline Stats Row */}
          <div className="mt-16 grid grid-cols-1 divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
            {COMMUNITY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between px-2 py-5 sm:px-6"
              >
                <span className="font-mono text-xs text-slate-500 uppercase dark:text-slate-400">
                  {stat.label}
                </span>
                <span className="font-mono text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / TENTANG & STRUKTUR + 02 / JENJANG */}
      <BentoAboutStructure />

      {/* 03 / AGENDA EVENT */}
      <AgendaSection />

      {/* 04 / JURNAL & TULISAN */}
      <JournalSection />

      {/* 05 / FAQ & KOLABORASI */}
      <FaqAndCollabSection />

      {/* CLOSING CTA */}
      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800/80 dark:bg-[#070B14]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-mono text-xs text-cyan-600 uppercase dark:text-[#00D4FF]">
              Terbuka untuk Semua Level
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Siap berkarya bareng BojonegoroDev?
            </h2>
          </div>
          <Link
            href="/daftar"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:brightness-110"
          >
            <span>Daftar Sekarang</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
