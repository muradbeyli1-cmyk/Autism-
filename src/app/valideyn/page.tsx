"use client";

import { useEffect, useState } from "react";
import { useProfile } from "@/lib/profile-context";
import { api } from "@/lib/api";
import { Report } from "@/components/parent/Report";
import { CardsManager } from "@/components/parent/CardsManager";
import { ScheduleManager } from "@/components/parent/ScheduleManager";
import { RewardSettings } from "@/components/parent/RewardSettings";
import { ProfileSettings } from "@/components/parent/ProfileSettings";
import { AppSettings } from "@/components/parent/AppSettings";

const TABS = [
  { id: "report", label: "Hesabat", emoji: "📊" },
  { id: "cards", label: "Kartlarım", emoji: "🎙️" },
  { id: "schedule", label: "Cədvəl", emoji: "📅" },
  { id: "reward", label: "Mükafat", emoji: "⭐" },
  { id: "settings", label: "Ayarlar", emoji: "⚙️" },
  { id: "profile", label: "Profillər", emoji: "👨‍👩‍👧" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function ParentPage() {
  const { profile } = useProfile();
  const [unlocked, setUnlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<TabId>("report");

  const pid = profile?.id;
  useEffect(() => {
    if (!pid) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUnlocked(sessionStorage.getItem(`autismplus:unlocked:${pid}`) === "1");
    setChecked(true);
  }, [pid]);

  if (!profile || !checked) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    try {
      await api(`/api/profiles/${profile.id}/pin`, { method: "POST", body: JSON.stringify({ pin }) });
      sessionStorage.setItem(`autismplus:unlocked:${profile.id}`, "1");
      setUnlocked(true);
      setError("");
    } catch {
      setError("PIN səhvdir. Yenidən cəhd edin.");
      setPin("");
    }
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-sm rounded-3xl bg-white p-6 text-center shadow-lg ring-1 ring-slate-200">
        <div className="text-6xl">🔒</div>
        <h1 className="mt-2 text-2xl font-black">Valideyn paneli</h1>
        <p className="mt-1 text-slate-600">Davam etmək üçün 4 rəqəmli PIN-i daxil edin.</p>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <input
            type="password"
            inputMode="numeric"
            autoFocus
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            className="w-full rounded-2xl border-2 border-slate-200 px-4 py-4 text-center text-3xl tracking-[0.5em]"
            aria-label="PIN"
          />
          {error && <p className="font-semibold text-red-600">{error}</p>}
          <button
            disabled={pin.length !== 4}
            className="w-full rounded-2xl bg-indigo-600 py-3 text-xl font-black text-white disabled:opacity-40"
          >
            Daxil ol
          </button>
        </form>
        <p className="mt-3 text-xs text-slate-500">Standart PIN: 1234 (Ayarlar bölməsində dəyişə bilərsiniz)</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-black">
          🔒 Valideyn / Müəllim paneli{" "}
          <span className="text-lg font-bold text-slate-500">
            — {profile.avatar} {profile.name}
          </span>
        </h1>
        <button
          onClick={() => {
            sessionStorage.removeItem(`autismplus:unlocked:${profile.id}`);
            setUnlocked(false);
            setPin("");
          }}
          className="rounded-full bg-white px-4 py-2 text-sm font-bold ring-1 ring-slate-300"
        >
          🔓 Kilidlə
        </button>
      </div>

      <nav className="scrollbar-none flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex shrink-0 items-center gap-1 rounded-2xl px-4 py-2 font-extrabold ${
              tab === t.id ? "bg-indigo-600 text-white shadow" : "bg-white ring-1 ring-slate-200"
            }`}
          >
            <span>{t.emoji}</span>
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "report" && <Report />}
      {tab === "cards" && <CardsManager />}
      {tab === "schedule" && <ScheduleManager />}
      {tab === "reward" && <RewardSettings />}
      {tab === "settings" && <AppSettings />}
      {tab === "profile" && <ProfileSettings />}
    </div>
  );
}
