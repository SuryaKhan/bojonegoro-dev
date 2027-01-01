"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/community";

export function JournalSection() {
  const [category, setCategory] = useState("Semua");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePost]);

  const categories = ["Semua", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const visiblePosts =
    category === "Semua"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  const [leadPost, ...restPosts] = visiblePosts;

  return (
    <section
      id="blog"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50/70 py-20 dark:border-slate-800/80 dark:bg-[#090E1A]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              04 / Jurnal &amp; Tulisan
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Catatan dari Anggota
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => {
              const isSelected = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-md px-3 py-1 font-mono text-xs transition ${
                    isSelected
                      ? "bg-slate-900 text-white dark:bg-[#00D4FF] dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Magazine / Editorial Split */}
        {leadPost && (
          <div className="mt-8 grid overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 dark:border-slate-800 dark:bg-[#0B1120]">
            {/* Featured Lead Article */}
            <article
              onClick={() => setActivePost(leadPost)}
              className="group flex cursor-pointer flex-col justify-between p-6 transition hover:bg-slate-50/70 sm:p-8 lg:col-span-7 dark:hover:bg-white/[0.02]"
            >
              <div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-cyan-600 dark:text-[#00D4FF]">
                    {leadPost.category}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">/</span>
                  <span className="text-slate-400">{leadPost.readTime}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-cyan-600 sm:text-3xl dark:text-white dark:group-hover:text-[#00D4FF]">
                  {leadPost.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>
                  {leadPost.author} · {leadPost.date}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-[#00D4FF]">
                  Baca artikel
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>

            {/* Secondary Articles List */}
            {restPosts.length > 0 && (
              <div className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-5 lg:border-t-0 lg:border-l dark:divide-slate-800 dark:border-slate-800">
                {restPosts.map((post) => (
                  <article
                    key={post.slug}
                    onClick={() => setActivePost(post)}
                    className="group flex cursor-pointer flex-col justify-between p-6 transition hover:bg-slate-50/70 dark:hover:bg-white/[0.02]"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-cyan-600 dark:text-[#00D4FF]">
                          {post.category}
                        </span>
                        <span className="text-slate-400">{post.readTime}</span>
                      </div>
                      <h4 className="mt-2.5 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-cyan-600 dark:text-white dark:group-hover:text-[#00D4FF]">
                        {post.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>{post.author}</span>
                      <span className="text-slate-700 group-hover:text-cyan-600 dark:text-slate-300 dark:group-hover:text-[#00D4FF]">
                        Baca →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Slide-over Reader Drawer */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-drawer-title"
        >
          <div
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl sm:p-10 dark:border-slate-800 dark:bg-[#0B1120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-cyan-600 dark:text-[#00D4FF]">
                  {activePost.category}
                </span>
                <span className="text-slate-300 dark:text-slate-700">/</span>
                <span className="text-slate-400">{activePost.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Tutup artikel"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3
              id="journal-drawer-title"
              className="mt-6 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white"
            >
              {activePost.title}
            </h3>
            <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400">
              {activePost.author} · {activePost.date}
            </p>

            <div className="mt-8 space-y-5 text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300">
              {activePost.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <Link
                href="/jurnal"
                className="font-mono text-xs text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-[#00D4FF]"
              >
                Semua Jurnal →
              </Link>
              <Link
                href={`/jurnal/${activePost.slug}`}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
              >
                <span>Buka Halaman Artikel</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
