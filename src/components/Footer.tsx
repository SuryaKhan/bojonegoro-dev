import Link from "next/link";
import { DISCORD_INVITE_URL } from "@/data/community";
import { Logo } from "./Logo";

export function Footer() {
  const groupUrl = process.env.NEXT_PUBLIC_COMMUNITY_GROUP_URL;

  return (
    <footer className="border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#070B14]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo size="md" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Rumah kolaborasi bagi developer, designer, dan pegiat teknologi di Bojonegoro untuk
              belajar bersama dan membangun karya digital yang berdampak.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Eksplorasi
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/tentang" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Tentang Komunitas
                </Link>
              </li>
              <li>
                <Link href="/event" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Agenda &amp; Event
                </Link>
              </li>
              <li>
                <Link href="/showcase" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Showcase Karya
                </Link>
              </li>
              <li>
                <Link href="/anggota" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Direktori Anggota
                </Link>
              </li>
              <li>
                <Link href="/jurnal" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Jurnal &amp; Tulisan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Komunitas
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/daftar" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Daftar Anggota
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Login Member
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-cyan-600 dark:hover:text-[#00D4FF]">
                  Kartu &amp; Profil Saya
                </Link>
              </li>
              {groupUrl ? (
                <li>
                  <a
                    href={groupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-cyan-600 dark:hover:text-[#00D4FF]"
                  >
                    Grup Diskusi Komunitas ↗
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-600 dark:hover:text-[#00D4FF]"
                >
                  Discord Server ↗
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/bojonegoro.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-600 dark:hover:text-[#00D4FF]"
                >
                  Instagram (@bojonegoro.dev) ↗
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bojonegorodev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-600 dark:hover:text-[#00D4FF]"
                >
                  GitHub BojonegoroDev ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© 2027 BojonegoroDev. Dibangun bersama oleh komunitas.</p>
          <p className="font-mono text-cyan-600 dark:text-[#00D4FF]">{"<bojonegoro.dev />"}</p>
        </div>
      </div>
    </footer>
  );
}
