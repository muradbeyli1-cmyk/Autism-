import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { customCards } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  const body = await req.json().catch(() => null);
  if (!body) return badRequest("Yanlış sorğu");
  const set: Partial<typeof customCards.$inferInsert> = {};
  if (typeof body.label === "string" && body.label.trim()) set.label = body.label.trim().slice(0, 60);
  if (typeof body.emoji === "string" && body.emoji) set.emoji = body.emoji;
  if (typeof body.category === "string" && body.category) set.category = body.category;
  if (body.imageData !== undefined) set.imageData = typeof body.imageData === "string" ? body.imageData : null;
  if (body.audioData !== undefined) set.audioData = typeof body.audioData === "string" ? body.audioData : null;
  if (Object.keys(set).length === 0) return badRequest("Dəyişiklik yoxdur");
  const [row] = await db.update(customCards).set(set).where(eq(customCards.id, id)).returning();
  return NextResponse.json(row);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  await db.delete(customCards).where(eq(customCards.id, id));
  return NextResponse.json({ ok: true });
}
