"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { AlertCircle, CheckCircle2, Eye, EyeOff, LogIn } from "lucide-react";
import { auth, isFirebaseConfigured } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleResetPassword = async () => {
    setError(null);
    setResetMessage(null);

    if (!isFirebaseConfigured || !auth) {
      setError(
        "Firebase belum dikonfigurasi. Salin .env.example menjadi .env.local lalu isi kredensial Firebase Anda."
      );
      return;
    }

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Masukkan alamat email Anda terlebih dahulu untuk reset kata sandi.");
      return;
    }

    setResetting(true);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setResetMessage(
        `Link reset kata sandi telah dikirim ke ${trimmedEmail}. Periksa kotak masuk atau folder spam.`
      );
    } catch {
      setError("Gagal mengirim email reset kata sandi. Pastikan alamat email valid.");
    } finally {
      setResetting(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetMessage(null);

    if (!isFirebaseConfigured || !auth) {
      setError(
        "Firebase belum dikonfigurasi. Salin .env.example menjadi .env.local lalu isi kredensial Firebase Anda."
      );
      return;
    }

    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.push("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("invalid-credential") || msg.includes("wrong-password")) {
        setError("Email atau kata sandi salah.");
      } else {
        setError("Gagal masuk. Periksa kembali email dan kata sandi Anda.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12 dark:bg-[#0A1324]">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#111C33]">
        <div className="flex items-center gap-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 dark:bg-cyan-500/10 dark:text-[#00D4FF]">
            <LogIn className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Masuk ke BojonegoroDev
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Akses profil anggota dan aktivitas komunitas
            </p>
          </div>
        </div>

        {!isFirebaseConfigured && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-amber-300/60 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Firebase belum dikonfigurasi di .env.local.</span>
          </div>
        )}

        {error && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {resetMessage && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{resetMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
              Alamat Email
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
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Kata Sandi
              </label>
              <button
                type="button"
                onClick={handleResetPassword}
                disabled={resetting}
                className="text-xs font-medium text-cyan-600 hover:underline disabled:opacity-60 dark:text-[#00D4FF]"
              >
                {resetting ? "Mengirim..." : "Lupa kata sandi?"}
              </button>
            </div>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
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
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-sky-600 py-2.5 text-sm font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110 disabled:opacity-60"
          >
            {submitting ? "Memproses..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          Belum menjadi anggota?{" "}
          <Link
            href="/daftar"
            className="font-semibold text-cyan-600 hover:underline dark:text-[#00D4FF]"
          >
            Daftar sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}
