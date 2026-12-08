"use client";

import { useCallback, useEffect, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { useProfile } from "@/lib/profile-context";
import { api, todayStr, type ScheduleItem } from "@/lib/api";
import { say } from "@/lib/speech";
import { BUILTIN_CARDS, SCHEDULE_TEMPLATES } from "@/lib/content";

export default function SchedulePage() {
  const { profile } = useProfile();
  const [tab, setTab] = useState<"day" | "firstthen">("day");
  if (!profile) return null;
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">📅 Günüm</h1>
      <div className="flex gap-2">
        {[
          { id: "day", label: "📅 Gündəlik cədvəl" },
          { id: "firstthen", label: "➡️ Əvvəl – Sonra" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as "day" | "firstthen")}
            className={`rounded-2xl px-4 py-3 font-extrabold ${
              tab === t.id ? "bg-indigo-600 text-white shadow" : "bg-white ring-1 ring-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === "day" ? <DayList /> : <FirstThen />}
    </div>
  );
}

function DayList() {
  const { profile, log, sfx } = useProfile();
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [party, setParty] = useState(false);
  const today = todayStr();

  const load = useCallback(async () => {
    if (!profile) return;
    const rows = await api<ScheduleItem[]>(`/api/schedule?profileId=${profile.id}`);
    setItems(rows);
    setLoaded(true);
  }, [profile]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  if (!profile) return null;
  const rate = profile.settings.voiceRate;
  const isDone = (i: ScheduleItem) => i.doneDate === today;
  const doneCount = items.filter(isDone).length;
  const currentId = items.find((i) => !isDone(i))?.id;

  async function toggle(it: ScheduleItem) {
    const done = !isDone(it);
    const updated = await api<ScheduleItem>(`/api/schedule/${it.id}`, {
      method: "PATCH",
      body: JSON.stringify({ doneDate: done ? today : "" }),
    });
    const fixed = { ...updated, doneDate: done ? today : null };
    const next = items.map((x) => (x.id === it.id ? fixed : x));
    setItems(next);
    if (done) {
      log("schedule", it.title, true, String(it.id));
      sfx("ok");
      say("Afərin!", { rate });
      if (next.every((x) => x.doneDate === today)) {
        setParty(true);
        sfx("win");
        setTimeout(() => setParty(false), 3500);
      }
    }
  }

  async function addTemplate(id: string) {
    const t = SCHEDULE_TEMPLATES.find((x) => x.id === id);
    if (!t || !profile) return;
    await api("/api/schedule", { method: "POST", body: JSON.stringify({ profileId: profile.id, items: t.items }) });
    await load();
  }

  async function resetToday() {
    await Promise.all(
      items
        .filter(isDone)
        .map((i) => api(`/api/schedule/${i.id}`, { method: "PATCH", body: JSON.stringify({ doneDate: "" }) })),
    );
    await load();
  }

  if (!loaded) return <p className="text-slate-500">Yüklənir…</p>;

  if (items.length === 0) {
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow ring-1 ring-slate-200">
        <div className="text-6xl">🗓️</div>
        <h2 className="mt-2 text-2xl font-black">Cədvəl hələ boşdur</h2>
        <p className="text-slate-600">Hazır şablon seçin (sonra Valideyn panelindən dəyişə bilərsiniz):</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {SCHEDULE_TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => addTemplate(t.id)}
              className="rounded-2xl bg-indigo-50 p-4 font-extrabold text-indigo-800 ring-1 ring-indigo-200 hover:bg-indigo-100"
            >
              <div className="text-3xl">{t.items.map((i) => i.emoji).slice(0, 4).join(" ")}</div>
              {t.name}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Confetti show={party} />
      <div className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
        <div className="mb-1 flex justify-between font-bold">
          <span>
            Bu gün: {doneCount}/{items.length}
          </span>
          {doneCount > 0 && (
            <button onClick={resetToday} className="text-sm text-slate-500 underline">
              Sıfırla
            </button>
          )}
        </div>
        <div className="h-4 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
            style={{ width: `${(doneCount / items.length) * 100}%` }}
          />
        </div>
      </div>

      <ol className="space-y-3">
        {items.map((it) => {
          const done = isDone(it);
          const current = it.id === currentId;
          return (
            <li
              key={it.id}
              className={`flex items-center gap-3 rounded-3xl border-[5px] p-3 shadow-sm ${
                done
                  ? "border-green-300 bg-green-50 opacity-70"
                  : current
                    ? "border-indigo-500 bg-white ring-4 ring-indigo-200"
                    : "border-slate-200 bg-white"
              }`}
            >
              <button
                onClick={() => say(it.title, { audioData: it.audioData, rate })}
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-slate-50 text-5xl"
                aria-label={`${it.title} – dinlə`}
              >
                {it.emoji}
              </button>
              <div className="min-w-0 flex-1">
                <div className={`text-xl font-extrabold sm:text-2xl ${done ? "line-through" : ""}`}>{it.title}</div>
                {it.time && <div className="font-semibold text-slate-500">🕒 {it.time}</div>}
                {current && <div className="text-sm font-bold text-indigo-600">👉 İndi</div>}
              </div>
              <button
                onClick={() => toggle(it)}
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-3xl font-black shadow ${
                  done ? "bg-green-500 text-white" : "bg-white text-slate-300 ring-4 ring-slate-200"
                }`}
                aria-label={done ? "Geri qaytar" : "Bitdi"}
              >
                ✓
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type Slot = { label: string; emoji: string } | null;

const CHOICES = BUILTIN_CARDS.filter(
  (c) => ["fealiyyet", "yemek", "esya", "yerler", "ehtiyac"].includes(c.cat) && c.pos !== "adj",
).filter((c, i, arr) => arr.findIndex((x) => x.label === c.label) === i);

function FirstThen() {
  const { profile, sfx } = useProfile();
  const key = profile ? `autismplus:firstthen:${profile.id}` : "";
  const [first, setFirst] = useState<Slot>(null);
  const [then, setThen] = useState<Slot>(null);
  const [firstDone, setFirstDone] = useState(false);
  const [picking, setPicking] = useState<"first" | "then" | null>(null);
  const [party, setParty] = useState(false);

  useEffect(() => {
    if (!key) return;
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const d = JSON.parse(raw);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFirst(d.first ?? null);
        setThen(d.then ?? null);
        setFirstDone(!!d.firstDone);
      }
    } catch {
      /* ignore */
    }
  }, [key]);

  function save(f: Slot, t: Slot, d: boolean) {
    if (key) localStorage.setItem(key, JSON.stringify({ first: f, then: t, firstDone: d }));
  }

  if (!profile) return null;
  const rate = profile.settings.voiceRate;

  function choose(c: { label: string; emoji: string }) {
    const slot = { label: c.label, emoji: c.emoji };
    if (picking === "first") {
      setFirst(slot);
      setFirstDone(false);
      save(slot, then, false);
    } else {
      setThen(slot);
      save(first, slot, firstDone);
    }
    setPicking(null);
  }

  function finishFirst() {
    if (!first || !then) return;
    const nd = !firstDone;
    setFirstDone(nd);
    save(first, then, nd);
    if (nd) {
      sfx("win");
      setParty(true);
      say(`Afərin! İndi ${then.label}`, { rate });
      setTimeout(() => setParty(false), 3000);
    }
  }

  function SlotBox({ title, slot, which, dim }: { title: string; slot: Slot; which: "first" | "then"; dim?: boolean }) {
    return (
      <div className="flex-1 text-center">
        <div className={`mb-2 text-xl font-black ${which === "first" ? "text-indigo-700" : "text-emerald-700"}`}>{title}</div>
        <button
          onClick={() => (slot ? say(slot.label, { rate }) : setPicking(which))}
          className={`flex aspect-square w-full items-center justify-center rounded-3xl border-[6px] bg-white p-2 shadow ${
            which === "first" ? "border-indigo-400" : "border-emerald-400"
          } ${dim ? "opacity-40" : ""}`}
        >
          {slot ? (
            <span className="flex flex-col items-center">
              <span className="text-7xl sm:text-8xl">{slot.emoji}</span>
              <span className="mt-1 text-xl font-extrabold">{slot.label}</span>
            </span>
          ) : (
            <span className="text-5xl text-slate-300">➕</span>
          )}
        </button>
        <button onClick={() => setPicking(which)} className="mt-2 text-sm font-semibold text-slate-500 underline">
          Dəyiş
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Confetti show={party} />
      <p className="text-slate-600">
        Əvvəl çətin və ya lazımlı işi edirik, sonra sevdiyimiz fəaliyyəti. Bu, gözləməyi və motivasiyanı asanlaşdırır.
      </p>
      <div className="flex items-center gap-2 rounded-3xl bg-white p-4 shadow ring-1 ring-slate-200">
        <SlotBox title="ƏVVƏL" slot={first} which="first" dim={firstDone} />
        <div className="text-4xl">➡️</div>
        <SlotBox title="SONRA" slot={then} which="then" dim={!firstDone && !!first} />
      </div>
      {first && then && (
        <button
          onClick={finishFirst}
          className={`w-full rounded-2xl py-4 text-2xl font-black text-white shadow-lg ${
            firstDone ? "bg-slate-400" : "bg-green-500"
          }`}
        >
          {firstDone ? "↩️ Yenidən başla" : "✅ Bitdi!"}
        </button>
      )}

      {picking && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-3 sm:items-center" onClick={() => setPicking(null)}>
          <div
            className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-3 text-xl font-black">{picking === "first" ? "Əvvəl nə edirik?" : "Sonra nə edirik?"}</h3>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {CHOICES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => choose(c)}
                  className="flex flex-col items-center rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-200 hover:bg-indigo-50"
                >
                  <span className="text-4xl">{c.emoji}</span>
                  <span className="text-sm font-bold">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
