import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#FAFAFA] px-4 py-20 dark:bg-[#070B14]">
      <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-8 sm:p-10 dark:border-slate-800 dark:bg-[#0B1120]">
        <p className="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
          404 / NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Alamat yang kamu buka mungkin sudah dipindahkan atau belum tersedia. Kamu bisa kembali
          ke beranda atau langsung cek bagian lain di BojonegoroDev.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 dark:border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/showcase"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 dark:border-slate-800 dark:text-slate-300"
          >
            <span>Showcase</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/jurnal"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:border-slate-300 dark:border-slate-800 dark:text-slate-300"
          >
            <span>Jurnal</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
