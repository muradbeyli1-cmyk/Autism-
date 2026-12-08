import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { profiles, type ProfileSettings } from "@/db/schema";
import { badRequest, publicProfile, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  const body = await req.json().catch(() => null);
  if (!body) return badRequest("Yanlış sorğu");

  const [current] = await db.select().from(profiles).where(eq(profiles.id, id));
  if (!current) return badRequest("Profil tapılmadı", 404);

  const set: Partial<typeof profiles.$inferInsert> = {};
  if (typeof body.name === "string" && body.name.trim()) set.name = body.name.trim().slice(0, 40);
  if (body.age !== undefined) set.age = Math.min(18, Math.max(1, Number(body.age) || current.age));
  if (body.level !== undefined) set.level = Math.min(3, Math.max(1, Number(body.level) || current.level));
  if (typeof body.avatar === "string" && body.avatar) set.avatar = body.avatar;
  if (typeof body.rewardText === "string") set.rewardText = body.rewardText.slice(0, 80);
  if (typeof body.rewardEmoji === "string" && body.rewardEmoji) set.rewardEmoji = body.rewardEmoji;
  if (body.tokenGoal !== undefined) {
    set.tokenGoal = Math.min(15, Math.max(1, Number(body.tokenGoal) || current.tokenGoal));
  }
  if (typeof body.pin === "string" && /^\d{4}$/.test(body.pin)) {
    if (body.currentPin !== current.pin) return badRequest("Cari PIN səhvdir", 403);
    set.pin = body.pin;
  }
  if (body.settings && typeof body.settings === "object") {
    const s = body.settings as Partial<ProfileSettings>;
    const merged: ProfileSettings = {
      ...current.settings,
      ...(typeof s.voiceRate === "number" ? { voiceRate: Math.min(1.2, Math.max(0.5, s.voiceRate)) } : {}),
      ...(s.tileSize === "normal" || s.tileSize === "large" ? { tileSize: s.tileSize } : {}),
      ...(typeof s.calmMode === "boolean" ? { calmMode: s.calmMode } : {}),
      ...(typeof s.soundEffects === "boolean" ? { soundEffects: s.soundEffects } : {}),
    };
    set.settings = merged;
  }

  // token əməliyyatları
  if (body.tokenDelta !== undefined) {
    const delta = Number(body.tokenDelta) || 0;
    const [row] = await db
      .update(profiles)
      .set({ ...set, tokens: sql`GREATEST(0, LEAST(${profiles.tokenGoal}, ${profiles.tokens} + ${delta}))` })
      .where(eq(profiles.id, id))
      .returning();
    return NextResponse.json(publicProfile(row));
  }
  if (body.tokens !== undefined) set.tokens = Math.max(0, Number(body.tokens) || 0);

  if (Object.keys(set).length === 0) return NextResponse.json(publicProfile(current));
  const [row] = await db.update(profiles).set(set).where(eq(profiles.id, id)).returning();
  return NextResponse.json(publicProfile(row));
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  await db.delete(profiles).where(eq(profiles.id, id));
  return NextResponse.json({ ok: true });
}
