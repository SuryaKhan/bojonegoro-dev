"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Mic,
  Plus,
  Users,
  X,
} from "lucide-react";
import { COMMUNITY_EVENTS, type CommunityEvent } from "@/data/community";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { useAuth } from "@/components/AuthProvider";

type EventFilter = "all" | "upcoming" | "past";

export function AgendaSection() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<EventFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    COMMUNITY_EVENTS[0]?.id ?? null
  );

  // Per-event RSVP state
  const [rsvpTarget, setRsvpTarget] = useState<CommunityEvent | null>(null);
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpEmail, setRsvpEmail] = useState("");
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpIds, setRsvpIds] = useState<Record<string, boolean>>({});
  const [rsvpCounts, setRsvpCounts] = useState<Record<string, number>>({
    "kopdar-01": 0,
    "workshop-nextjs": 0,
  });

  const handleRsvpSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!rsvpTarget) return;

    const finalName = rsvpName.trim() || user?.displayName || "Anggota";
    const finalEmail = rsvpEmail.trim() || user?.email || "";
    if (!finalName) return;

    setRsvpSubmitting(true);
    try {
      if (isFirebaseConfigured && db) {
        await addDoc(collection(db, "event_rsvps"), {
          eventId: rsvpTarget.id,
          eventTitle: rsvpTarget.title,
          name: finalName,
          email: finalEmail,
          uid: user?.uid || null,
          createdAt: serverTimestamp(),
        });
      }
      setRsvpIds((prev) => ({ ...prev, [rsvpTarget.id]: true }));
      setRsvpCounts((prev) => ({
        ...prev,
        [rsvpTarget.id]: (prev[rsvpTarget.id] ?? 0) + 1,
      }));
      setRsvpTarget(null);
      setRsvpName("");
      setRsvpEmail("");
    } catch {
      setRsvpIds((prev) => ({ ...prev, [rsvpTarget.id]: true }));
      setRsvpTarget(null);
    } finally {
      setRsvpSubmitting(false);
    }
  };
  const [showProposalModal, setShowProposalModal] = useState(false);
  const [speakerName, setSpeakerName] = useState("");
  const [topicTitle, setTopicTitle] = useState("");
  const [topicFormat, setTopicFormat] = useState<"Sharing Session" | "Workshop" | "Meetup">(
    "Sharing Session"
  );
  const [topicNotes, setTopicNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleProposalSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!speakerName.trim() || !topicTitle.trim()) return;

    setSubmitting(true);
    try {
      if (isFirebaseConfigured && db) {
        await addDoc(collection(db, "topic_proposals"), {
          name: speakerName.trim(),
          topic: topicTitle.trim(),
          format: topicFormat,
          notes: topicNotes.trim(),
          createdAt: serverTimestamp(),
        });
      }
      setSubmitted(true);
      setSpeakerName("");
      setTopicTitle("");
      setTopicNotes("");
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredEvents = COMMUNITY_EVENTS.filter((ev) =>
    filter === "all" ? true : ev.status === filter
  );

  return (
    <section
      id="event"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-20 dark:border-slate-800/80 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-slate-400 uppercase">
              03 / Agenda &amp; Kopdar
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Event Komunitas
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-[#0B1120]">
              {(
                [
                  { id: "all", label: "Semua" },
                  { id: "upcoming", label: "Mendatang" },
                  { id: "past", label: "Arsip" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-md px-3 py-1 font-mono text-xs transition ${
                      active
                        ? "bg-slate-900 text-white dark:bg-[#00D4FF] dark:text-slate-950"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setShowProposalModal(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-200 dark:hover:border-[#00D4FF]/50 dark:hover:text-[#00D4FF]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Ajukan Topik / Pemateri</span>
            </button>
          </div>
        </div>

        {/* Hairline List */}
        <div className="divide-y divide-slate-200 border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {filteredEvents.map((ev) => {
            const isOpen = expandedId === ev.id;
            return (
              <div key={ev.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : ev.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col gap-3 py-5 text-left transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:px-2 dark:hover:bg-white/[0.02]"
                >
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
                    <span
                      className={`inline-flex w-fit items-center gap-1.5 font-mono text-xs ${
                        ev.status === "upcoming"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-slate-400"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          ev.status === "upcoming"
                            ? "bg-emerald-500"
                            : "bg-slate-400"
                        }`}
                      />
                      {ev.status === "upcoming" ? "MENDATANG" : "SELESAI"}
                    </span>

                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {ev.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {ev.type} · {ev.date}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-cyan-600 dark:text-[#00D4FF]" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-5 sm:px-6 dark:border-slate-800/70 dark:bg-[#0B1120]">
                    <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {ev.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                          {ev.time}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                          {ev.location}
                        </span>
                        {ev.speaker && (
                          <span className="inline-flex items-center gap-1.5">
                            <Mic className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                            {ev.speaker}
                          </span>
                        )}
                      </div>

                      {ev.status === "upcoming" ? (
                        rsvpIds[ev.id] ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            <Check className="h-3.5 w-3.5" />
                            Terdaftar ({rsvpCounts[ev.id] ?? 1} hadir)
                          </span>
                        ) : (
                          <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                              <Users className="h-3.5 w-3.5" />
                              {rsvpCounts[ev.id] ?? 0} terdaftar
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setRsvpName(user?.displayName || "");
                                setRsvpEmail(user?.email || "");
                                setRsvpTarget(ev);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950"
                            >
                              <span>Ikut Event (RSVP)</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )
                      ) : (
                        <Link
                          href="/daftar"
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-cyan-600 transition hover:underline dark:text-[#00D4FF]"
                        >
                          <span>Gabung Komunitas</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* RSVP Modal */}
      {rsvpTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setRsvpTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="font-mono text-[11px] text-cyan-600 uppercase dark:text-[#00D4FF]">
                  Konfirmasi Kehadiran
                </p>
                <h3
                  id="rsvp-modal-title"
                  className="mt-0.5 text-base font-bold text-slate-900 dark:text-white"
                >
                  {rsvpTarget.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRsvpTarget(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRsvpSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                  Nama Lengkap / Panggilan *
                </label>
                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Nama kamu"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                  Email (untuk info jadwal &amp; lokasi) *
                </label>
                <input
                  type="email"
                  required
                  value={rsvpEmail}
                  onChange={(e) => setRsvpEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRsvpTarget(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  {rsvpSubmitting ? "Mendaftar..." : "Konfirmasi Hadir"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Call for Speakers / Topic Proposal Modal */}
      {showProposalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setShowProposalModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proposal-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0B1120]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <p className="font-mono text-[11px] text-cyan-600 uppercase dark:text-[#00D4FF]">
                  Call for Speakers
                </p>
                <h3
                  id="proposal-modal-title"
                  className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white"
                >
                  Ajukan Topik atau Jadi Pemateri
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowProposalModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
                <p className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                  Usulan topik diterima!
                </p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Terima kasih sudah berkontribusi. Tim Event BojonegoroDev akan meninjau topik
                  yang kamu ajukan.
                </p>
                <button
                  type="button"
                  onClick={() => setShowProposalModal(false)}
                  className="mt-6 rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white dark:bg-[#00D4FF] dark:text-slate-950"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleProposalSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Nama / Panggilan *
                  </label>
                  <input
                    type="text"
                    required
                    value={speakerName}
                    onChange={(e) => setSpeakerName(e.target.value)}
                    placeholder="Nama lengkap atau panggilan"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Judul / Topik yang Diusulkan *
                  </label>
                  <input
                    type="text"
                    required
                    value={topicTitle}
                    onChange={(e) => setTopicTitle(e.target.value)}
                    placeholder="Contoh: Deploy Next.js Gratis untuk Proyek UMKM"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Format Sesi
                  </label>
                  <select
                    value={topicFormat}
                    onChange={(e) =>
                      setTopicFormat(
                        e.target.value as "Sharing Session" | "Workshop" | "Meetup"
                      )
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  >
                    <option value="Sharing Session">Sharing Session (Online / Santai)</option>
                    <option value="Workshop">Workshop Hands-on</option>
                    <option value="Meetup">Diskusi Kopdar</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                    Ringkasan Singkat (Opsional)
                  </label>
                  <textarea
                    rows={3}
                    value={topicNotes}
                    onChange={(e) => setTopicNotes(e.target.value)}
                    placeholder="Apa yang akan dibahas atau apakah kamu bersedia jadi pemateri?"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#070B14] dark:text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowProposalModal(false)}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 dark:bg-[#00D4FF] dark:text-slate-950"
                  >
                    {submitting ? "Mengirim..." : "Kirim Usulan"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
