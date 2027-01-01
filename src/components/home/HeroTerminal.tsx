"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Terminal } from "lucide-react";
import { COMMUNITY_EVENTS, FOCUS_TRACKS } from "@/data/community";

type CommandKey = "whoami" | "tracks" | "events" | "join";

const COMMANDS: { key: CommandKey; cmd: string; label: string }[] = [
  { key: "whoami", cmd: "whoami", label: "Profil" },
  { key: "tracks", cmd: "tracks --list", label: "Bidang" },
  { key: "events", cmd: "events --next", label: "Agenda" },
  { key: "join", cmd: "join --now", label: "Gabung" },
];

export function HeroTerminal() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeCmd, setActiveCmd] = useState<CommandKey>("whoami");
  const [customInput, setCustomInput] = useState("");
  const [unknownCmd, setUnknownCmd] = useState<string | null>(null);

  const upcomingEvents = COMMUNITY_EVENTS.filter((e) => e.status === "upcoming");

  const runCommand = (key: CommandKey) => {
    setUnknownCmd(null);
    setActiveCmd(key);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = customInput.trim().toLowerCase();
    if (!raw) return;

    if (raw.includes("who") || raw === "help" || raw === "ls" || raw === "profil") {
      runCommand("whoami");
    } else if (raw.includes("track") || raw.includes("bidang")) {
      runCommand("tracks");
    } else if (raw.includes("event") || raw.includes("agenda") || raw.includes("kopdar")) {
      runCommand("events");
    } else if (raw.includes("join") || raw.includes("daftar") || raw.includes("gabung")) {
      runCommand("join");
    } else if (raw === "showcase") {
      router.push("/showcase");
    } else if (raw === "anggota") {
      router.push("/anggota");
    } else if (raw === "jurnal" || raw === "blog") {
      router.push("/jurnal");
    } else {
      setUnknownCmd(raw);
    }
    setCustomInput("");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-[#0B1120]">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-[#0F172A]">
        <div className="flex items-center gap-2">
          <Terminal className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
            bojonegoro.dev — shell
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {COMMANDS.map((c) => {
            const isActive = activeCmd === c.key && !unknownCmd;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => runCommand(c.key)}
                className={`rounded px-2 py-0.5 font-mono text-[11px] transition ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-[#00D4FF] dark:text-slate-950"
                    : "text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Terminal Body */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="min-h-[250px] cursor-text p-5 font-mono text-xs leading-relaxed"
      >
        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-cyan-600 dark:text-[#00D4FF]">$</span>
          <span className="text-slate-800 dark:text-slate-200">
            {unknownCmd || COMMANDS.find((c) => c.key === activeCmd)?.cmd}
          </span>
        </div>

        <div className="mt-4 space-y-3 text-slate-600 dark:text-slate-300">
          {unknownCmd ? (
            <div className="space-y-2">
              <p className="text-amber-600 dark:text-amber-400">
                command not found: {unknownCmd}
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                Coba ketik: <span className="text-slate-800 dark:text-slate-200">whoami</span>,{" "}
                <span className="text-slate-800 dark:text-slate-200">tracks</span>,{" "}
                <span className="text-slate-800 dark:text-slate-200">events</span>, atau{" "}
                <span className="text-slate-800 dark:text-slate-200">join</span>.
              </p>
            </div>
          ) : activeCmd === "whoami" ? (
            <div className="space-y-2.5">
              <p className="text-slate-900 dark:text-white">
                BojonegoroDev — Komunitas Teknologi &amp; Developer Bojonegoro
              </p>
              <div className="grid grid-cols-2 gap-2 border-y border-slate-100 py-3 dark:border-slate-800/80">
                <div>
                  <span className="text-slate-400">lokasi:</span>{" "}
                  <span className="text-slate-800 dark:text-slate-200">Bojonegoro, ID</span>
                </div>
                <div>
                  <span className="text-slate-400">fokus:</span>{" "}
                  <span className="text-slate-800 dark:text-slate-200">Web, UI/UX, Mobile, AI</span>
                </div>
                <div>
                  <span className="text-slate-400">anggota:</span>{" "}
                  <span className="text-cyan-600 dark:text-[#00D4FF]">Batch #1 (Founding)</span>
                </div>
                <div>
                  <span className="text-slate-400">status:</span>{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">open for members</span>
                </div>
              </div>
              <p className="text-slate-500 dark:text-slate-400">
                Klik tab di kanan atas atau ketik perintah di bawah untuk eksplorasi.
              </p>
            </div>
          ) : activeCmd === "tracks" ? (
            <div className="space-y-2">
              {FOCUS_TRACKS.map((track) => (
                <div
                  key={track.id}
                  className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2 last:border-b-0 dark:border-slate-800/80"
                >
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {track.label}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {track.stack.join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : activeCmd === "events" ? (
            <div className="space-y-2.5">
              {upcomingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-lg border border-slate-200/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0F172A]/70"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-cyan-600 dark:text-[#00D4FF]">
                      [{ev.type}]
                    </span>
                    <span className="text-[11px] text-slate-400">{ev.date}</span>
                  </div>
                  <p className="mt-1 font-sans text-xs font-semibold text-slate-900 dark:text-white">
                    {ev.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {ev.location} • {ev.time}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-slate-700 dark:text-slate-200">
                Terbuka untuk pelajar, mahasiswa, freelancer, hingga engineer profesional.
              </p>
              <Link
                href="/daftar"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 font-sans text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-[#00D4FF] dark:text-slate-950 dark:hover:brightness-110"
              >
                <span>Buka Form Pendaftaran</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Input Prompt */}
      <form
        onSubmit={handleSubmit}
        onClick={() => inputRef.current?.focus()}
        className="flex cursor-text items-center gap-2 border-t border-slate-200 bg-slate-50/70 px-4 py-2.5 font-mono text-xs focus-within:border-cyan-500/50 focus-within:bg-white dark:border-slate-800 dark:bg-[#0F172A]/60 dark:focus-within:bg-[#0F172A]"
      >
        <span className="text-cyan-600 dark:text-[#00D4FF]">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="ketik perintah (whoami, tracks, events, join, showcase)..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-slate-800 placeholder:text-slate-400 focus:outline-none dark:text-slate-200 dark:placeholder:text-slate-500"
        />
      </form>
    </div>
  );
}
