"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { ArrowUpRight, MapPin, Search, UserPlus } from "lucide-react";
import { DIRECTORY_MEMBERS, type DirectoryMember } from "@/data/community";
import { db, isFirebaseConfigured } from "@/lib/firebase";

const TRACK_FILTERS = ["Semua", "Web", "UI/UX", "Mobile", "AI"] as const;

const TRACK_KEYWORDS: Record<Exclude<(typeof TRACK_FILTERS)[number], "Semua">, string[]> = {
  Web: [
    "web",
    "full",
    "front",
    "back",
    "react",
    "next",
    "node",
    "laravel",
    "php",
    "html",
    "css",
    "typescript",
    "javascript",
  ],
  "UI/UX": ["ui", "ux", "design", "figma", "product"],
  Mobile: ["mobile", "android", "ios", "flutter", "kotlin", "swift", "react native"],
  AI: ["ai", "ml", "machine", "data", "python", "llm", "automation"],
};

export function AnggotaClient() {
  const [search, setSearch] = useState("");
  const [trackFilter, setTrackFilter] = useState<string>("Semua");
  const [members, setMembers] = useState<DirectoryMember[]>(DIRECTORY_MEMBERS);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    let cancelled = false;
    const loadFirestoreMembers = async () => {
      try {
        const q = query(
          collection(db!, "members"),
          orderBy("createdAt", "desc"),
          limit(30)
        );
        const snap = await getDocs(q);
        if (cancelled || snap.empty) return;

        const remoteMembers: DirectoryMember[] = snap.docs.map((docSnap) => {
          const data = docSnap.data();
          const name = String(data.fullName || data.nickname || "Anggota");
          const interest = String(data.interest || "Tech Enthusiast");
          const tierRaw = String(data.tier || "Member");
          const tier: DirectoryMember["tier"] =
            tierRaw === "Founder" || tierRaw === "Core Team" ? tierRaw : "Member";

          const customSkills = Array.isArray(data.skills)
            ? data.skills.map(String).filter(Boolean).slice(0, 4)
            : interest
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
                .slice(0, 3);

          return {
            id: docSnap.id,
            name,
            role: interest,
            tier,
            location: String(data.location || "Bojonegoro"),
            bio: String(
              data.bio ||
                `Anggota terdaftar BojonegoroDev dengan minat di bidang ${interest}.`
            ),
            skills: customSkills,
            github: data.github ? String(data.github) : undefined,
          };
        });

        setMembers([...remoteMembers, ...DIRECTORY_MEMBERS]);
      } catch {
        // Keep curated directory if Firestore rules restrict public reads
      }
    };

    loadFirestoreMembers();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = members.filter((m) => {
    const searchable = `${m.role} ${m.bio} ${m.skills.join(" ")}`.toLowerCase();
    const matchesTrack =
      trackFilter === "Semua" ||
      (TRACK_KEYWORDS[trackFilter as keyof typeof TRACK_KEYWORDS]?.some((kw) =>
        searchable.includes(kw)
      ) ??
        true);
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.skills.some((s) => s.toLowerCase().includes(q));
    return matchesTrack && matchesSearch;
  });

  const coreMembers = filtered.filter(
    (m) => m.tier === "Founder" || m.tier === "Core Team"
  );
  const communityMembers = filtered.filter((m) => m.tier === "Member");

  const renderMemberCard = (member: DirectoryMember) => (
    <div
      key={member.id}
      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
    >
      <div>
        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="text-cyan-600 dark:text-[#00D4FF]">{member.tier}</span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <MapPin className="h-3 w-3" />
            {member.location}
          </span>
        </div>

        <h2 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          {member.name}
        </h2>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {member.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {member.bio}
        </p>
      </div>

      <div className="mt-5 flex items-end justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>

        {member.github && (
          <a
            href={member.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-0.5 font-mono text-xs text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-[#00D4FF]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <div>
      {/* Search & Track Filter */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center dark:border-slate-800">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, role, atau skill (misal: Next.js, Figma)..."
            aria-label="Cari anggota"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#0B1120] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1.5">
            {TRACK_FILTERS.map((track) => {
              const active = trackFilter === track;
              return (
                <button
                  key={track}
                  type="button"
                  onClick={() => setTrackFilter(track)}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "bg-slate-900 text-white dark:bg-[#00D4FF] dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-300"
                  }`}
                >
                  {track}
                </button>
              );
            })}
          </div>

          <Link
            href="/daftar"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Daftar</span>
          </Link>
        </div>
      </div>

      {/* Member Directory Structured Sections */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0B1120]">
          {members.length === 0 ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-slate-900 dark:text-white">
                Belum ada anggota terdaftar di direktori.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Jadilah Founding Member pertama BojonegoroDev dan perkenalkan profilmu di sini!
              </p>
              <div className="pt-2">
                <Link
                  href="/daftar"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Daftar Jadi Anggota Pertama</span>
                </Link>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Tidak ada anggota yang cocok dengan pencarian &ldquo;{search}&rdquo;.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {coreMembers.length > 0 && (
            <section>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-600 dark:text-[#00D4FF]">
                    Penggerak Komunitas
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                    Founder &amp; Core Team
                  </h2>
                </div>
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-500 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-400">
                  {coreMembers.length} orang
                </span>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {coreMembers.map(renderMemberCard)}
              </div>
            </section>
          )}

          <section>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                  Anggota Terdaftar
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                  Community Members
                </h2>
              </div>
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-500 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-400">
                {communityMembers.length} orang
              </span>
            </div>

            {communityMembers.length === 0 ? (
              <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white/60 p-8 text-center dark:border-slate-800 dark:bg-[#0B1120]/60">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {search || trackFilter !== "Semua"
                    ? "Belum ada Community Member di filter ini."
                    : "Belum ada Community Member lainnya yang terdaftar."}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Jadilah angkatan pertama (Founding Members) BojonegoroDev!
                </p>
                <div className="mt-4">
                  <Link
                    href="/daftar"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    <span>Gabung Sekarang</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {communityMembers.map(renderMemberCard)}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
