"use client";

import { useEffect, useState } from "react";
import { useProfile } from "@/lib/profile-context";
import { api, type Stats } from "@/lib/api";
import { TIPS } from "@/lib/content";

const KIND_LABEL: Record<string, string> = {
  talk: "💬 Danışıq (söz seçimi)",
  learn: "🃏 Söz kartları",
  game: "🎮 Oyunlar",
  schedule: "📅 Cədvəl",
  feeling: "😊 Hisslər",
  story: "📖 Hekayələr",
  calm: "🌿 Sakit künc",
  token: "⭐ Ulduzlar",
};

const DAY_NAMES = ["Baz", "B.e", "Ç.a", "Çər", "C.a", "Cüm", "Şən"];

function Bar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
    </div>
  );
}

export function Report() {
  const { profile } = useProfile();
  const [stats, setStats] = useState<Stats | null>(null);
  const [err, setErr] = useState("");
  const pid = profile?.id;

  useEffect(() => {
    if (!pid) return;
    api<Stats>(`/api/stats?profileId=${pid}&tz=${new Date().getTimezoneOffset()}`)
      .then(setStats)
      .catch((e) => setErr(e.message));
  }, [pid]);

  if (err) return <p className="text-red-600">{err}</p>;
  if (!stats || !profile) return <p className="text-slate-500">Yüklənir…</p>;

  const maxDay = Math.max(1, ...stats.days.map((d) => d.total));
  const acc = stats.game.total ? Math.round((stats.game.correct / stats.game.total) * 100) : null;
  const kindEntries = Object.entries(stats.kinds).sort((a, b) => b[1] - a[1]);
  const maxKind = Math.max(1, ...kindEntries.map((k) => k[1]));

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { v: stats.todayTotal, t: "Bu gün fəaliyyət", e: "🔥", c: "bg-orange-50 text-orange-700" },
          { v: stats.uniqueTalkWords, t: "İstifadə etdiyi söz (30 gün)", e: "💬", c: "bg-rose-50 text-rose-700" },
          { v: stats.uniqueLearnWords, t: "Tanış olduğu kart", e: "🃏", c: "bg-amber-50 text-amber-700" },
          { v: acc === null ? "—" : `${acc}%`, t: "Oyun dəqiqliyi", e: "🎯", c: "bg-emerald-50 text-emerald-700" },
        ].map((s) => (
          <div key={s.t} className={`rounded-3xl p-4 ${s.c}`}>
            <div className="text-3xl">{s.e}</div>
            <div className="text-4xl font-black">{s.v}</div>
            <div className="text-sm font-bold">{s.t}</div>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-3 text-xl font-extrabold">Son 7 gün</h2>
        <div className="flex h-40 items-end gap-2">
          {stats.days.map((d) => {
            const h = (d.total / maxDay) * 100;
            const dt = new Date(d.date + "T12:00:00");
            return (
              <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs font-bold text-slate-500">{d.total}</span>
                <div className="flex h-28 w-full items-end">
                  <div
                    className="w-full rounded-t-xl bg-gradient-to-t from-indigo-500 to-sky-400"
                    style={{ height: `${Math.max(h, d.total ? 6 : 2)}%` }}
                    title={`${d.total} fəaliyyət`}
                  />
                </div>
                <span className="text-xs font-semibold">{DAY_NAMES[dt.getDay()]}</span>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <h2 className="mb-3 text-xl font-extrabold">Fəaliyyət növləri</h2>
          {kindEntries.length === 0 && <p className="text-slate-500">Hələ məlumat yoxdur.</p>}
          <div className="space-y-2">
            {kindEntries.map(([k, v]) => (
              <div key={k} className="flex items-center gap-3">
                <span className="w-44 shrink-0 text-sm font-bold">{KIND_LABEL[k] ?? k}</span>
                <Bar value={v} max={maxKind} color="bg-indigo-400" />
                <span className="w-8 text-right text-sm font-bold">{v}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <h2 className="mb-3 text-xl font-extrabold">Ən çox istifadə olunan sözlər</h2>
          {stats.topTalk.length === 0 ? (
            <p className="text-slate-500">Hələ “Danış” bölməsindən istifadə olunmayıb.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {stats.topTalk.map((w) => (
                <span key={w.label} className="rounded-full bg-rose-50 px-3 py-1 font-bold text-rose-700 ring-1 ring-rose-200">
                  {w.label} <span className="text-rose-400">×{w.count}</span>
                </span>
              ))}
            </div>
          )}
          <h3 className="mb-2 mt-5 font-extrabold">Tez-tez baxılan kartlar</h3>
          {stats.topLearn.length === 0 ? (
            <p className="text-slate-500">Hələ məlumat yoxdur.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {stats.topLearn.map((w) => (
                <span key={w.label} className="rounded-full bg-amber-50 px-3 py-1 font-bold text-amber-700 ring-1 ring-amber-200">
                  {w.label} <span className="text-amber-400">×{w.count}</span>
                </span>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <h2 className="mb-2 text-xl font-extrabold">🎯 Təkrar tələb edən sözlər</h2>
        {stats.needsPractice.length === 0 ? (
          <p className="text-slate-500">Oyunlarda çətinlik çəkilən söz hələ yoxdur.</p>
        ) : (
          <>
            <p className="mb-2 text-sm text-slate-600">Oyunlarda ilk cəhddə səhv seçilən sözlər. Real əşyalarla da məşq edin.</p>
            <div className="flex flex-wrap gap-2">
              {stats.needsPractice.map((w) => (
                <span key={w.label} className="rounded-full bg-sky-50 px-3 py-1 font-bold text-sky-700 ring-1 ring-sky-200">
                  {w.label} <span className="text-sky-400">×{w.count}</span>
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="rounded-3xl bg-indigo-50 p-5 ring-1 ring-indigo-200">
        <h2 className="mb-2 text-xl font-extrabold">💡 Məsləhət</h2>
        <p className="text-lg">{TIPS[(new Date().getDate() + profile.id) % TIPS.length]}</p>
      </section>
    </div>
  );
}
