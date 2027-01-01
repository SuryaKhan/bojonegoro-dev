"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { updateProfile } from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import {
  Award,
  CheckCircle2,
  Code2,
  Edit3,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { db } from "@/lib/firebase";

interface MemberProfile {
  fullName?: string;
  nickname?: string;
  email?: string;
  whatsapp?: string;
  interest?: string;
  tier?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  github?: string;
}

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [profile, setProfile] = useState<MemberProfile | null>(null);
  const [fetchedUid, setFetchedUid] = useState<string | null>(null);
  const fetching = Boolean(user && db && fetchedUid !== user.uid);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [interest, setInterest] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [github, setGithub] = useState("");

  useEffect(() => {
    if (!user || !db) return;

    let cancelled = false;

    getDoc(doc(db, "members", user.uid))
      .then((snap) => {
        if (!cancelled && snap.exists()) {
          const data = snap.data() as MemberProfile;
          setProfile(data);
          setFullName(data.fullName || "");
          setNickname(data.nickname || user.displayName || "");
          setInterest(data.interest || "");
          setLocation(data.location || "Bojonegoro");
          setBio(data.bio || "");
          setSkillsInput(Array.isArray(data.skills) ? data.skills.join(", ") : "");
          setGithub(data.github || "");
        }
      })
      .finally(() => {
        if (!cancelled) setFetchedUid(user.uid);
      });

    return () => {
      cancelled = true;
    };
  }, [user]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !db) return;

    setSaving(true);
    setSaveMessage(null);

    const parsedSkills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);

    const updated: MemberProfile = {
      fullName: fullName.trim(),
      nickname: nickname.trim() || user.displayName || "member",
      interest: interest.trim(),
      location: location.trim() || "Bojonegoro",
      bio: bio.trim(),
      skills: parsedSkills,
      github: github.trim(),
    };

    try {
      await setDoc(
        doc(db, "members", user.uid),
        {
          ...updated,
          email: profile?.email || user.email || "",
          tier: profile?.tier || "Explorer",
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      if (updated.nickname && updated.nickname !== user.displayName) {
        await updateProfile(user, { displayName: updated.nickname });
      }

      setProfile((prev) => ({ ...prev, ...updated }));
      setEditing(false);
      setSaveMessage("Profil berhasil diperbarui dan tampil di Direktori Anggota.");
    } catch {
      setSaveMessage("Gagal menyimpan perubahan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || fetching) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">Memuat profil anggota...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Kamu belum login
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Silakan masuk atau daftar terlebih dahulu untuk melihat kartu anggota.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/login"
            className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Login
          </Link>
          <Link
            href="/daftar"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#00D4FF] dark:text-slate-950"
          >
            Daftar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAFAFA] px-4 py-12 dark:bg-[#070B14]">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1120]">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
            <div className="flex items-center gap-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-cyan-600 dark:border-slate-800 dark:bg-[#070B14] dark:text-[#00D4FF]">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {profile?.fullName || profile?.nickname || user.displayName || "Anggota"}
                </h1>
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  @{profile?.nickname || user.displayName || "member"} ·{" "}
                  {profile?.location || "Bojonegoro"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:bg-cyan-500/10 dark:text-[#00D4FF]">
                <Award className="h-3.5 w-3.5" />
                {profile?.tier || "Explorer"}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSaveMessage(null);
                  setEditing((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-200"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>{editing ? "Tutup Edit" : "Edit Profil"}</span>
              </button>
            </div>
          </div>

          {saveMessage && (
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{saveMessage}</span>
            </div>
          )}

          {editing ? (
            <form onSubmit={handleSaveProfile} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    Nama Panggilan
                  </label>
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    Role / Bidang Minat
                  </label>
                  <input
                    type="text"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    placeholder="Contoh: Frontend Developer, UI/UX"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    Domisili / Kecamatan
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Contoh: Kapas, Bojonegoro"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                  Bio Singkat (tampil di Direktori Anggota)
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Ceritakan fokus belajarmu atau proyek yang sedang kamu kerjakan..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    Skills (pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    placeholder="Next.js, TypeScript, Figma"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-slate-500 dark:text-slate-400">
                    URL GitHub
                  </label>
                  <input
                    type="url"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="https://github.com/username"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  {saving ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#070B14]">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Mail className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                    <span>Email</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {profile?.email || user.email}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#070B14]">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Phone className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                    <span>WhatsApp / HP</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                    {profile?.whatsapp || "-"}
                  </p>
                </div>
              </div>

              {(profile?.interest || profile?.bio) && (
                <div className="mt-4 space-y-3 rounded-lg border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#070B14]">
                  {profile?.interest && (
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                        <span>Bidang / Role</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                        {profile.interest}
                      </p>
                    </div>
                  )}
                  {profile?.bio && (
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {profile.bio}
                    </p>
                  )}
                </div>
              )}

              {(profile?.skills?.length || profile?.github) && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {profile?.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="rounded border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-[#070B14] dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {profile?.github && (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-600 hover:underline dark:text-[#00D4FF]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                  {profile?.location || "Bojonegoro"}
                </span>
                <Link
                  href="/anggota"
                  className="font-semibold text-cyan-600 hover:underline dark:text-[#00D4FF]"
                >
                  Lihat Direktori Anggota →
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
