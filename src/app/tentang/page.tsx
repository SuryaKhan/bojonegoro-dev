import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, Sparkles, Users } from "lucide-react";
import { DISCORD_INVITE_URL, FOCUS_TRACKS, STRUCTURE_DIVISIONS } from "@/data/community";

export const metadata: Metadata = {
  title: "Tentang Kami — BojonegoroDev",
  description:
    "Kenali visi, misi, fokus bidang teknologi, struktur divisi, dan kode etik komunitas teknologi BojonegoroDev.",
};

const CODE_OF_CONDUCT = [
  {
    title: "Inklusif & Ramah Pemula",
    desc: "Tidak ada pertanyaan yang terlalu dasar. Semua level—dari pelajar SMK/mahasiswa hingga senior engineer—setara dan saling mendukung.",
  },
  {
    title: "Saling Menghargai & Profesional",
    desc: "Jaga etika saat berdiskusi, mereview kode, atau memberi masukan. Kritik kodenya, bukan orangnya.",
  },
  {
    title: "Berbagi Pengetahuan Tanpa Pamrih",
    desc: "Dorong budaya open-source, dokumentasi terbuka, dan kolaborasi nyata untuk kemajuan talenta digital Bojonegoro.",
  },
  {
    title: "Bebas Spam & Promosi Berlebihan",
    desc: "Gunakan ruang komunitas untuk diskusi teknologi, kolaborasi, dan info peluang yang relevan—bukan spam atau penipuan.",
  },
];

export default function TentangPage() {
  const groupUrl = process.env.NEXT_PUBLIC_COMMUNITY_GROUP_URL || "/daftar";
  const isExternalGroup = groupUrl.startsWith("http");

  return (
    <div className="bg-[#FAFAFA] dark:bg-[#070B14]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 py-16 sm:py-24 dark:border-slate-800/80">
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_60%,transparent_100%)]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
            <span>TENTANG BOJONEGORODEV</span>
          </div>

          <h1 className="mt-6 text-3xl font-bold tracking-[-0.03em] text-slate-900 sm:text-5xl dark:text-white">
            Ekosistem teknologi yang lahir dari{" "}
            <span className="text-cyan-600 dark:text-[#00D4FF]">semangat lokal.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            BojonegoroDev mempertemukan pelajar, mahasiswa, pekerja remote, founder, dan pegiat IT
            di Bojonegoro untuk saling belajar, berjejaring, dan membangun karya digital yang
            berdampak.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {isExternalGroup ? (
              <a
                href={groupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:bg-cyan-300"
              >
                <span>Gabung Grup Komunitas</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href="/daftar"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:bg-cyan-300"
              >
                <span>Daftar Jadi Anggota</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            <Link
              href="/anggota"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:border-slate-600"
            >
              <Users className="h-4 w-4" />
              <span>Lihat Direktori Anggota</span>
            </Link>
          </div>

          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Atau gabung diskusi teknis &amp; study room di{" "}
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
      </section>

      {/* Apa itu BojonegoroDev + Visi Misi */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0B1120]">
              <p className="font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
                Latar Belakang
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                Apa itu BojonegoroDev?
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                <p>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    BojonegoroDev
                  </strong>{" "}
                  adalah komunitas teknologi yang berfokus pada pengembangan skill, kolaborasi,
                  dan inovasi di bidang IT. Diinisiasi sejak{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">2025</strong> dan
                  resmi diluncurkan pada tanggal{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    1 Januari 2027
                  </strong>
                  , komunitas ini hadir untuk menghubungkan developer, desainer, pelajar, pekerja
                  remote, dan profesional IT di Bojonegoro dalam satu ekosistem yang saling
                  mendukung dan berbagi ilmu.
                </p>
                <p>
                  Sebagai komunitas yang berdiri secara{" "}
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    mandiri dan independen
                  </strong>
                  , BojonegoroDev tidak berada di bawah naungan institusi maupun bagian dari
                  struktur organisasi mana pun. Kami membuka ruang seluas-luasnya bagi talenta
                  digital lokal untuk saling mengenal dan tumbuh bersama dari daerah.
                </p>
                <p>
                  Dengan semangat kolaboratif, kami berkomitmen menciptakan lingkungan yang
                  mendukung pembelajaran, eksplorasi, dan pengembangan ide kreatif—mulai dari
                  pengembangan web, aplikasi mobile, desain UI/UX, AI, hingga proyek open-source
                  yang bermanfaat bagi masyarakat dan UMKM di Bojonegoro.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#0B1120]">
              <p className="font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
                Arah &amp; Tujuan
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                Visi &amp; Misi
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Membangun ekosistem teknologi Bojonegoro yang aktif, kolaboratif, dan menghasilkan
                talenta serta karya digital yang relevan.
              </p>
              <ul className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00D4FF]" />
                  <span>Menghubungkan sesama pegiat IT lokal lewat kopdar dan diskusi rutin.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00D4FF]" />
                  <span>Mendorong budaya berbagi ilmu, mentoring, dan proyek open-source.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-[#00D4FF]" />
                  <span>Membuka peluang kolaborasi dengan kampus, sekolah, dan UMKM daerah.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fokus Bidang */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090E1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              Fokus Bidang
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Topik yang kita pelajari &amp; bangun bersama
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOCUS_TRACKS.map((track) => (
              <div
                key={track.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFA] p-5 dark:border-slate-800 dark:bg-[#0B1120]"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {track.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {track.description}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3 dark:border-slate-800">
                  {track.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Divisi Core Team */}
      <section className="border-t border-slate-200 py-16 sm:py-20 dark:border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              Penggerak Komunitas
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Divisi Core Team
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Terbuka bagi siapa saja yang ingin ikut berkontribusi mengelola program komunitas.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {STRUCTURE_DIVISIONS.map((div) => (
              <div
                key={div.role}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-cyan-600 dark:text-[#00D4FF]">
                    {div.division}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
                    {div.role}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{div.summary}</p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                    {div.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-[#00D4FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-right dark:border-slate-800">
                  <Link
                    href={`/daftar?divisi=${encodeURIComponent(div.role)}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-[#00D4FF]"
                  >
                    <span>Gabung divisi ini</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kode Etik Komunitas */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090E1A]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
            <ShieldCheck className="h-4 w-4" />
            <span>Code of Conduct</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            Kode Etik Komunitas
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Aturan sederhana agar ruang diskusi dan acara BojonegoroDev tetap aman, nyaman, dan
            produktif untuk semua anggota.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {CODE_OF_CONDUCT.map((rule, idx) => (
              <div
                key={rule.title}
                className="rounded-xl border border-slate-200 bg-[#FAFAFA] p-5 dark:border-slate-800 dark:bg-[#0B1120]"
              >
                <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                <h3 className="mt-1 text-base font-bold text-slate-900 dark:text-white">
                  {rule.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
