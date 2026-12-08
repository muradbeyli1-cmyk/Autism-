import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { scheduleItems } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  const body = await req.json().catch(() => null);
  if (!body) return badRequest("Yanlış sorğu");
  const set: Partial<typeof scheduleItems.$inferInsert> = {};
  if (typeof body.title === "string" && body.title.trim()) set.title = body.title.trim().slice(0, 60);
  if (typeof body.emoji === "string" && body.emoji) set.emoji = body.emoji;
  if (typeof body.time === "string") set.time = body.time.slice(0, 5);
  if (body.doneDate !== undefined) set.doneDate = typeof body.doneDate === "string" && body.doneDate ? body.doneDate : null;
  if (typeof body.position === "number") set.position = body.position;
  if (Object.keys(set).length === 0) return badRequest("Dəyişiklik yoxdur");
  const [row] = await db.update(scheduleItems).set(set).where(eq(scheduleItems.id, id)).returning();
  return NextResponse.json(row);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  await db.delete(scheduleItems).where(eq(scheduleItems.id, id));
  return NextResponse.json({ ok: true });
}
