import { NextResponse } from "next/server";
import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { scheduleItems } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const profileId = toInt(new URL(req.url).searchParams.get("profileId"));
  if (profileId === null) return badRequest("profileId lazımdır");
  const rows = await db
    .select()
    .from(scheduleItems)
    .where(eq(scheduleItems.profileId, profileId))
    .orderBy(asc(scheduleItems.position), asc(scheduleItems.id));
  return NextResponse.json(rows);
}

type NewItem = { title?: unknown; emoji?: unknown; time?: unknown; audioData?: unknown };

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const profileId = Number(body?.profileId);
  if (!body || !Number.isInteger(profileId)) return badRequest("profileId lazımdır");
  const list: NewItem[] = Array.isArray(body.items) ? body.items : [body];
  const clean = list.filter((i) => typeof i.title === "string" && (i.title as string).trim());
  if (clean.length === 0) return badRequest("Ad daxil edin");

  const [{ max }] = await db
    .select({ max: sql<number>`COALESCE(MAX(${scheduleItems.position}), 0)` })
    .from(scheduleItems)
    .where(eq(scheduleItems.profileId, profileId));

  const rows = await db
    .insert(scheduleItems)
    .values(
      clean.map((i, idx) => ({
        profileId,
        title: (i.title as string).trim().slice(0, 60),
        emoji: typeof i.emoji === "string" && i.emoji ? i.emoji : "⭐",
        time: typeof i.time === "string" ? i.time.slice(0, 5) : "",
        audioData: typeof i.audioData === "string" ? i.audioData : null,
        position: Number(max) + idx + 1,
      })),
    )
    .returning();
  return NextResponse.json(rows, { status: 201 });
}

export async function DELETE(req: Request) {
  const profileId = toInt(new URL(req.url).searchParams.get("profileId"));
  if (profileId === null) return badRequest("profileId lazımdır");
  await db.delete(scheduleItems).where(eq(scheduleItems.profileId, profileId));
  return NextResponse.json({ ok: true });
}
