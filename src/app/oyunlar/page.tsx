"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { useProfile } from "@/lib/profile-context";
import { useCustomCards } from "@/lib/use-cards";
import { say } from "@/lib/speech";
import { GAME_POOL, LEARN_CATEGORIES } from "@/lib/content";

type Pic = { key: string; label: string; emoji: string; cat: string; imageData?: string | null; audioData?: string | null };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function PicView({ p, size = "text-6xl" }: { p: Pic; size?: string }) {
  return p.imageData ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={p.imageData} alt="" className="h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24" />
  ) : (
    <span className={`${size} leading-none`}>{p.emoji}</span>
  );
}

export default function GamesPage() {
  const { profile, patchProfile, log, sfx } = useProfile();
  const { cards: custom } = useCustomCards(profile?.id);
  const [game, setGame] = useState<"menu" | "find" | "memory">("menu");

  const pool: Pic[] = useMemo(() => {
    const built = GAME_POOL.map<Pic>((c) => ({ key: c.id, label: c.label, emoji: c.emoji, cat: c.cat }));
    const mine = custom.map<Pic>((c) => ({
      key: `c-${c.id}`,
      label: c.label,
      emoji: c.emoji,
      cat: c.category,
      imageData: c.imageData,
      audioData: c.audioData,
    }));
    return [...built, ...mine];
  }, [custom]);

  if (!profile) return null;

  if (game === "menu") {
    return (
      <div className="space-y-5">
        <h1 className="text-3xl font-black">🎮 Oyunlar</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => setGame("find")}
            className="rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-500 p-8 text-white shadow-lg active:scale-95"
          >
            <div className="text-7xl">🔍</div>
            <div className="mt-2 text-3xl font-black">Hansıdır?</div>
            <div className="font-semibold opacity-90">Sözü dinlə və düzgün şəkli tap</div>
          </button>
          <button
            onClick={() => setGame("memory")}
            className="rounded-3xl bg-gradient-to-br from-fuchsia-400 to-purple-500 p-8 text-white shadow-lg active:scale-95"
          >
            <div className="text-7xl">🧠</div>
            <div className="mt-2 text-3xl font-black">Cüt tap</div>
            <div className="font-semibold opacity-90">Eyni şəkilləri tap</div>
          </button>
        </div>
        <p className="rounded-2xl bg-white p-4 text-slate-600 ring-1 ring-slate-200">
          💡 Səhv cavab cəza deyil – uşaq sadəcə yenidən cəhd edir (xətasız öyrənmə). Hər 5 düzgün cavaba
          bir ulduz qazanılır. Oyun çətinliyi profil səviyyəsinə ({profile.level}) görə tənzimlənir.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button onClick={() => setGame("menu")} className="rounded-full bg-white px-4 py-2 font-bold ring-1 ring-slate-300">
        ◀ Oyunlar
      </button>
      {game === "find" ? (
        <FindGame pool={pool} level={profile.level} rate={profile.settings.voiceRate} onLog={log} onSfx={sfx} onStar={() => patchProfile(profile.id, { tokenDelta: 1 })} />
      ) : (
        <MemoryGame pool={pool} level={profile.level} rate={profile.settings.voiceRate} onLog={log} onSfx={sfx} />
      )}
    </div>
  );
}

type CommonProps = {
  pool: Pic[];
  level: number;
  rate: number;
  onLog: (kind: "game", label?: string, correct?: boolean, itemKey?: string) => void;
  onSfx: (k: "ok" | "no" | "win") => void;
};

