"use client";

import { useCallback, useEffect, useState } from "react";
import { Recorder } from "@/components/Recorder";
import { useProfile } from "@/lib/profile-context";
import { api, type ScheduleItem } from "@/lib/api";
import { EMOJI_PICKER, SCHEDULE_TEMPLATES } from "@/lib/content";

export function ScheduleManager() {
  const { profile } = useProfile();
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [title, setTitle] = useState("");
  const [emoji, setEmoji] = useState("⭐");
  const [time, setTime] = useState("");
  const [audio, setAudio] = useState<string | null>(null);
  const [error, setError] = useState("");
  const pid = profile?.id;

  const load = useCallback(async () => {
    if (!pid) return;
    setItems(await api<ScheduleItem[]>(`/api/schedule?profileId=${pid}`));
  }, [pid]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  if (!profile || !pid) return null;

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Fəaliyyətin adını yazın");
      return;
    }
    setError("");
    await api("/api/schedule", {
      method: "POST",
      body: JSON.stringify({ profileId: pid, title, emoji, time, audioData: audio }),
    });
    setTitle("");
    setTime("");
    setAudio(null);
    setEmoji("⭐");
    await load();
  }

  async function template(id: string) {
    const t = SCHEDULE_TEMPLATES.find((x) => x.id === id);
    if (!t) return;
    await api("/api/schedule", { method: "POST", body: JSON.stringify({ profileId: pid, items: t.items }) });
    await load();
  }

  async function remove(id: number) {
    await api(`/api/schedule/${id}`, { method: "DELETE" });
    await load();
  }

  async function move(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    const a = items[index];
    const b = items[j];
    await Promise.all([
      api(`/api/schedule/${a.id}`, { method: "PATCH", body: JSON.stringify({ position: b.position }) }),
      api(`/api/schedule/${b.id}`, { method: "PATCH", body: JSON.stringify({ position: a.position }) }),
    ]);
    await load();
  }

  async function clearAll() {
    if (!confirm("Bütün cədvəl silinsin?")) return;
    await api(`/api/schedule?profileId=${pid}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-2 text-xl font-extrabold">Hazır şablonlar</h2>
        <p className="mb-3 text-slate-600">Şablonu cədvələ əlavə edin, sonra istədiyiniz kimi dəyişin.</p>
        <div className="flex flex-wrap gap-2">
          {SCHEDULE_TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => template(t.id)}
              className="rounded-2xl bg-indigo-50 px-4 py-2 font-bold text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-100"
            >
              ➕ {t.name}
            </button>
          ))}
        </div>
      </section>

      <form onSubmit={add} className="space-y-3 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-extrabold">Yeni fəaliyyət</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Məsələn: Dişlərimi fırçalayıram"
            maxLength={60}
            className="rounded-2xl border-2 border-slate-200 px-4 py-3 sm:col-span-2"
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-2xl border-2 border-slate-200 px-4 py-3"
            aria-label="Vaxt"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {EMOJI_PICKER.map((e) => (
            <button
              type="button"
              key={e}
              onClick={() => setEmoji(e)}
              className={`h-10 w-10 rounded-xl text-2xl ${emoji === e ? "bg-indigo-100 ring-4 ring-indigo-400" : "bg-slate-50"}`}
            >
              {e}
            </button>
          ))}
        </div>
        <Recorder value={audio} onChange={setAudio} />
        {error && <p className="font-semibold text-red-600">{error}</p>}
        <button className="rounded-2xl bg-indigo-600 px-6 py-3 text-lg font-extrabold text-white shadow">➕ Əlavə et</button>
      </form>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">Cari cədvəl ({items.length})</h2>
          {items.length > 0 && (
            <button onClick={clearAll} className="text-sm font-bold text-rose-600 underline">
              Hamısını sil
            </button>
          )}
        </div>
        {items.length === 0 ? (
          <p className="text-slate-500">Cədvəl boşdur.</p>
        ) : (
          <ul className="space-y-2">
            {items.map((it, i) => (
              <li key={it.id} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-200">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-3xl">{it.emoji}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bold">
                    {it.title} {it.audioData && "🎙️"}
                  </div>
                  {it.time && <div className="text-sm text-slate-500">🕒 {it.time}</div>}
                </div>
                <button onClick={() => move(i, -1)} disabled={i === 0} className="rounded-lg bg-white px-2 py-1 disabled:opacity-30" aria-label="Yuxarı">
                  ▲
                </button>
                <button onClick={() => move(i, 1)} disabled={i === items.length - 1} className="rounded-lg bg-white px-2 py-1 disabled:opacity-30" aria-label="Aşağı">
                  ▼
                </button>
                <button onClick={() => remove(it.id)} className="rounded-lg bg-rose-50 px-2 py-1" aria-label="Sil">
                  🗑️
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
