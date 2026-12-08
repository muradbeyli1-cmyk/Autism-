import type { ProfileSettings } from "@/db/schema";

export type Profile = {
  id: number;
  name: string;
  age: number;
  avatar: string;
  level: number;
  tokens: number;
  tokenGoal: number;
  rewardText: string;
  rewardEmoji: string;
  settings: ProfileSettings;
  createdAt: string;
};

export type CustomCard = {
  id: number;
  profileId: number;
  category: string;
  label: string;
  emoji: string;
  imageData: string | null;
  audioData: string | null;
};

export type ScheduleItem = {
  id: number;
  profileId: number;
  title: string;
  emoji: string;
  time: string;
  position: number;
  doneDate: string | null;
  audioData: string | null;
};

export type Stats = {
  days: { date: string; total: number; words: number; learn: number; game: number }[];
  kinds: Record<string, number>;
  todayTotal: number;
  totalLogs: number;
  game: { correct: number; total: number };
  topTalk: { label: string; count: number }[];
  topLearn: { label: string; count: number }[];
  needsPractice: { label: string; count: number }[];
  uniqueTalkWords: number;
  uniqueLearnWords: number;
};

export async function api<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!res.ok) {
    let msg = "Xəta baş verdi";
    try {
      const j = await res.json();
      if (j?.error) msg = j.error;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  return res.json() as Promise<T>;
}

export function todayStr(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export type LogKind = "talk" | "learn" | "game" | "schedule" | "feeling" | "story" | "calm" | "token";

export function sendLog(
  profileId: number,
  kind: LogKind,
  label = "",
  correct?: boolean,
  itemKey = "",
) {
  fetch("/api/logs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profileId, kind, label, itemKey, correct }),
  }).catch(() => {});
}
