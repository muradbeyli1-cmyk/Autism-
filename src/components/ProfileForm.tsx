"use client";

import { useState } from "react";
import { AVATARS } from "@/lib/content";

type Data = { name: string; age: number; avatar: string; level: number; pin: string };

type Props = {
  onSubmit: (d: Data) => Promise<void> | void;
  submitLabel: string;
  initial?: Partial<Data>;
  hidePin?: boolean;
};

export function ProfileForm({ onSubmit, submitLabel, initial, hidePin }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [age, setAge] = useState(initial?.age ?? 5);
  const [avatar, setAvatar] = useState(initial?.avatar ?? AVATARS[0]);
  const [level, setLevel] = useState(initial?.level ?? 1);
  const [pin, setPin] = useState("1234");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Zəhmət olmasa uşağın adını yazın");
      return;
    }
    if (!hidePin && !/^\d{4}$/.test(pin)) {
      setError("PIN 4 rəqəmdən ibarət olmalıdır");
      return;
    }
    setBusy(true);
    try {
      await onSubmit({ name: name.trim(), age, avatar, level, pin });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xəta");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className="block">
        <span className="mb-1 block font-bold">Uşağın adı</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Məsələn: Əli"
          maxLength={40}
          className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-lg"
        />
      </label>

      <div>
        <span className="mb-2 block font-bold">Sevimli personaj</span>
        <div className="flex flex-wrap gap-2">
          {AVATARS.map((a) => (
            <button
              type="button"
              key={a}
              onClick={() => setAvatar(a)}
              className={`h-14 w-14 rounded-2xl text-3xl ${
                avatar === a ? "bg-indigo-100 ring-4 ring-indigo-400" : "bg-white ring-1 ring-slate-200"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-1 block font-bold">Yaş: {age}</span>
        <input
          type="range"
          min={1}
          max={18}
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          className="w-full accent-indigo-600"
        />
      </label>

      <div>
        <span className="mb-2 block font-bold">Başlanğıc səviyyə</span>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            { v: 1, t: "1 – Başlanğıc", d: "Az söz, sadə seçimlər (2 variant)" },
            { v: 2, t: "2 – Orta", d: "Bir neçə söz, 3 variant" },
            { v: 3, t: "3 – İnkişaf", d: "Çox söz, 4 variant, cümlələr" },
          ].map((o) => (
            <button
              type="button"
              key={o.v}
              onClick={() => setLevel(o.v)}
              className={`rounded-2xl p-3 text-left ${
                level === o.v ? "bg-indigo-100 ring-4 ring-indigo-400" : "bg-white ring-1 ring-slate-200"
              }`}
            >
              <div className="font-bold">{o.t}</div>
              <div className="text-sm text-slate-600">{o.d}</div>
            </button>
          ))}
        </div>
      </div>

      {!hidePin && (
        <label className="block">
          <span className="mb-1 block font-bold">Valideyn PIN-i (4 rəqəm)</span>
          <input
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            inputMode="numeric"
            className="w-40 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-center text-xl tracking-widest"
          />
          <span className="mt-1 block text-sm text-slate-600">
            Valideyn panelini uşaqdan qorumaq üçün. Standart: 1234
          </span>
        </label>
      )}

      {error && <p className="font-semibold text-red-600">{error}</p>}

      <button
        disabled={busy}
        className="w-full rounded-2xl bg-indigo-600 px-6 py-4 text-xl font-extrabold text-white shadow-lg hover:bg-indigo-700 disabled:opacity-60"
      >
        {busy ? "..." : submitLabel}
      </button>
    </form>
  );
}
