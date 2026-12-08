import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { customCards } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const profileId = toInt(new URL(req.url).searchParams.get("profileId"));
  if (profileId === null) return badRequest("profileId lazımdır");
  const rows = await db
    .select()
    .from(customCards)
    .where(eq(customCards.profileId, profileId))
    .orderBy(asc(customCards.id));
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.label !== "string" || !body.label.trim()) return badRequest("Söz daxil edin");
  const profileId = Number(body.profileId);
  if (!Number.isInteger(profileId)) return badRequest("profileId lazımdır");
  const [row] = await db
    .insert(customCards)
    .values({
      profileId,
      label: body.label.trim().slice(0, 60),
      emoji: typeof body.emoji === "string" && body.emoji ? body.emoji : "⭐",
      category: typeof body.category === "string" && body.category ? body.category : "menim",
      imageData: typeof body.imageData === "string" ? body.imageData : null,
      audioData: typeof body.audioData === "string" ? body.audioData : null,
    })
    .returning();
  return NextResponse.json(row, { status: 201 });
}
