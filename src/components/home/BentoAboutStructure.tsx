"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { MEMBER_TIERS, STRUCTURE_DIVISIONS } from "@/data/community";

export function BentoAboutStructure() {
  const [activeDivIdx, setActiveDivIdx] = useState(0);
  const [activeTierIdx, setActiveTierIdx] = useState(0);
  const activeDiv = STRUCTURE_DIVISIONS[activeDivIdx] ?? STRUCTURE_DIVISIONS[0];

  return (
    <>
      {/* 01 / TENTANG & STRUKTUR */}
      <section
        id="tentang"
        className="scroll-mt-20 border-t border-slate-200 bg-white py-20 dark:border-slate-800/80 dark:bg-[#070B14]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end dark:border-slate-800">
            <div>
              <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
                01 / Ekosistem &amp; Penggerak
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                Dibangun oleh talenta lokal, untuk dampak nyata.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Terbuka bagi pelajar, mahasiswa, pekerja remote, hingga engineer berpengalaman di
              Bojonegoro untuk belajar dan berkarya bersama.
            </p>
          </div>

          {/* 3 Architectural Pillars */}
          <div className="grid divide-y divide-slate-200 border-b border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
            <div className="py-8 md:pr-8">
              <span className="font-mono text-xs text-cyan-600 dark:text-[#00D4FF]">01.</span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Sharing &amp; Kopdar Rutin
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Diskusi santai seputar web, mobile, UI/UX, cloud, hingga AI lewat pertemuan
                offline dan sesi online.
              </p>
            </div>
            <div className="py-8 md:px-8">
              <span className="font-mono text-xs text-cyan-600 dark:text-[#00D4FF]">02.</span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Jejaring Satu Frekuensi
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Temukan partner project, mentor karir, dan teman diskusi teknis langsung dari
                Bojonegoro.
              </p>
            </div>
            <div className="py-8 md:pl-8">
              <span className="font-mono text-xs text-cyan-600 dark:text-[#00D4FF]">03.</span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Karya &amp; Open Source
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Menginisiasi proyek kolaborasi terbuka yang bermanfaat bagi masyarakat dan UMKM
                setempat.
              </p>
            </div>
          </div>

          {/* Interactive Structure Explorer */}
          <div id="struktur" className="scroll-mt-24 pt-14">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h3 className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                Struktur &amp; Jobdesc Tim
              </h3>
              <span className="font-mono text-xs text-slate-400">
                Pilih divisi untuk melihat detail
              </span>
            </div>

            <div className="mt-5 grid overflow-hidden rounded-xl border border-slate-200 lg:grid-cols-12 dark:border-slate-800">
              <div className="divide-y divide-slate-200 bg-slate-50/70 lg:col-span-5 lg:border-r lg:border-slate-200 dark:divide-slate-800 dark:bg-[#0B1120] dark:lg:border-slate-800">
                {STRUCTURE_DIVISIONS.map((item, idx) => {
                  const isActive = idx === activeDivIdx;
                  return (
                    <button
                      key={item.role}
                      type="button"
                      onClick={() => setActiveDivIdx(idx)}
                      className={`flex w-full items-center justify-between px-5 py-4 text-left transition ${
                        isActive
                          ? "bg-white dark:bg-[#11192E]"
                          : "hover:bg-white/60 dark:hover:bg-white/[0.02]"
                      }`}
                    >
                      <div>
                        <span
                          className={`font-mono text-[11px] uppercase ${
                            isActive
                              ? "text-cyan-600 dark:text-[#00D4FF]"
                              : "text-slate-400"
                          }`}
                        >
                          {item.division}
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                          {item.role}
                        </p>
                      </div>
                      <span
                        className={`h-2 w-2 rounded-full transition ${
                          isActive
                            ? "bg-cyan-600 dark:bg-[#00D4FF]"
                            : "bg-transparent"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-7 dark:bg-[#0B1120]/60">
                <div>
                  <span className="font-mono text-xs font-medium text-cyan-600 dark:text-[#00D4FF]">
                    {activeDiv.division}
                  </span>
                  <h4 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {activeDiv.role}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {activeDiv.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                    {activeDiv.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00D4FF]" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800/80">
                  <span className="font-mono text-xs text-slate-400">
                    0{activeDivIdx + 1} / 0{STRUCTURE_DIVISIONS.length}
                  </span>
                  <Link
                    href={`/daftar?divisi=${encodeURIComponent(activeDiv.role)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-[#00D4FF]"
                  >
                    <span>Gabung divisi ini</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / JENJANG ANGGOTA */}
      <section
        id="jenjang"
        className="scroll-mt-20 border-t border-slate-200 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-[#090E1A]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              02 / Cara Berpartisipasi
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Cara Ikut Terlibat
            </h2>
          </div>

          <div className="mt-10 grid divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0B1120]">
            {MEMBER_TIERS.map((tier, idx) => {
              const isSelected = idx === activeTierIdx;
              return (
                <button
                  key={tier.name}
                  type="button"
                  onClick={() => setActiveTierIdx(idx)}
                  className={`flex flex-col justify-between p-6 text-left transition sm:p-7 ${
                    isSelected
                      ? "bg-slate-50/90 dark:bg-[#11192E]"
                      : "hover:bg-slate-50/50 dark:hover:bg-white/[0.02]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected
                            ? "text-cyan-600 dark:text-[#00D4FF]"
                            : "text-slate-400"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {tier.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {tier.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {tier.criteria.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-600 dark:bg-[#00D4FF]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
