import { NextResponse } from "next/server";
import { db } from "@/db";
import { activityLogs } from "@/db/schema";
import { badRequest } from "@/lib/server";

export const dynamic = "force-dynamic";

const KINDS = ["talk", "learn", "game", "schedule", "feeling", "story", "calm", "token"];

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const profileId = Number(body?.profileId);
  if (!body || !Number.isInteger(profileId) || !KINDS.includes(body.kind)) {
    return badRequest("Yanlış sorğu");
  }
  await db.insert(activityLogs).values({
    profileId,
    kind: body.kind,
    itemKey: typeof body.itemKey === "string" ? body.itemKey.slice(0, 80) : "",
    label: typeof body.label === "string" ? body.label.slice(0, 80) : "",
    correct: typeof body.correct === "boolean" ? body.correct : null,
  });
  return NextResponse.json({ ok: true }, { status: 201 });
}
