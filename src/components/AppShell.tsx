"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { ProfileProvider, useProfile } from "@/lib/profile-context";
import { ProfileForm } from "@/components/ProfileForm";
import { DISCLAIMER } from "@/lib/content";

export const NAV = [
  { href: "/", label: "Ana səhifə", emoji: "🏠" },
  { href: "/danis", label: "Danış", emoji: "💬" },
  { href: "/ogren", label: "Öyrən", emoji: "🃏" },
  { href: "/oyunlar", label: "Oyunlar", emoji: "🎮" },
  { href: "/cedvel", label: "Cədvəl", emoji: "📅" },
  { href: "/hisler", label: "Hisslər", emoji: "😊" },
  { href: "/sakit", label: "Sakit künc", emoji: "🌿" },
  { href: "/hekayeler", label: "Hekayələr", emoji: "📖" },
  { href: "/mukafat", label: "Ulduzlar", emoji: "⭐" },
  { href: "/valideyn", label: "Valideyn", emoji: "🔒" },
  { href: "/haqqinda", label: "Haqqında", emoji: "ℹ️" },
];

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={`${
          big ? "h-16 w-16 text-3xl" : "h-10 w-10 text-xl"
        } flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-sky-400 to-emerald-400 font-black text-white shadow`}
      >
        A+
      </span>
      <span className={`${big ? "text-4xl" : "text-2xl"} font-black tracking-tight text-indigo-700`}>
        Autism<span className="text-rose-500">+</span>
      </span>
    </span>
  );
}

function Welcome() {
  const { createProfile } = useProfile();
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-6 text-center">
        <Logo size="lg" />
        <h1 className="mt-4 text-3xl font-extrabold">Xoş gəlmisiniz! 👋</h1>
        <p className="mt-2 text-lg text-slate-600">
          Autism+ xüsusi qayğıya ehtiyacı olan uşaqlar üçün ünsiyyət, öyrənmə və gündəlik rutin tətbiqidir.
          Başlamaq üçün uşağın profilini yaradın.
        </p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        <ProfileForm
          submitLabel="Başlayaq! 🚀"
          onSubmit={async (d) => {
            await createProfile(d);
          }}
        />
      </div>
      <p className="mt-6 text-center text-sm text-slate-500">{DISCLAIMER}</p>
    </main>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const { profile, profiles, loading, setActive } = useProfile();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="anim-float text-center">
          <Logo size="lg" />
          <p className="mt-4 text-slate-500">Yüklənir…</p>
        </div>
      </div>
    );
  }
  if (!profile) return <Welcome />;

  const isHome = pathname === "/";

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-3 sm:px-6">
      <header className="sticky top-0 z-30 -mx-3 bg-white/85 px-3 py-2 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" aria-label="Ana səhifə">
            <Logo />
          </Link>
          <div className="relative">
            <button
              onClick={() => setOpen((o) => !o)}
              className="flex items-center gap-2 rounded-full bg-indigo-50 py-1 pl-1 pr-4 font-bold text-indigo-900 ring-1 ring-indigo-200"
              aria-expanded={open}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl">
                {profile.avatar}
              </span>
              {profile.name}
              <span className="text-xs">▾</span>
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActive(p.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left font-semibold hover:bg-slate-50 ${
                      p.id === profile.id ? "bg-indigo-50" : ""
                    }`}
                  >
                    <span className="text-2xl">{p.avatar}</span>
                    {p.name}
                  </button>
                ))}
                <Link
                  href="/valideyn"
                  onClick={() => setOpen(false)}
                  className="mt-1 block rounded-xl px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  ➕ Yeni profil (Valideyn paneli)
                </Link>
              </div>
            )}
          </div>
        </div>
        {!isHome && (
          <nav className="scrollbar-none -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Əsas menyu">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex shrink-0 items-center gap-1 rounded-full px-3 py-2 text-sm font-bold ${
                    active ? "bg-indigo-600 text-white shadow" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span>{n.emoji}</span>
                  {n.label}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
      <main className="flex-1 py-4">{children}</main>
      <footer className="py-6 text-center text-xs text-slate-500">
        Autism+ • Xüsusi qayğıya ehtiyacı olan uşaqlar üçün 💙
      </footer>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ProfileProvider>
      <Shell>{children}</Shell>
    </ProfileProvider>
  );
}
