import { NextResponse } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { badRequest, publicProfile } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(profiles).orderBy(asc(profiles.id));
  return NextResponse.json(rows.map(publicProfile));
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body.name !== "string" || !body.name.trim()) {
    return badRequest("Ad daxil edin");
  }
  const age = Math.min(18, Math.max(1, Number(body.age) || 5));
  const level = Math.min(3, Math.max(1, Number(body.level) || 1));
  const pin = typeof body.pin === "string" && /^\d{4}$/.test(body.pin) ? body.pin : "1234";
  const [row] = await db
    .insert(profiles)
    .values({
      name: body.name.trim().slice(0, 40),
      age,
      level,
      avatar: typeof body.avatar === "string" && body.avatar ? body.avatar : "🦊",
      pin,
    })
    .returning();
  return NextResponse.json(publicProfile(row), { status: 201 });
}
