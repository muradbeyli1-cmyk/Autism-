"use client";

import { useState } from "react";
import { useProfile } from "@/lib/profile-context";

const REWARDS = [
  { e: "📺", t: "Sevimli mult izləmək" },
  { e: "🍦", t: "Dondurma yemək" },
  { e: "🛝", t: "Parkda oynamaq" },
  { e: "🎵", t: "Sevdiyi mahnını dinləmək" },
  { e: "🧸", t: "Oyuncaqla 10 dəqiqə oyun" },
  { e: "🫧", t: "Sabun köpüyü ilə oyun" },
];

export function RewardSettings() {
  const { profile, patchProfile } = useProfile();
  const [text, setText] = useState(profile?.rewardText ?? "");
  const [emoji, setEmoji] = useState(profile?.rewardEmoji ?? "📺");
  const [goal, setGoal] = useState(profile?.tokenGoal ?? 5);
  const [msg, setMsg] = useState("");

  if (!profile) return null;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    await patchProfile(profile.id, { rewardText: text, rewardEmoji: emoji, tokenGoal: goal });
    setMsg("Yadda saxlanıldı ✅");
    setTimeout(() => setMsg(""), 2500);
  }

  return (
    <form onSubmit={save} className="space-y-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-xl font-extrabold">⭐ Mükafat sistemi (token lövhəsi)</h2>
      <p className="text-slate-600">
        Uşaq istənilən davranışa görə ulduz qazanır və lövhə dolduqda sevdiyi mükafatı alır. Mükafatı uşağın həqiqətən
        sevdiyi şeydən seçin.
      </p>

      <div>
        <span className="mb-2 block font-bold">Tez seçim</span>
        <div className="flex flex-wrap gap-2">
          {REWARDS.map((r) => (
            <button
              type="button"
              key={r.t}
              onClick={() => {
                setText(r.t);
                setEmoji(r.e);
              }}
              className={`rounded-2xl px-3 py-2 font-bold ring-1 ${
                text === r.t ? "bg-indigo-100 ring-indigo-400" : "bg-slate-50 ring-slate-200"
              }`}
            >
              {r.e} {r.t}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-1 block font-bold">Mükafat</span>
        <div className="flex gap-2">
          <input
            value={emoji}
            onChange={(e) => setEmoji(e.target.value.slice(0, 4))}
            className="w-20 rounded-2xl border-2 border-slate-200 px-3 py-3 text-center text-3xl"
            aria-label="Emoji"
          />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={80}
            className="flex-1 rounded-2xl border-2 border-slate-200 px-4 py-3 text-lg"
          />
        </div>
      </label>

      <label className="block">
        <span className="mb-1 block font-bold">Ulduz sayı: {goal}</span>
        <input
          type="range"
          min={1}
          max={15}
          value={goal}
          onChange={(e) => setGoal(Number(e.target.value))}
          className="w-full accent-amber-500"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3">
        <button className="rounded-2xl bg-indigo-600 px-6 py-3 text-lg font-extrabold text-white shadow">💾 Yadda saxla</button>
        <button
          type="button"
          onClick={() => patchProfile(profile.id, { tokens: 0 })}
          className="rounded-2xl bg-white px-4 py-3 font-bold ring-1 ring-slate-300"
        >
          ↩️ Ulduzları sıfırla ({profile.tokens}/{profile.tokenGoal})
        </button>
        {msg && <span className="font-bold text-green-600">{msg}</span>}
      </div>
    </form>
  );
}
