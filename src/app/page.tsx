"use client";

import Link from "next/link";
import { useProfile } from "@/lib/profile-context";
import { say } from "@/lib/speech";

const HUB = [
  { href: "/danis", title: "Danış", desc: "Şəkillərlə ünsiyyət", emoji: "💬", color: "from-rose-400 to-pink-500" },
  { href: "/ogren", title: "Öyrən", desc: "Söz kartları", emoji: "🃏", color: "from-orange-400 to-amber-500" },
  { href: "/oyunlar", title: "Oyunlar", desc: "Tap, cüt tap, rəng", emoji: "🎮", color: "from-emerald-400 to-teal-500" },
  { href: "/cedvel", title: "Günüm", desc: "Şəkilli cədvəl", emoji: "📅", color: "from-sky-400 to-blue-500" },
  { href: "/hisler", title: "Hisslərim", desc: "Necə hiss edirəm?", emoji: "😊", color: "from-yellow-400 to-orange-400" },
  { href: "/sakit", title: "Sakit künc", desc: "Nəfəs və sakitlik", emoji: "🌿", color: "from-green-400 to-emerald-500" },
  { href: "/hekayeler", title: "Hekayələr", desc: "Nə olacaq?", emoji: "📖", color: "from-purple-400 to-violet-500" },
  { href: "/mukafat", title: "Ulduzlarım", desc: "Mükafat lövhəsi", emoji: "⭐", color: "from-amber-400 to-yellow-500" },
];

const QUICK = [
  { label: "Bəli", say: "Bəli", emoji: "✅", cls: "bg-green-500" },
  { label: "Xeyr", say: "Xeyr", emoji: "❌", cls: "bg-red-500" },
  { label: "Kömək", say: "Mənə kömək et, xahiş edirəm", emoji: "🆘", cls: "bg-orange-500" },
  { label: "Fasilə", say: "Mənə bir az fasilə lazımdır", emoji: "⏸️", cls: "bg-sky-500" },
];

export default function Home() {
  const { profile, log } = useProfile();
  if (!profile) return null;
  const rate = profile.settings.voiceRate;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="anim-float flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-6xl">
              {profile.avatar}
            </div>
            <div>
              <h1 className="text-3xl font-black sm:text-4xl">Salam, {profile.name}! 👋</h1>
              <p className="text-lg text-slate-600">Bu gün nə edək?</p>
            </div>
          </div>
          <Link
            href="/mukafat"
            className="flex items-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 text-xl font-extrabold text-amber-700 ring-1 ring-amber-200"
          >
            ⭐ {profile.tokens}/{profile.tokenGoal}
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK.map((q) => (
            <button
              key={q.label}
              onClick={() => {
                say(q.say, { rate });
                log("talk", q.label);
              }}
              className={`${q.cls} flex items-center justify-center gap-2 rounded-2xl py-4 text-xl font-black text-white shadow active:scale-95`}
            >
              <span className="text-3xl">{q.emoji}</span>
              {q.label}
            </button>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {HUB.map((h) => (
          <Link
            key={h.href}
            href={h.href}
            className={`group flex min-h-40 flex-col items-center justify-center gap-1 rounded-3xl bg-gradient-to-br ${h.color} p-4 text-center text-white shadow-md transition hover:shadow-xl active:scale-95`}
          >
            <span className="text-6xl drop-shadow transition group-hover:scale-110">{h.emoji}</span>
            <span className="text-2xl font-black">{h.title}</span>
            <span className="text-sm font-semibold opacity-90">{h.desc}</span>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/valideyn"
          className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 hover:shadow-md"
        >
          <span className="text-5xl">🔒</span>
          <div>
            <h2 className="text-xl font-extrabold">Valideyn / Müəllim paneli</h2>
            <p className="text-slate-600">Kartlar yaradın, öz səsinizi yazın, irəliləyişi izləyin.</p>
          </div>
        </Link>
        <Link
          href="/haqqinda"
          className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 hover:shadow-md"
        >
          <span className="text-5xl">🌍</span>
          <div>
            <h2 className="text-xl font-extrabold">Metodlar və məsləhətlər</h2>
            <p className="text-slate-600">AAC, PECS, ABA, vizual cədvəl və sosial hekayələr haqqında.</p>
          </div>
        </Link>
      </section>
    </div>
  );
}
