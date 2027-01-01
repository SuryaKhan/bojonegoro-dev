"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ArrowUpRight, CheckCircle2, ChevronDown, Handshake } from "lucide-react";
import { db, isFirebaseConfigured } from "@/lib/firebase";

const FAQ_ITEMS = [
  {
    q: "Apakah bergabung di BojonegoroDev gratis?",
    a: "Ya, pendaftaran anggota dan sebagian besar sesi kopdar/sharing session gratis dan terbuka untuk umum.",
  },
  {
    q: "Apakah harus sudah jago ngoding untuk ikut?",
    a: "Tidak. Pelajar SMK, mahasiswa, pemula yang baru mulai belajar, hingga praktisi berpengalaman semuanya diterima di sini.",
  },
  {
    q: "Kapan dan di mana kopdar biasanya diadakan?",
    a: "Kopdar diadakan secara berkala di area Bojonegoro Kota (kafe/coworking space) dan diselingi sesi online agar anggota dari luar kota tetap bisa ikut.",
  },
  {
    q: "Apa aturan dasar (Code of Conduct) di komunitas?",
    a: "Saling menghargai tanpa memandang level skill, tidak melakukan spam/promosi berlebihan, menjaga diskusi tetap konstruktif, dan terbuka membantu sesama.",
  },
];

export function FaqAndCollabSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const [orgName, setOrgName] = useState("");
  const [contact, setContact] = useState("");
  const [collabType, setCollabType] = useState("Workshop / Pemateri");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCollabSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!orgName.trim() || !contact.trim()) return;

    setSubmitting(true);
    try {
      if (isFirebaseConfigured && db) {
        await addDoc(collection(db, "collaboration_requests"), {
          organization: orgName.trim(),
          contact: contact.trim(),
          type: collabType,
          message: message.trim(),
          createdAt: serverTimestamp(),
        });
      }
      setSubmitted(true);
      setOrgName("");
      setContact("");
      setMessage("");
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 dark:border-slate-800/80 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: FAQ & Code of Conduct */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              05 / FAQ &amp; Pedoman
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Pertanyaan Umum
            </h2>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left transition hover:text-cyan-600 dark:hover:text-[#00D4FF]"
                    >
                      <span className="text-sm font-semibold text-slate-900 sm:text-base dark:text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                          isOpen ? "rotate-180 text-cyan-600 dark:text-[#00D4FF]" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Collaboration Box for Kampus / UMKM / Partner */}
          <div
            id="kolaborasi"
            className="scroll-mt-24 rounded-xl border border-slate-200 bg-[#FAFAFA] p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-[#0B1120]"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-cyan-600 uppercase dark:text-[#00D4FF]">
              <Handshake className="h-4 w-4" />
              <span>Kolaborasi Kampus &amp; UMKM</span>
            </div>
            <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Ajak BojonegoroDev Berkolaborasi
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Terbuka untuk kerja sama workshop sekolah/kampus, digitalisasi UMKM lokal, maupun
              media partner acara teknologi.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-500" />
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                  Pesan kolaborasi terkirim!
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Tim Core BojonegoroDev akan segera menghubungi kontak yang dicantumkan.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 font-mono text-xs font-semibold text-cyan-600 hover:underline dark:text-[#00D4FF]"
                >
                  Kirim pengajuan lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleCollabSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Nama Instansi / Kampus / UMKM *
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Contoh: HMTI Bojonegoro / Kedai Kopi X"
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Kontak (WA / Email) *
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0812... / email"
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Bentuk Kolaborasi
                    </label>
                    <select
                      value={collabType}
                      onChange={(e) => setCollabType(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                    >
                      <option value="Workshop / Pemateri">Workshop / Pemateri</option>
                      <option value="Proyek Digital UMKM">Proyek Digital UMKM</option>
                      <option value="Media Partner">Media Partner</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Detail Singkat
                  </label>
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan kebutuhan atau rencana acaranya..."
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  <span>{submitting ? "Mengirim..." : "Ajukan Kolaborasi"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
