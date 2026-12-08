"use client";

import { useState } from "react";
import Link from "next/link";
import { Confetti } from "@/components/Confetti";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";

export default function RewardPage() {
  const { profile, patchProfile, log, sfx } = useProfile();
  const [party, setParty] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!profile) return null;

  const { tokens, tokenGoal } = profile;
  const complete = tokens >= tokenGoal;
  const rate = profile.settings.voiceRate;

  async function add(delta: number) {
    if (!profile || busy) return;
    setBusy(true);
    try {
      const updated = await patchProfile(profile.id, { tokenDelta: delta });
      if (delta > 0) {
        log("token", "Ulduz qazandı", true);
        if (updated.tokens >= updated.tokenGoal) {
          sfx("win");
          setParty(true);
          say(`Afərin! Sən bütün ulduzları topladın. Mükafat: ${updated.rewardText}`, { rate });
          setTimeout(() => setParty(false), 4000);
        } else {
          sfx("ok");
          say("Afərin!", { rate });
        }
      }
    } finally {
      setBusy(false);
    }
  }

  async function claim() {
    if (!profile) return;
    await patchProfile(profile.id, { tokens: 0 });
    log("token", `Mükafat alındı: ${profile.rewardText}`, true);
    say("Mükafatdan ləzzət al!", { rate });
  }

  return (
    <div className="space-y-5">
      <Confetti show={party} />
      <h1 className="text-3xl font-black">⭐ Ulduzlarım</h1>

      <section className="rounded-3xl bg-white p-5 text-center shadow ring-1 ring-slate-200">
        <p className="text-lg font-semibold text-slate-600">
          {tokenGoal} ulduz topla və mükafatını qazan!
        </p>
        <div className="my-5 flex flex-wrap justify-center gap-3">
          {Array.from({ length: tokenGoal }, (_, i) => (
            <span
              key={i}
              className={`flex h-20 w-20 items-center justify-center rounded-full border-4 text-5xl transition ${
                i < tokens ? "anim-pop border-amber-400 bg-amber-100" : "border-dashed border-slate-300 bg-slate-50 grayscale opacity-60"
              }`}
            >
              ⭐
            </span>
          ))}
        </div>

        <div className="mx-auto flex max-w-md items-center gap-4 rounded-3xl bg-indigo-50 p-4 ring-2 ring-indigo-200">
          <span className={`text-6xl ${complete ? "anim-float" : "opacity-60"}`}>{profile.rewardEmoji}</span>
          <div className="text-left">
            <div className="text-sm font-bold uppercase text-indigo-500">Mükafat</div>
            <div className="text-xl font-extrabold">{profile.rewardText}</div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {complete ? (
            <button onClick={claim} className="rounded-2xl bg-green-500 px-8 py-4 text-2xl font-black text-white shadow-lg">
              🎁 Mükafatı aldım
            </button>
          ) : (
            <button
              onClick={() => add(1)}
              disabled={busy}
              className="rounded-2xl bg-amber-400 px-8 py-4 text-2xl font-black text-amber-950 shadow-lg active:scale-95"
            >
              ⭐ Ulduz əlavə et
            </button>
          )}
          {tokens > 0 && !complete && (
            <button onClick={() => add(-1)} className="rounded-2xl bg-white px-4 py-4 font-bold ring-1 ring-slate-300">
              − Geri al
            </button>
          )}
        </div>
      </section>

      <p className="rounded-2xl bg-white p-4 text-slate-600 ring-1 ring-slate-200">
        💡 Ulduz sistemi (token iqtisadiyyatı) ABA metodunda istənilən davranışı gücləndirmək üçün istifadə olunur.
        Mükafatı və ulduz sayını <Link href="/valideyn" className="font-bold text-indigo-600 underline">Valideyn panelində</Link> dəyişə bilərsiniz.
      </p>
    </div>
  );
}