function FindGame({ pool, level, rate, onLog, onSfx, onStar }: CommonProps & { onStar: () => void }) {
  const [cat, setCat] = useState("all");
  const [round, setRound] = useState<{ target: Pic; options: Pic[] } | null>(null);
  const [wrong, setWrong] = useState<string[]>([]);
  const [correctKey, setCorrectKey] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streakStars, setStreakStars] = useState(0);
  const [party, setParty] = useState(false);
  const wrongFirst = useRef(false);
  const count = level === 1 ? 2 : level === 2 ? 3 : 4;

  const filtered = useMemo(() => (cat === "all" ? pool : pool.filter((p) => p.cat === cat)), [pool, cat]);

  const next = useCallback(() => {
    if (filtered.length < count) {
      setRound(null);
      return;
    }
    const picks = shuffle(filtered).slice(0, count);
    const target = picks[Math.floor(Math.random() * picks.length)];
    setRound({ target, options: picks });
    setWrong([]);
    setCorrectKey(null);
    wrongFirst.current = false;
    setTimeout(() => say(target.label, { audioData: target.audioData, rate }), 250);
  }, [filtered, count, rate]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    next();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat, filtered.length]);

  function choose(p: Pic) {
    if (!round || correctKey) return;
    if (p.key === round.target.key) {
      onSfx("ok");
      setCorrectKey(p.key);
      onLog("game", round.target.label, !wrongFirst.current, round.target.key);
      const newScore = score + 1;
      setScore(newScore);
      say(`Afərin! ${round.target.label}`, { rate });
      if (!wrongFirst.current) {
        const s = streakStars + 1;
        if (s >= 5) {
          setStreakStars(0);
          setParty(true);
          onSfx("win");
          onStar();
          setTimeout(() => setParty(false), 3500);
        } else setStreakStars(s);
      }
      setTimeout(next, 1800);
    } else {
      if (!wrongFirst.current) {
        wrongFirst.current = true;
        onLog("game", round.target.label, false, round.target.key);
      }
      setWrong((w) => [...w, p.key]);
      setTimeout(() => say(round.target.label, { audioData: round.target.audioData, rate }), 500);
    }
  }

  return (
    <div className="space-y-4">
      <Confetti show={party} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-3xl font-black">🔍 Hansıdır?</h1>
        <div className="flex gap-2 text-lg font-extrabold">
          <span className="rounded-full bg-white px-3 py-1 ring-1 ring-slate-200">✅ {score}</span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-700 ring-1 ring-amber-200">⭐ {streakStars}/5</span>
        </div>
      </div>

      <select
        value={cat}
        onChange={(e) => setCat(e.target.value)}
        className="rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 font-bold"
        aria-label="Kateqoriya"
      >
        <option value="all">Hamısı</option>
        {LEARN_CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.emoji} {c.name}
          </option>
        ))}
      </select>

      {!round ? (
        <p className="rounded-2xl bg-white p-6 text-center font-semibold ring-1 ring-slate-200">
          Bu kateqoriyada kifayət qədər kart yoxdur. Başqa kateqoriya seçin.
        </p>
      ) : (
        <>
          <button
            onClick={() => say(round.target.label, { audioData: round.target.audioData, rate })}
            className="flex w-full items-center justify-center gap-3 rounded-3xl bg-indigo-600 py-5 text-3xl font-black text-white shadow-lg active:scale-95"
          >
            🔊 <span className="capitalize">{round.target.label}</span> hansıdır?
          </button>
          <div className={`grid gap-4 ${count === 2 ? "grid-cols-2" : count === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
            {round.options.map((o) => {
              const isCorrect = correctKey === o.key;
              const isWrong = wrong.includes(o.key);
              return (
                <button
                  key={o.key}
                  onClick={() => choose(o)}
                  disabled={isWrong}
                  className={`flex min-h-44 items-center justify-center rounded-3xl border-[6px] bg-white shadow transition active:scale-95 ${
                    isCorrect ? "anim-pop border-green-500 bg-green-50" : "border-slate-200"
                  } ${isWrong ? "opacity-25" : ""}`}
                  aria-label={o.label}
                >
                  <PicView p={o} size="text-8xl" />
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

type MemCard = { id: number; pic: Pic };

function MemoryGame({ pool, level, rate, onLog, onSfx }: CommonProps) {
  const pairs = level === 1 ? 3 : level === 2 ? 4 : 6;
  const [cards, setCards] = useState<MemCard[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const [party, setParty] = useState(false);

  const start = useCallback(() => {
    const picks = shuffle(pool).slice(0, pairs);
    const deck = shuffle([...picks, ...picks]).map((pic, i) => ({ id: i, pic }));
    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setParty(false);
  }, [pool, pairs]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    start();
  }, [start]);

  function flip(c: MemCard) {
    if (busy || flipped.includes(c.id) || matched.includes(c.pic.key)) return;
    say(c.pic.label, { audioData: c.pic.audioData, rate });
    const nf = [...flipped, c.id];
    setFlipped(nf);
    if (nf.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = nf.map((id) => cards.find((x) => x.id === id)!);
      if (a.pic.key === b.pic.key) {
        onSfx("ok");
        onLog("game", a.pic.label, true, a.pic.key);
        const nm = [...matched, a.pic.key];
        setMatched(nm);
        setFlipped([]);
        if (nm.length === pairs) {
          setTimeout(() => {
            onSfx("win");
            setParty(true);
          }, 600);
        }
      } else {
        setBusy(true);
        setTimeout(() => {
          setFlipped([]);
          setBusy(false);
        }, 1100);
      }
    }
  }

  const done = matched.length === pairs && pairs > 0;

  return (
    <div className="space-y-4">
      <Confetti show={party} />
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black">🧠 Cüt tap</h1>
        <span className="rounded-full bg-white px-3 py-1 text-lg font-extrabold ring-1 ring-slate-200">
          Gediş: {moves}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {cards.map((c) => {
          const open = flipped.includes(c.id) || matched.includes(c.pic.key);
          return (
            <button
              key={c.id}
              onClick={() => flip(c)}
              className={`flex aspect-square items-center justify-center rounded-3xl border-[5px] shadow transition active:scale-95 ${
                matched.includes(c.pic.key)
                  ? "border-green-400 bg-green-50"
                  : open
                    ? "border-indigo-400 bg-white"
                    : "border-indigo-300 bg-gradient-to-br from-indigo-400 to-sky-400"
              }`}
              aria-label={open ? c.pic.label : "Gizli kart"}
            >
              {open ? <PicView p={c.pic} size="text-6xl sm:text-7xl" /> : <span className="text-5xl text-white/90">❓</span>}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="rounded-3xl bg-white p-6 text-center shadow ring-1 ring-slate-200">
          <div className="text-6xl">🎉</div>
          <h2 className="text-3xl font-black">Afərin!</h2>
          <button onClick={start} className="mt-3 rounded-2xl bg-indigo-600 px-8 py-3 text-xl font-black text-white">
            Yenidən oyna
          </button>
        </div>
      )}
    </div>
  );
}
