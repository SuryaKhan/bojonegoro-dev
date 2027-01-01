import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/community";

export const metadata: Metadata = {
  title: "Jurnal & Tulisan — BojonegoroDev",
  description:
    "Kumpulan artikel teknis, catatan kopdar, dan cerita developer lokal dari komunitas BojonegoroDev.",
};

export default function JurnalPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] py-14 sm:py-20 dark:bg-[#070B14]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
          <p className="font-mono text-xs font-medium tracking-widest text-cyan-600 uppercase dark:text-[#00D4FF]">
            Jurnal Komunitas
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Tulisan &amp; Catatan Anggota
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            Dokumentasi pembelajaran, panduan praktis, dan cerita ekosistem teknologi dari
            Bojonegoro.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/jurnal/${post.slug}`}
              className="group block py-8 transition hover:bg-slate-100/40 sm:px-3 dark:hover:bg-white/[0.02]"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-cyan-600 dark:text-[#00D4FF]">{post.category}</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="text-slate-400">{post.date}</span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="text-slate-400">{post.readTime}</span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-600 sm:text-2xl dark:text-white dark:group-hover:text-[#00D4FF]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                    Oleh {post.author}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-600 dark:group-hover:text-[#00D4FF]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
