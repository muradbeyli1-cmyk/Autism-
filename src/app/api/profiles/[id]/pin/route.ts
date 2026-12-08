import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { badRequest, toInt } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const id = toInt((await ctx.params).id);
  if (id === null) return badRequest("Yanlış id");
  const body = await req.json().catch(() => null);
  const [row] = await db.select({ pin: profiles.pin }).from(profiles).where(eq(profiles.id, id));
  if (!row) return badRequest("Profil tapılmadı", 404);
  const ok = !!body && typeof body.pin === "string" && body.pin === row.pin;
  return NextResponse.json({ ok }, { status: ok ? 200 : 403 });
}
