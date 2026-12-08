import { NextResponse } from "next/server";
import { and, desc, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { activityLogs } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const profileId = toInt(url.searchParams.get("profileId"));
  if (profileId === null) return badRequest("profileId lazımdır");
  const tzOffset = toInt(url.searchParams.get("tz")) ?? 0; // dəqiqə (JS getTimezoneOffset)

  const since = new Date(Date.now() - 30 * 24 * 3600 * 1000);
  const logs = await db
    .select()
    .from(activityLogs)
    .where(and(eq(activityLogs.profileId, profileId), gte(activityLogs.createdAt, since)))
    .orderBy(desc(activityLogs.createdAt))
    .limit(5000);

  const localDay = (d: Date) => {
    const t = new Date(d.getTime() - tzOffset * 60000);
    return t.toISOString().slice(0, 10);
  };

  // son 7 gün
  const days: { date: string; total: number; words: number; learn: number; game: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(Date.now() - i * 24 * 3600 * 1000);
    days.push({ date: localDay(d), total: 0, words: 0, learn: 0, game: 0 });
  }
  const kinds: Record<string, number> = {};
  const talkWords: Record<string, { label: string; count: number }> = {};
  const learnWords: Record<string, { label: string; count: number }> = {};
  let gameCorrect = 0;
  let gameTotal = 0;
  const wrongWords: Record<string, { label: string; count: number }> = {};

  for (const l of logs) {
    kinds[l.kind] = (kinds[l.kind] ?? 0) + 1;
    const day = days.find((d) => d.date === localDay(l.createdAt));
    if (day) {
      day.total++;
      if (l.kind === "talk") day.words++;
      if (l.kind === "learn") day.learn++;
      if (l.kind === "game") day.game++;
    }
    if (l.kind === "talk" && l.label) {
      talkWords[l.label] = { label: l.label, count: (talkWords[l.label]?.count ?? 0) + 1 };
    }
    if (l.kind === "learn" && l.label) {
      learnWords[l.label] = { label: l.label, count: (learnWords[l.label]?.count ?? 0) + 1 };
    }
    if (l.kind === "game") {
      gameTotal++;
      if (l.correct) gameCorrect++;
      else if (l.label) wrongWords[l.label] = { label: l.label, count: (wrongWords[l.label]?.count ?? 0) + 1 };
    }
  }

  const top = (m: Record<string, { label: string; count: number }>, n = 8) =>
    Object.values(m)
      .sort((a, b) => b.count - a.count)
      .slice(0, n);

  const today = localDay(new Date());
  const todayTotal = logs.filter((l) => localDay(l.createdAt) === today).length;

  return NextResponse.json({
    days,
    kinds,
    todayTotal,
    totalLogs: logs.length,
    game: { correct: gameCorrect, total: gameTotal },
    topTalk: top(talkWords),
    topLearn: top(learnWords),
    needsPractice: top(wrongWords, 6),
    uniqueTalkWords: Object.keys(talkWords).length,
    uniqueLearnWords: Object.keys(learnWords).length,
  });
}
