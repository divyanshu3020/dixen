import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import type { VibeVote } from "@/types/database";

const KEY = "portfolio:vibes";
const ALLOWED_VIBES = ["No vibe", "Meh", "Fire", "Dead", "King"] as const;
const ALLOWED_SET = new Set<string>(ALLOWED_VIBES);

export async function GET() {
  try {
    const hash = await redis.hgetall<Record<string, number | string>>(KEY);
    const now = new Date().toISOString();

    const data: VibeVote[] = ALLOWED_VIBES.map((vibeType) => ({
      id: vibeType,
      vibe_type: vibeType,
      count: Number(hash?.[vibeType] ?? 0) || 0,
      updated_at: now,
    }));

    return NextResponse.json({ data });
  } catch (err) {
    console.error("GET /api/vibes error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { vibe_type?: unknown };
    const vibeType =
      typeof body.vibe_type === "string" ? body.vibe_type.trim() : "";

    if (!ALLOWED_SET.has(vibeType)) {
      return NextResponse.json({ error: "Invalid vibe_type" }, { status: 400 });
    }

    const count = await redis.hincrby(KEY, vibeType, 1);

    const vote: VibeVote = {
      id: vibeType,
      vibe_type: vibeType,
      count,
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json({ data: vote });
  } catch (err) {
    console.error("POST /api/vibes error:", err);
    return NextResponse.json({ error: "Failed to update vibe" }, { status: 500 });
  }
}
