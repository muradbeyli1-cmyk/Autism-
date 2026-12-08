"use client";

import { useMemo } from "react";

const PIECES = ["⭐", "🎉", "✨", "🌟", "🎈", "💛", "🎊"];

export function Confetti({ show }: { show: boolean }) {
  const items = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        delay: (i % 9) * 0.15,
        dur: 2.4 + (i % 5) * 0.4,
        emoji: PIECES[i % PIECES.length],
      })),
    [],
  );
  if (!show) return null;
  return (
    <div aria-hidden>
      {items.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
