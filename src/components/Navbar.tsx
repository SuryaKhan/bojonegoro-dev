"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Menu, Moon, Sun, User as UserIcon, X } from "lucide-react";
import { Logo } from "./Logo";
import { useTheme } from "./ThemeProvider";
import { useAuth } from "./AuthProvider";

const NAV_LINKS = [
  { href: "/#tentang", label: "Tentang" },
  { href: "/#event", label: "Event" },
  { href: "/showcase", label: "Showcase" },
  { href: "/anggota", label: "Anggota" },
  { href: "/jurnal", label: "Jurnal" },
];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const currentSection = pathname === "/" ? activeSection : "";

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = ["tentang", "struktur", "jenjang", "event", "blog"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0A1324]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo size="md" />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => {
            const isHash = item.href.startsWith("/#");
            const sectionId = isHash ? item.href.replace("/#", "") : "";
            const isActive = isHash
              ? pathname === "/" && currentSection === sectionId
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-[#00D4FF]"
                    : "text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:bg-[#111C33] dark:text-slate-200 dark:hover:border-[#00D4FF]/50 dark:hover:text-[#00D4FF]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-700 dark:bg-[#111C33] dark:text-slate-200"
                >
                  <UserIcon className="h-3.5 w-3.5 text-cyan-600 dark:text-[#00D4FF]" />
                  <span>{user.displayName || user.email?.split("@")[0] || "Profil"}</span>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Keluar</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`rounded-lg border px-4 py-1.5 text-sm font-medium transition ${
                    pathname === "/login"
                      ? "border-cyan-600 text-cyan-600 dark:border-[#00D4FF] dark:text-[#00D4FF]"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-[#111C33] dark:text-slate-200 dark:hover:border-slate-600"
                  }`}
                >
                  Login
                </Link>
                <Link
                  href="/daftar"
                  className="rounded-lg bg-gradient-to-r from-cyan-500 to-sky-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm shadow-cyan-500/20 transition hover:brightness-110"
                >
                  Daftar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-[#0A1324]">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-2 border-t border-slate-200 pt-3 sm:hidden dark:border-slate-800">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg border border-slate-200 py-2 text-center text-sm font-medium dark:border-slate-700"
                  >
                    Profil
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="flex-1 rounded-lg bg-slate-100 py-2 text-center text-sm font-medium dark:bg-slate-800"
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg border border-slate-200 py-2 text-center text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Login
                  </Link>
                  <Link
                    href="/daftar"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-600 py-2 text-center text-sm font-semibold text-white"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
