"use client";

import { useState } from "react";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";

function Toggle({ on, onChange, label, desc }: { on: boolean; onChange: (v: boolean) => void; label: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4 text-left ring-1 ring-slate-200"
      role="switch"
      aria-checked={on}
    >
      <span>
        <span className="block font-extrabold">{label}</span>
        <span className="text-sm text-slate-600">{desc}</span>
      </span>
      <span className={`relative h-8 w-14 shrink-0 rounded-full ${on ? "bg-indigo-600" : "bg-slate-300"}`}>
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? "left-7" : "left-1"}`} />
      </span>
    </button>
  );
}

export function AppSettings() {
  const { profile, patchProfile } = useProfile();
  const [curPin, setCurPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");
  if (!profile) return null;
  const s = profile.settings;

  const update = (patch: Record<string, unknown>) => patchProfile(profile.id, { settings: patch });

  async function changePin(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    try {
      await patchProfile(profile.id, { pin: newPin, currentPin: curPin });
      setPinMsg("PIN dəyişdirildi ✅");
      setCurPin("");
      setNewPin("");
    } catch (err) {
      setPinMsg(err instanceof Error ? err.message : "Xəta");
    }
  }

  return (
    <div className="space-y-4">
      <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-extrabold">🔊 Səs</h2>
        <label className="block">
          <span className="mb-1 block font-bold">Danışıq sürəti: {s.voiceRate.toFixed(2)}</span>
          <input
            type="range"
            min={0.5}
            max={1.2}
            step={0.05}
            value={s.voiceRate}
            onChange={(e) => update({ voiceRate: Number(e.target.value) })}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>Yavaş</span>
            <span>Sürətli</span>
          </div>
        </label>
        <button
          onClick={() => say("Salam! Mən sənə kömək etmək üçün buradayam.", { rate: s.voiceRate })}
          className="rounded-2xl bg-indigo-50 px-4 py-2 font-bold text-indigo-800 ring-1 ring-indigo-200"
        >
          🔊 Səsi yoxla
        </button>
        <p className="text-sm text-slate-500">
          Səsləndirmə cihazınızın/brauzerin səsləndirmə mühərrikindən istifadə edir. Azərbaycan dili səsi yoxdursa,
          ona yaxın türk dili səsi seçilir. Ən yaxşı nəticə üçün “Mənim kartlarım” bölməsində öz səsinizi yazın.
        </p>
      </section>

      <section className="space-y-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-extrabold">🌿 Sensor rahatlığı</h2>
        <Toggle
          on={s.calmMode}
          onChange={(v) => update({ calmMode: v })}
          label="Sakit rejim"
          desc="Yumşaq rənglər, animasiyaların söndürülməsi – həssas uşaqlar üçün."
        />
        <Toggle
          on={s.soundEffects}
          onChange={(v) => update({ soundEffects: v })}
          label="Səs effektləri"
          desc="Düzgün cavab zamanı qısa melodiyalar."
        />
        <Toggle
          on={s.tileSize === "large"}
          onChange={(v) => update({ tileSize: v ? "large" : "normal" })}
          label="Böyük kartlar"
          desc="Motor çətinliyi olan uşaqlar üçün daha az, amma daha böyük kartlar."
        />
      </section>

      <form onSubmit={changePin} className="space-y-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-extrabold">🔑 PIN dəyiş</h2>
        <div className="flex flex-wrap gap-3">
          <input
            type="password"
            inputMode="numeric"
            value={curPin}
            onChange={(e) => setCurPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="Cari PIN"
            className="w-36 rounded-2xl border-2 border-slate-200 px-4 py-3 text-center"
          />
          <input
            type="password"
            inputMode="numeric"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
            placeholder="Yeni PIN"
            className="w-36 rounded-2xl border-2 border-slate-200 px-4 py-3 text-center"
          />
          <button
            disabled={curPin.length !== 4 || newPin.length !== 4}
            className="rounded-2xl bg-indigo-600 px-5 py-3 font-extrabold text-white disabled:opacity-40"
          >
            Dəyiş
          </button>
        </div>
        {pinMsg && <p className="font-bold text-slate-700">{pinMsg}</p>}
      </form>
    </div>
  );
}
