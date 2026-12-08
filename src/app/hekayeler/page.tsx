"use client";

import { useEffect, useState } from "react";
import { Confetti } from "@/components/Confetti";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";
import { STORIES, type Story } from "@/lib/content";

export default function StoriesPage() {
  const { profile, log, sfx } = useProfile();
  const [story, setStory] = useState<Story | null>(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const rate = profile?.settings.voiceRate ?? 0.8;

  const text = story?.steps[step]?.text;
  useEffect(() => {
    if (text && !done) say(text, { rate });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story?.id, step]);

  if (!profile) return null;

  if (!story) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-black">📖 Hekayələr</h1>
        <p className="text-lg text-slate-600">
          Sosial hekayələr yeni və çətin vəziyyətlərdə nə olacağını əvvəlcədən göstərir.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {STORIES.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setStory(s);
                setStep(0);
                setDone(false);
              }}
              className={`flex min-h-44 flex-col items-center justify-center rounded-3xl bg-gradient-to-br ${s.color} p-4 text-center shadow-md active:scale-95`}
            >
              <span className="text-7xl">{s.emoji}</span>
              <span className="mt-2 text-xl font-black">{s.title}</span>
              <span className="text-sm font-semibold text-slate-700">{s.steps.length} addım</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const cur = story.steps[step];
  const last = step === story.steps.length - 1;

  return (
    <div className="space-y-4">
      <Confetti show={done} />
      <button
        onClick={() => setStory(null)}
        className="rounded-full bg-white px-4 py-2 font-bold ring-1 ring-slate-300"
      >
        ◀ Hekayələr
      </button>
      <h1 className="text-2xl font-black">
        {story.emoji} {story.title}
      </h1>

      <div className={`rounded-[2rem] bg-gradient-to-br ${story.color} p-6 text-center shadow-lg`}>
        <div className="mb-2 flex justify-center gap-2" aria-label="Addımlar">
          {story.steps.map((_, i) => (
            <span key={i} className={`h-3 w-3 rounded-full ${i <= step ? "bg-indigo-600" : "bg-white/70"}`} />
          ))}
        </div>
        <div className="anim-float my-4 text-[8rem] leading-none sm:text-[10rem]">{cur.emoji}</div>
        <p className="mx-auto max-w-xl rounded-2xl bg-white/80 p-4 text-2xl font-extrabold leading-snug sm:text-3xl">
          {cur.text}
        </p>
        <button
          onClick={() => say(cur.text, { rate })}
          className="mt-4 rounded-full bg-indigo-600 px-6 py-3 text-xl font-black text-white shadow"
        >
          🔊 Dinlə
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
          className="rounded-2xl bg-white py-4 text-2xl font-black shadow ring-1 ring-slate-200 disabled:opacity-30"
        >
          ◀ Geri
        </button>
        {last ? (
          <button
            onClick={() => {
              if (!done) {
                setDone(true);
                sfx("win");
                log("story", story.title, true, story.id);
                say("Afərin! Hekayə bitdi.", { rate });
                setTimeout(() => setDone(false), 3500);
              }
            }}
            className="rounded-2xl bg-green-500 py-4 text-2xl font-black text-white shadow-lg"
          >
            ✅ Bitdi
          </button>
        ) : (
          <button
            onClick={() => setStep((s) => s + 1)}
            className="rounded-2xl bg-indigo-600 py-4 text-2xl font-black text-white shadow-lg"
          >
            Növbəti ▶
          </button>
        )}
      </div>
    </div>
  );
}
