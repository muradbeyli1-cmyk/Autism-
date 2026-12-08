"use client";

import { POS_STYLE, type Pos } from "@/lib/content";

type Props = {
  emoji: string;
  label: string;
  imageData?: string | null;
  pos?: Pos;
  onClick?: () => void;
  active?: boolean;
  hasVoice?: boolean;
  compact?: boolean;
  colorClass?: string;
};

export function Tile({ emoji, label, imageData, pos = "misc", onClick, active, hasVoice, compact, colorClass }: Props) {
  const st = POS_STYLE[pos];
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative flex flex-col items-center justify-center gap-1 rounded-3xl border-[5px] ${st.border} ${
        colorClass ?? st.bg
      } p-2 text-center shadow-sm transition active:scale-95 hover:shadow-md ${
        compact ? "min-h-24" : "min-h-32 sm:min-h-36"
      } ${active ? "anim-pop ring-4 ring-indigo-400" : ""}`}
    >
      {imageData ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageData} alt={label} className={`${compact ? "h-12 w-12" : "h-16 w-16 sm:h-20 sm:w-20"} rounded-2xl object-cover`} />
      ) : (
        <span className={`tile-emoji ${compact ? "text-4xl" : "text-5xl sm:text-6xl"} leading-none`}>{emoji}</span>
      )}
      <span className={`${compact ? "text-sm" : "text-base sm:text-lg"} font-bold leading-tight text-slate-800`}>{label}</span>
      {hasVoice && (
        <span className="absolute right-2 top-2 text-sm" title="Valideyn səsi">
          🎙️
        </span>
      )}
    </button>
  );
}
