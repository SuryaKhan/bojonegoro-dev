"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { addDoc, collection, getDocs, limit, orderBy, query, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, Code2, ExternalLink, Plus, X } from "lucide-react";
import { SHOWCASE_PROJECTS, type ShowcaseProject } from "@/data/community";
import { db, isFirebaseConfigured } from "@/lib/firebase";

const CATEGORIES = ["Semua", "Web App", "Open Source", "Mobile", "Tools"] as const;

export function ShowcaseClient() {
  const [category, setCategory] = useState<string>("Semua");
  const [projects, setProjects] = useState<ShowcaseProject[]>(SHOWCASE_PROJECTS);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  // Submit project form state
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [author, setAuthor] = useState("");
  const [projCategory, setProjCategory] = useState<ShowcaseProject["category"]>("Web App");
  const [stackInput, setStackInput] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    let cancelled = false;
    const loadRemoteProjects = async () => {
      try {
        const q = query(
          collection(db!, "showcase_projects"),
          orderBy("createdAt", "desc"),
          limit(24)
        );
        const snap = await getDocs(q);
        if (cancelled || snap.empty) return;

        const remote: ShowcaseProject[] = snap.docs.map((d) => {
          const data = d.data();
          const catRaw = String(data.category || "Web App");
          const validCat: ShowcaseProject["category"] =
            catRaw === "Open Source" || catRaw === "Mobile" || catRaw === "Tools"
              ? catRaw
              : "Web App";

          return {
            id: d.id,
            title: String(data.title || "Proyek Komunitas"),
            tagline: String(data.tagline || ""),
            description: String(data.description || data.tagline || ""),
            category: validCat,
            status: "In Progress",
            author: String(data.author || "Anggota BojonegoroDev"),
            stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
            repoUrl: data.repoUrl ? String(data.repoUrl) : undefined,
          };
        });

        setProjects([...remote, ...SHOWCASE_PROJECTS]);
      } catch {
        // Fallback to curated showcase projects
      }
    };

    loadRemoteProjects();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered =
    category === "Semua"
      ? projects
      : projects.filter((p) => p.category === category);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !tagline.trim()) return;

    const stackList = stackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4);

    const newProject: ShowcaseProject = {
      id: `local-${Date.now()}`,
      title: title.trim(),
      tagline: tagline.trim(),
      description: tagline.trim(),
      category: projCategory,
      status: "In Progress",
      author: author.trim() || "Anggota BojonegoroDev",
      stack: stackList,
      repoUrl: repoUrl.trim() || undefined,
    };

    setSubmitting(true);
    try {
      if (isFirebaseConfigured && db) {
        const docRef = await addDoc(collection(db, "showcase_projects"), {
          title: newProject.title,
          tagline: newProject.tagline,
          description: newProject.description,
          category: newProject.category,
          status: newProject.status,
          author: newProject.author,
          stack: newProject.stack,
          repoUrl: newProject.repoUrl || null,
          createdAt: serverTimestamp(),
        });
        newProject.id = docRef.id;
      }
    } catch {
      // Keep local addition if Firestore write fails
    } finally {
      setProjects((prev) => [newProject, ...prev]);
      setTitle("");
      setTagline("");
      setAuthor("");
      setStackInput("");
      setRepoUrl("");
      setSubmitting(false);
      setShowSubmitModal(false);
    }
  };

  return (
    <div>
      {/* Filter & Action Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                  active
                    ? "bg-slate-900 text-white dark:bg-[#00D4FF] dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowSubmitModal(true)}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Ajukan Karya</span>
        </button>
      </div>

      {/* Hairline Project Grid */}
      <div className="mt-8 grid divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-2 md:divide-y-0 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0B1120]">
        {filtered.map((project, idx) => (
          <article
            key={project.id}
            className={`flex flex-col justify-between p-6 sm:p-8 ${
              idx % 2 === 0 ? "md:border-r md:border-slate-200 dark:md:border-slate-800" : ""
            } ${idx >= 2 ? "md:border-t md:border-slate-200 dark:md:border-slate-800" : ""}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span className="text-cyan-600 dark:text-[#00D4FF]">
                  {project.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    project.status === "Live"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : project.status === "Open Source"
                        ? "text-cyan-600 dark:text-[#00D4FF]"
                        : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {project.status}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {project.title}
              </h2>
              <p className="mt-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                {project.tagline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {project.description}
              </p>

              {project.stack.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>{project.author}</span>
              <div className="flex items-center gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 transition hover:text-cyan-600 dark:text-slate-300 dark:hover:text-[#00D4FF]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                )}
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 transition hover:text-cyan-600 dark:text-white dark:hover:text-[#00D4FF]"
                  >
                    <span>Lihat</span>
                    {project.demoUrl.startsWith("http") ? (
                      <ExternalLink className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    )}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Submit Project Modal */}
      {showSubmitModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setShowSubmitModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-project-title"
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3
                id="submit-project-title"
                className="text-lg font-bold text-slate-900 dark:text-white"
              >
                Ajukan Karya ke Showcase
              </h3>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="mt-5 space-y-4">
              <div>
                <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                  Nama Proyek *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Sistem Antrean Puskesmas Bojonegoro"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Kategori
                  </label>
                  <select
                    value={projCategory}
                    onChange={(e) =>
                      setProjCategory(e.target.value as ShowcaseProject["category"])
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  >
                    <option value="Web App">Web App</option>
                    <option value="Open Source">Open Source</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Tools">Tools</option>
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Pembuat / Tim
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Nama kamu atau tim"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                  Deskripsi Singkat *
                </label>
                <textarea
                  required
                  rows={3}
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="Jelaskan masalah yang diselesaikan dan fitur utamanya..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Tech Stack (pisahkan koma)
                  </label>
                  <input
                    type="text"
                    value={stackInput}
                    onChange={(e) => setStackInput(e.target.value)}
                    placeholder="Next.js, Tailwind, Firebase"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Link GitHub / Repo
                  </label>
                  <input
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  {submitting ? "Menyimpan..." : "Tambahkan ke Daftar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
