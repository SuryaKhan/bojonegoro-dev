"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { AlertCircle, CheckCircle2, Eye, EyeOff, Sparkles, UserPlus } from "lucide-react";
import { auth, db, isFirebaseConfigured } from "@/lib/firebase";

const OCCUPATION_OPTIONS = [
  "Pelajar / Mahasiswa",
  "Software Engineer / Developer",
  "UI/UX & Product Designer",
  "Freelancer / Remote Worker",
  "IT Support / Network / SysAdmin",
  "Pekerja Non-IT / Career Switcher",
  "Lainnya",
];

const TECH_INTERESTS = [
  "Web Development",
  "Mobile Development",
  "AI & Machine Learning",
  "Data Science & Analytics",
  "UI/UX & Product Design",
  "DevOps & Cloud",
  "Cyber Security",
  "IoT & Hardware",
  "QA & Testing",
  "IT Support & Networking",
];

function DaftarForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const divisiParam = searchParams.get("divisi")?.trim() || null;
  const [fullName, setFullName] = useState("");
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [occupation, setOccupation] = useState("");
  const [institution, setInstitution] = useState("");
  const [location, setLocation] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [dismissedDivision, setDismissedDivision] = useState(false);
  const requestedDivision = dismissedDivision ? null : divisiParam;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const toggleInterest = (topic: string) => {
    setSelectedInterests((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedFull = fullName.trim();
    const trimmedNick = nickname.trim();

    if (!trimmedFull && !trimmedNick) {
      setError("Isi minimal Nama panjang atau Nama panggilan.");
      return;
    }

    const hasMinLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    if (!hasMinLength || !hasUpper || !hasLower || !hasNumber || !hasSymbol) {
      setError(
        "Kata sandi minimal 8 karakter dan wajib mengandung huruf besar, huruf kecil, angka, serta simbol (seperti @, #, $, !)."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    if (!isFirebaseConfigured || !auth || !db) {
      setError(
        "Firebase belum dikonfigurasi. Salin .env.example menjadi .env.local lalu isi kredensial Firebase Anda."
      );
      return;
    }

    // Aturan penamaan: 1 kata diperlakukan sebagai nama panggilan, >1 kata sebagai nama panjang
    const combinedName = trimmedFull || trimmedNick;
    const isSingleWord = !combinedName.includes(" ");
    const resolvedNickname = trimmedNick || (isSingleWord ? combinedName : combinedName.split(" ")[0]);
    const resolvedFullName = trimmedFull || (isSingleWord ? "" : combinedName);

    setSubmitting(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(cred.user, {
        displayName: resolvedNickname,
      });

      const resolvedInterest =
        selectedInterests.length > 0
          ? selectedInterests.join(", ")
          : occupation || "Tech Enthusiast";

      await setDoc(doc(db, "members", cred.user.uid), {
        uid: cred.user.uid,
        fullName: resolvedFullName,
        nickname: resolvedNickname,
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        occupation: occupation || null,
        institution: institution.trim() || null,
        location: location.trim() || "Bojonegoro",
        interest: resolvedInterest,
        skills: selectedInterests,
        github: github.trim() || null,
        linkedin: linkedin.trim() || null,
        portfolio: portfolio.trim() || null,
        requestedDivision: requestedDivision || null,
        tier: "Member",
        createdAt: serverTimestamp(),
      });

      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1200);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Gagal mendaftar. Silakan coba lagi.";
      if (message.includes("email-already-in-use")) {
        setError("Email ini sudah terdaftar. Silakan login.");
      } else {
        setError(message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-12 sm:px-6 sm:py-16 dark:bg-[#0A1324]">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-50 px-4 py-1.5 text-xs font-semibold text-cyan-700 shadow-sm dark:border-[#00D4FF]/25 dark:bg-cyan-500/10 dark:text-[#00D4FF]">
            <Sparkles className="h-3.5 w-3.5" />
            Formulir Keanggotaan Komunitas
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Bergabung dengan BojonegoroDev
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Wadahi minat dan bakat teknologi Anda. Mari berkolaborasi, belajar bersama, membangun
            karya nyata, dan memajukan ekosistem teknologi di Bojonegoro.
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#111C33]"
        >
          <div className="flex items-start gap-3.5 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-[#00D4FF]">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Data Akun &amp; Kontak
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Informasi utama untuk akses login dan komunikasi komunitas.
              </p>
            </div>
          </div>

          {requestedDivision && (
            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-cyan-500/25 bg-cyan-50/70 px-4 py-3 text-xs text-cyan-800 dark:border-[#00D4FF]/25 dark:bg-cyan-500/10 dark:text-[#00D4FF]">
              <span>
                Minat bergabung divisi Core Team:{" "}
                <strong className="font-semibold">{requestedDivision}</strong>
              </span>
              <button
                type="button"
                onClick={() => setDismissedDivision(true)}
                className="font-mono text-[11px] opacity-75 hover:opacity-100"
              >
                Hapus
              </button>
            </div>
          )}

          {!isFirebaseConfigured && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/60 bg-amber-50 p-3.5 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Mode pratinjau: Kredensial Firebase di <code>.env.local</code> belum diisi,
                sehingga submit form belum akan menyimpan data ke Firestore.
              </span>
            </div>
          )}

          {error && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-300 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Pendaftaran berhasil! Mengarahkan ke halaman profil...</span>
            </div>
          )}

          <div className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Nama panjang{" "}
                  <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Nama panggilan{" "}
                  <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="Contoh: Budi"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Isi salah satu saja sudah cukup. Nama satu kata akan diperlakukan sebagai nama
              panggilan, sedangkan nama lebih dari satu kata sebagai nama panjang.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Alamat Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Nomor WhatsApp / HP <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Pekerjaan / Status{" "}
                  <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <select
                  value={occupation}
                  onChange={(e) => setOccupation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                >
                  <option value="">-- Pilih Status / Profesi --</option>
                  {OCCUPATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Instansi / Kampus / Sekolah{" "}
                  <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="Contoh: UNIGORO / SMKN 2 / Freelance"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Domisili Kecamatan / Kota{" "}
                <span className="font-normal text-slate-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Contoh: Bojonegoro Kota / Kapas / Luar Bojonegoro"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Minat &amp; Bidang Teknologi{" "}
                <span className="font-normal text-slate-400">(opsional, bisa pilih lebih dari satu)</span>
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {TECH_INTERESTS.map((topic) => {
                  const active = selectedInterests.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => toggleInterest(topic)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-[#00D4FF] dark:bg-cyan-500/15 dark:text-[#00D4FF]"
                          : "border-slate-200 bg-slate-50/60 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-[#0A1324] dark:text-slate-300 dark:hover:border-slate-600"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  GitHub <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  LinkedIn <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="url"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  placeholder="https://linkedin.com/in/..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Portofolio <span className="font-normal text-slate-400">(opsional)</span>
                </label>
                <input
                  type="url"
                  value={portfolio}
                  onChange={(e) => setPortfolio(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Kata Sandi <span className="text-red-500">*</span>
                </label>
                <div className="relative mt-1.5">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 8 karakter (A-Z, a-z, 0-9, @#$)"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 pr-10 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Tampilkan kata sandi"
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
                  {[
                    { ok: password.length >= 8, label: "8+ karakter" },
                    { ok: /[A-Z]/.test(password), label: "Huruf besar" },
                    { ok: /[a-z]/.test(password), label: "Huruf kecil" },
                    { ok: /[0-9]/.test(password), label: "Angka" },
                    { ok: /[^A-Za-z0-9]/.test(password), label: "Simbol (@#$)" },
                  ].map((rule) => (
                    <span
                      key={rule.label}
                      className={
                        rule.ok
                          ? "font-medium text-emerald-600 dark:text-emerald-400"
                          : "text-slate-400 dark:text-slate-500"
                      }
                    >
                      {rule.ok ? "✓" : "•"} {rule.label}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Konfirmasi Kata Sandi <span className="text-red-500">*</span>
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ulangi kata sandi"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:bg-white dark:focus:bg-[#0A1324] dark:border-slate-700 dark:bg-[#0A1324] dark:text-white dark:focus:border-[#00D4FF]"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Sudah punya akun?{" "}
              <Link
                href="/login"
                className="font-semibold text-cyan-600 hover:underline dark:text-[#00D4FF]"
              >
                Login di sini
              </Link>
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
            >
              {submitting ? "Memproses..." : "Daftar Sekarang"}
            </button>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500 sm:text-right dark:text-slate-400">
            Dengan mendaftar, Anda setuju untuk berpartisipasi secara positif dalam kegiatan
            komunitas BojonegoroDev.
          </p>
        </form>
      </div>
    </div>
  );
}

export default function DaftarPage() {
  return (
    <Suspense fallback={null}>
      <DaftarForm />
    </Suspense>
  );
}
