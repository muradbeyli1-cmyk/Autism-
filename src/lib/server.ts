import { NextResponse } from "next/server";
import type { profiles } from "@/db/schema";

export type ProfileRow = typeof profiles.$inferSelect;

export function publicProfile(p: ProfileRow) {
  // PIN heç vaxt klientə göndərilmir
  const { pin, ...rest } = p;
  void pin;
  return rest;
}

export function badRequest(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function toInt(v: string | null | undefined): number | null {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isInteger(n) ? n : null;
}
