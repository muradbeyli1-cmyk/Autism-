"use client";

import { useEffect, useRef, useState } from "react";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";

type Mode = "menu" | "breath" | "timer" | "bubbles" | "colors";

export default function CalmPage() {
  const { profile } = useProfile();
  const [mode, setMode] = useState<Mode>("menu");
  if (!profile) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">🌿 Sakit künc</h1>
      {mode === "menu" ? (
        <>
          <p className="text-lg text-slate-600">Özümü sakit hiss etmək üçün birini seçirəm.</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "breath", t: "Nəfəs al", e: "🌬️", c: "from-sky-300 to-blue-400" },
              { id: "timer", t: "Taymer", e: "⏳", c: "from-amber-300 to-orange-400" },
              { id: "bubbles", t: "Baloncuklar", e: "🫧", c: "from-teal-300 to-cyan-400" },
              { id: "colors", t: "Rənglər", e: "🌈", c: "from-fuchsia-300 to-purple-400" },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMode(m.id as Mode)}
                className={`flex min-h-44 flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${m.c} text-white shadow-lg active:scale-95`}
              >
                <span className="text-7xl">{m.e}</span>
                <span className="text-2xl font-black">{m.t}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button onClick={() => setMode("menu")} className="rounded-full bg-white px-4 py-2 font-bold ring-1 ring-slate-300">
            ◀ Geri
          </button>
          {mode === "breath" && <Breath />}
          {mode === "timer" && <Timer />}
          {mode === "bubbles" && <Bubbles />}
          {mode === "colors" && <Colors />}
        </>
      )}
    </div>
  );
}

function Breath() {
  const { log } = useProfile();
  const [inhale, setInhale] = useState(true);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    log("calm", "Nəfəs məşqi");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setInhale((v) => {
        if (!v) setCycles((c) => c + 1);
        return !v;
      });
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-b from-sky-100 to-indigo-100 p-8">
      <div className="relative flex h-72 w-72 items-center justify-center">
        <div
          className="keep-motion absolute inset-0 rounded-full bg-gradient-to-br from-sky-300 to-indigo-400 opacity-80"
          style={{ animation: "breathe 8s ease-in-out infinite" }}
        />
        <span className="relative text-3xl font-black text-white drop-shadow">
          {inhale ? "Nəfəs al…" : "Nəfəs ver…"}
        </span>
      </div>
      <p className="text-lg font-bold text-indigo-800">Dövrə: {cycles}</p>
      <p className="max-w-md text-center text-slate-600">
        Dairə böyüyəndə burnumdan nəfəs alıram, kiçiləndə ağzımdan yavaşca nəfəs verirəm.
      </p>
    </div>
  );
}

function Timer() {
  const { profile, sfx } = useProfile();
  const [total, setTotal] = useState(60);
  const [left, setLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLeft((l) => Math.max(0, l - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (left === 0 && running && !doneRef.current) {
      doneRef.current = true;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRunning(false);
      sfx("win");
      say("Vaxt bitdi. Afərin!", { rate: profile?.settings.voiceRate ?? 0.85 });
    }
  }, [left, running, sfx, profile?.settings.voiceRate]);

  function choose(sec: number) {
    setTotal(sec);
    setLeft(sec);
    setRunning(false);
    doneRef.current = false;
  }

  const R = 110;
  const C = 2 * Math.PI * R;
  const pct = total ? left / total : 0;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <div className="flex flex-col items-center gap-5 rounded-3xl bg-white p-6 shadow ring-1 ring-slate-200">
      <p className="text-slate-600">Qırmızı dairə azaldıqca gözləmə vaxtı bitir.</p>
      <div className="relative h-64 w-64">
        <svg viewBox="0 0 256 256" className="h-full w-full -rotate-90">
          <circle cx="128" cy="128" r={R} stroke="#e2e8f0" strokeWidth="24" fill="none" />
          <circle
            cx="128"
            cy="128"
            r={R}
            stroke="#f43f5e"
            strokeWidth="24"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - pct)}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-5xl font-black tabular-nums">
          {mm}:{ss}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {[30, 60, 120, 180, 300].map((s) => (
          <button
            key={s}
            onClick={() => choose(s)}
            className={`rounded-full px-4 py-2 font-extrabold ${total === s ? "bg-indigo-600 text-white" : "bg-slate-100"}`}
          >
            {s >= 60 ? `${s / 60} dəq` : `${s} san`}
          </button>
        ))}
      </div>
      <button
        onClick={() => {
          if (left === 0) choose(total);
          setRunning((r) => !r);
        }}
        className={`w-full max-w-sm rounded-2xl py-4 text-2xl font-black text-white shadow-lg ${
          running ? "bg-slate-500" : "bg-green-500"
        }`}
      >
        {running ? "⏸️ Dayan" : "▶️ Başla"}
      </button>
    </div>
  );
}

function Bubbles() {
  const { log, sfx } = useProfile();
  const [popped, setPopped] = useState<number[]>([]);
  const colors = ["bg-sky-300", "bg-pink-300", "bg-emerald-300", "bg-amber-300", "bg-purple-300", "bg-teal-300"];
  const N = 20;

  useEffect(() => {
    log("calm", "Baloncuklar");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pop(i: number) {
    if (popped.includes(i)) return;
    sfx("ok");
    const next = [...popped, i];
    setPopped(next);
    if (next.length === N) setTimeout(() => setPopped([]), 1000);
  }

  return (
    <div className="rounded-3xl bg-gradient-to-b from-cyan-50 to-sky-100 p-4">
      <p className="mb-3 text-center font-semibold text-slate-600">Baloncuklara toxun və partlat 🫧</p>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
        {Array.from({ length: N }, (_, i) => (
          <button
            key={i}
            onClick={() => pop(i)}
            aria-label="Baloncuk"
            className={`aspect-square rounded-full ${colors[i % colors.length]} shadow-inner ring-4 ring-white/70 transition ${
              popped.includes(i) ? "scale-50 opacity-10" : "active:scale-90"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

const PALETTE = ["#bfdbfe", "#c7d2fe", "#ddd6fe", "#fbcfe8", "#fed7aa", "#fde68a", "#bbf7d0", "#a7f3d0"];

function Colors() {
  const [i, setI] = useState(0);
  return (
    <button
      onClick={() => setI((v) => (v + 1) % PALETTE.length)}
      className="flex min-h-[60vh] w-full items-center justify-center rounded-3xl text-xl font-bold text-slate-600 shadow-inner"
      style={{ background: PALETTE[i], transition: "background 1.2s ease" }}
    >
      Rəngi dəyişmək üçün toxun
    </button>
  );
}
