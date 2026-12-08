"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Tile } from "@/components/Tile";
import { useProfile } from "@/lib/profile-context";
import { useCustomCards } from "@/lib/use-cards";
import { say } from "@/lib/speech";
import { LEARN_CATEGORIES, getLearnCards } from "@/lib/content";

type Item = {
  key: string;
  label: string;
  emoji: string;
  imageData?: string | null;
  audioData?: string | null;
};

export default function LearnPage() {
  const { profile, log } = useProfile();
  const { cards: custom } = useCustomCards(profile?.id);
  const [cat, setCat] = useState("yemek");
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const items: Item[] = useMemo(() => {
    const built = getLearnCards(cat).map<Item>((c) => ({ key: c.id, label: c.label, emoji: c.emoji }));
    const mine = custom
      .filter((c) => c.category === cat || (cat === "menim" && c.category === "menim"))
      .map<Item>((c) => ({
        key: `c-${c.id}`,
        label: c.label,
        emoji: c.emoji,
        imageData: c.imageData,
        audioData: c.audioData,
      }));
    return [...built, ...mine];
  }, [cat, custom]);

  const current = openIdx !== null ? items[openIdx] : null;
  const rate = profile?.settings.voiceRate ?? 0.85;

  useEffect(() => {
    if (!current) return;
    say(current.label, { audioData: current.audioData, rate });
    log("learn", current.label, undefined, current.key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.key]);

  if (!profile) return null;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-black">🃏 Öyrən</h1>
        <p className="text-slate-600">Karta toxun – söz səslənəcək. Valideynin səsi ilə yazılmış kartlarda 🎙️ işarəsi var.</p>
      </div>

      <nav className="scrollbar-none flex gap-2 overflow-x-auto pb-1">
        {LEARN_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setCat(c.id);
              setOpenIdx(null);
            }}
            className={`flex shrink-0 items-center gap-2 rounded-2xl px-4 py-3 font-extrabold ${c.color} ${
              cat === c.id ? "ring-4 ring-indigo-500" : "ring-1 ring-slate-200"
            }`}
          >
            <span className="text-2xl">{c.emoji}</span>
            {c.name}
          </button>
        ))}
      </nav>

      <section className="tile-grid">
        {items.map((it, i) => (
          <Tile
            key={it.key}
            emoji={it.emoji}
            label={it.label}
            imageData={it.imageData}
            hasVoice={!!it.audioData}
            pos="noun"
            onClick={() => setOpenIdx(i)}
          />
        ))}
        {items.length === 0 && (
          <div className="col-span-full rounded-3xl bg-white p-6 text-center ring-1 ring-slate-200">
            <p className="text-lg font-semibold">Hələ kart yoxdur.</p>
            <Link href="/valideyn" className="mt-2 inline-block font-bold text-indigo-600 underline">
              Valideyn panelində öz şəkil və səsinizlə kart yaradın →
            </Link>
          </div>
        )}
      </section>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenIdx(null)}
        >
          <div
            className="w-full max-w-md rounded-[2rem] bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex min-h-56 items-center justify-center">
              {current.imageData ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={current.imageData} alt={current.label} className="h-56 w-56 rounded-3xl object-cover" />
              ) : (
                <span className="anim-float text-[9rem] leading-none">{current.emoji}</span>
              )}
            </div>
            <h2 className="mt-2 text-5xl font-black capitalize text-indigo-700">{current.label}</h2>
            <button
              onClick={() => say(current.label, { audioData: current.audioData, rate })}
              className="mt-4 w-full rounded-2xl bg-indigo-600 py-4 text-2xl font-black text-white shadow active:scale-95"
            >
              🔊 Dinlə
            </button>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                disabled={openIdx === 0}
                onClick={() => setOpenIdx((i) => (i === null ? i : Math.max(0, i - 1)))}
                className="rounded-2xl bg-slate-100 py-3 text-2xl font-bold disabled:opacity-30"
                aria-label="Əvvəlki"
              >
                ◀
              </button>
              <button onClick={() => setOpenIdx(null)} className="rounded-2xl bg-rose-100 py-3 text-xl font-bold">
                ✖
              </button>
              <button
                disabled={openIdx === items.length - 1}
                onClick={() => setOpenIdx((i) => (i === null ? i : Math.min(items.length - 1, i + 1)))}
                className="rounded-2xl bg-slate-100 py-3 text-2xl font-bold disabled:opacity-30"
                aria-label="Növbəti"
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
