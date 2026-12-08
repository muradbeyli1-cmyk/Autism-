"use client";

import { useMemo, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";
import { EMOTIONS, type Emotion } from "@/lib/content";

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function FeelingsPage() {
  const { profile } = useProfile();
  const [mode, setMode] = useState<"feel" | "quiz">("feel");
  if (!profile) return null;
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">😊 Hisslərim</h1>
      <div className="flex gap-2">
        <button
          onClick={() => setMode("feel")}
          className={`rounded-2xl px-4 py-3 font-extrabold ${mode === "feel" ? "bg-indigo-600 text-white" : "bg-white ring-1 ring-slate-200"}`}
        >
          Necə hiss edirəm?
        </button>
        <button
          onClick={() => setMode("quiz")}
          className={`rounded-2xl px-4 py-3 font-extrabold ${mode === "quiz" ? "bg-indigo-600 text-white" : "bg-white ring-1 ring-slate-200"}`}
        >
          Bu hansı hissdir?
        </button>
      </div>
      {mode === "feel" ? <Feel /> : <Quiz />}
    </div>
  );
}

function Feel() {
  const { profile, log } = useProfile();
  const [sel, setSel] = useState<Emotion | null>(null);
  const rate = profile?.settings.voiceRate ?? 0.85;

  function pick(e: Emotion) {
    setSel(e);
    log("feeling", e.name, undefined, e.id);
    say(`Mən özümü ${e.name.toLowerCase()} hiss edirəm`, { rate });
  }

  return (
    <div className="space-y-4">
      <p className="text-lg font-semibold text-slate-600">Hazırda necə hiss edirsən? Birinə toxun.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {EMOTIONS.map((e) => (
          <button
            key={e.id}
            onClick={() => pick(e)}
            className={`flex min-h-36 flex-col items-center justify-center rounded-3xl border-[5px] p-3 shadow-sm active:scale-95 ${e.color} ${
              sel?.id === e.id ? "anim-pop ring-4 ring-indigo-500" : ""
            }`}
          >
            <span className="text-7xl leading-none">{e.emoji}</span>
            <span className="mt-2 text-xl font-extrabold">{e.name}</span>
          </button>
        ))}
      </div>

      {sel && (
        <section className={`rounded-3xl border-[5px] p-5 ${sel.color}`}>
          <h2 className="text-2xl font-black">
            {sel.emoji} Mən özümü {sel.name.toLowerCase()} hiss edirəm
          </h2>
          <p className="mt-1 font-semibold text-slate-700">Mənə nə kömək edə bilər?</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {sel.tips.map((t) => (
              <button
                key={t.text}
                onClick={() => say(t.text, { rate })}
                className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left text-lg font-bold shadow-sm active:scale-95"
              >
                <span className="text-4xl">{t.emoji}</span>
                {t.text}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Quiz() {
  const { profile, log, sfx } = useProfile();
  const [seed, setSeed] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [okId, setOkId] = useState<string | null>(null);
  const [party, setParty] = useState(false);
  const rate = profile?.settings.voiceRate ?? 0.85;
  const count = profile ? (profile.level === 1 ? 2 : profile.level === 2 ? 3 : 4) : 3;

  const round = useMemo(() => {
    void seed;
    const opts = shuffle(EMOTIONS).slice(0, count);
    const target = opts[Math.floor(Math.random() * opts.length)];
    return { opts, target };
  }, [seed, count]);

  function choose(id: string) {
    if (okId) return;
    if (id === round.target.id) {
      setOkId(id);
      sfx("ok");
      log("game", round.target.name, wrong.length === 0, `emo-${id}`);
      say(`Afərin! Bu ${round.target.name.toLowerCase()} hissdir`, { rate });
      if (wrong.length === 0) {
        setParty(true);
        setTimeout(() => setParty(false), 2500);
      }
      setTimeout(() => {
        setOkId(null);
        setWrong([]);
        setSeed((s) => s + 1);
      }, 2400);
    } else {
      setWrong((w) => [...w, id]);
      log("game", round.target.name, false, `emo-${round.target.id}`);
    }
  }

  return (
    <div className="space-y-4">
      <Confetti show={party} />
      <button
        onClick={() => say(`Hansı üz ${round.target.name.toLowerCase()} hissini göstərir?`, { rate })}
        className="w-full rounded-3xl bg-indigo-600 py-5 text-2xl font-black text-white shadow-lg"
      >
        🔊 Kim <span className="underline">{round.target.name.toLowerCase()}</span> hiss edir?
      </button>
      <div className={`grid gap-4 ${count === 2 ? "grid-cols-2" : count === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
        {round.opts.map((o) => (
          <button
            key={o.id}
            onClick={() => choose(o.id)}
            disabled={wrong.includes(o.id)}
            className={`flex min-h-40 items-center justify-center rounded-3xl border-[6px] bg-white text-8xl shadow active:scale-95 ${
              okId === o.id ? "anim-pop border-green-500 bg-green-50" : "border-slate-200"
            } ${wrong.includes(o.id) ? "opacity-25" : ""}`}
            aria-label={o.name}
          >
            {o.emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
