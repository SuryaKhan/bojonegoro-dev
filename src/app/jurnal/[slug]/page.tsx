import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/community";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Artikel Tidak Ditemukan — BojonegoroDev" };
  }
  return {
    title: `${post.title} — BojonegoroDev`,
    description: post.excerpt,
  };
}

async function JurnalArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <Link
        href="/jurnal"
        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-[#00D4FF]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Kembali ke Jurnal</span>
      </Link>

      <header className="mt-8 border-b border-slate-200 pb-8 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="text-cyan-600 dark:text-[#00D4FF]">{post.category}</span>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-slate-400">{post.readTime}</span>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-slate-400">{post.date}</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {post.excerpt}
        </p>

        <p className="mt-5 font-mono text-xs text-slate-500 dark:text-slate-400">
          Ditulis oleh <span className="text-slate-900 dark:text-white">{post.author}</span>
        </p>
      </header>

      <div className="mt-8 space-y-6 text-base leading-8 text-slate-700 dark:text-slate-300">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <footer className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#0B1120]">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Punya tulisan atau catatan teknis?
          </p>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Gabung BojonegoroDev dan bagikan insight-mu bersama anggota lain.
          </p>
        </div>
        <Link
          href="/daftar"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
        >
          <span>Daftar Anggota</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </footer>
    </div>
  );
}

export default function JurnalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] py-14 sm:py-20 dark:bg-[#070B14]">
      <Suspense
        fallback={
          <div className="mx-auto max-w-3xl px-4 py-12 font-mono text-xs text-slate-400 sm:px-6 lg:px-8">
            Memuat artikel...
          </div>
        }
      >
        <JurnalArticleContent params={params} />
      </Suspense>
    </article>
  );
}
