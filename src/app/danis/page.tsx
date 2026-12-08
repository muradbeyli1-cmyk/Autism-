"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Tile } from "@/components/Tile";
import { useProfile } from "@/lib/profile-context";
import { useCustomCards } from "@/lib/use-cards";
import { say } from "@/lib/speech";
import { POS_STYLE, TALK_CATEGORIES, getTalkCards, type Pos } from "@/lib/content";

type Item = {
  key: string;
  label: string;
  emoji: string;
  imageData?: string | null;
  audioData?: string | null;
  pos: Pos;
  phrase?: string;
};

const CORE: Item[] = [
  { key: "core-beli", label: "bəli", emoji: "✅", pos: "social" },
  { key: "core-xeyr", label: "xeyr", emoji: "❌", pos: "social" },
  { key: "core-daha", label: "daha çox", emoji: "➕", pos: "adj" },
  { key: "core-bitdi", label: "bitdi", emoji: "🏁", pos: "adj" },
  { key: "core-komek", label: "kömək", emoji: "🆘", pos: "verb" },
];

export default function TalkPage() {
  const { profile, log } = useProfile();
  const { cards: custom } = useCustomCards(profile?.id);
  const [cat, setCat] = useState("cumleler");
  const [strip, setStrip] = useState<Item[]>([]);
  const [lastKey, setLastKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const speaking = useRef(false);

  const items: Item[] = useMemo(() => {
    const built = getTalkCards(cat).map<Item>((c) => ({
      key: c.id,
      label: c.label,
      emoji: c.emoji,
      pos: c.pos,
      phrase: c.phrase,
    }));
    const mine = custom
      .filter((c) => c.category === cat)
      .map<Item>((c) => ({
        key: `c-${c.id}`,
        label: c.label,
        emoji: c.emoji,
        imageData: c.imageData,
        audioData: c.audioData,
        pos: "noun",
      }));
    return [...built, ...mine];
  }, [cat, custom]);

  if (!profile) return null;
  const rate = profile.settings.voiceRate;

  async function speakStrip(list: Item[]) {
    if (list.length === 0 || speaking.current) return;
    speaking.current = true;
    try {
      let buffer: string[] = [];
      for (const it of list) {
        if (it.audioData) {
          if (buffer.length) {
            await say(buffer.join(" "), { rate });
            buffer = [];
          }
          await say(it.label, { audioData: it.audioData });
        } else {
          buffer.push(it.label);
        }
      }
      if (buffer.length) await say(buffer.join(" "), { rate });
    } finally {
      speaking.current = false;
    }
  }

  function tap(it: Item, fromCore = false) {
    setLastKey(it.key + Date.now());
    log("talk", it.phrase ?? it.label, undefined, it.key);
    if (it.phrase) {
      // Tam cümlə: dərhal səsləndirilir
      setStrip([{ ...it, label: it.phrase }]);
      say(it.phrase, { audioData: it.audioData, rate });
      return;
    }
    setStrip((s) => [...s.slice(-11), it]);
    void fromCore;
    say(it.label, { audioData: it.audioData, rate });
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-black">💬 Danış</h1>

      {/* Cümlə zolağı */}
      <section className="rounded-3xl bg-white p-3 shadow ring-1 ring-slate-200">
        <div className="flex items-stretch gap-2">
          <div
            className="flex min-h-24 flex-1 flex-wrap items-center gap-2 rounded-2xl bg-slate-50 p-2"
            aria-live="polite"
          >
            {strip.length === 0 && (
              <span className="px-2 text-slate-400">Şəkillərə toxun, cümlə burada görünəcək…</span>
            )}
            {strip.map((s, i) => (
              <span
                key={`${s.key}-${i}`}
                className={`flex items-center gap-1 rounded-2xl border-4 ${POS_STYLE[s.pos].border} ${POS_STYLE[s.pos].bg} px-3 py-1 text-lg font-bold`}
              >
                {s.imageData ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.imageData} alt="" className="h-8 w-8 rounded-lg object-cover" />
                ) : (
                  <span className="text-2xl">{s.emoji}</span>
                )}
                {s.label}
              </span>
            ))}
          </div>
          <div className="flex w-28 flex-col gap-2">
            <button
              onClick={() => speakStrip(strip)}
              disabled={strip.length === 0}
              className="flex-1 rounded-2xl bg-indigo-600 text-lg font-black text-white shadow disabled:opacity-40"
            >
              🔊 Danış
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setStrip((s) => s.slice(0, -1))}
                className="flex-1 rounded-xl bg-amber-100 py-2 text-xl"
                aria-label="Sonuncunu sil"
              >
                ⌫
              </button>
              <button
                onClick={() => setStrip([])}
                className="flex-1 rounded-xl bg-rose-100 py-2 text-xl"
                aria-label="Hamısını təmizlə"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Həmişə görünən əsas sözlər */}
      <section className="grid grid-cols-5 gap-2">
        {CORE.map((c) => (
          <Tile key={c.key} emoji={c.emoji} label={c.label} pos={c.pos} compact onClick={() => tap(c, true)} active={lastKey.startsWith(c.key)} />
        ))}
      </section>

      {/* Kateqoriyalar */}
      <nav className="scrollbar-none flex gap-2 overflow-x-auto pb-1" aria-label="Kateqoriyalar">
        {TALK_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`flex shrink-0 items-center gap-2 rounded-2xl px-4 py-3 text-base font-extrabold ${c.color} ${
              cat === c.id ? "ring-4 ring-indigo-500" : "ring-1 ring-slate-200"
            }`}
          >
            <span className="text-2xl">{c.emoji}</span>
            {c.name}
          </button>
        ))}
      </nav>

      <section className="tile-grid">
        {items.map((it) => (
          <Tile
            key={it.key}
            emoji={it.emoji}
            label={it.label}
            imageData={it.imageData}
            pos={it.pos}
            hasVoice={!!it.audioData}
            active={lastKey.startsWith(it.key)}
            onClick={() => tap(it)}
          />
        ))}
        {items.length === 0 && (
          <div className="col-span-full rounded-3xl bg-white p-6 text-center ring-1 ring-slate-200">
            <p className="text-lg font-semibold">Bu kateqoriyada hələ kart yoxdur.</p>
            <Link href="/valideyn" className="mt-2 inline-block font-bold text-indigo-600 underline">
              Valideyn panelində öz kartınızı yaradın →
            </Link>
          </div>
        )}
      </section>

      <section className="rounded-2xl bg-white p-3 ring-1 ring-slate-200">
        <button onClick={() => setShowKey((v) => !v)} className="font-bold text-slate-700">
          🎨 Rəng açarı (Fitzgerald) {showKey ? "▲" : "▼"}
        </button>
        {showKey && (
          <div className="mt-2 flex flex-wrap gap-2">
            {(Object.keys(POS_STYLE) as Pos[]).map((p) => (
              <span
                key={p}
                className={`rounded-xl border-4 ${POS_STYLE[p].border} ${POS_STYLE[p].bg} px-3 py-1 text-sm font-bold`}
              >
                {POS_STYLE[p].name}
              </span>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
