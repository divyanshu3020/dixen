import { NextResponse } from "next/server";
import { redis } from "@/lib/redis";

const KEY = "portfolio:likes";

export async function GET() {
  try {
    const likes = (await redis.get<number>(KEY)) ?? 0;
    return NextResponse.json({ likes: Number(likes) || 0 });
  } catch (err) {
    console.error("GET /api/likes error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST() {
  try {
    const likes = await redis.incr(KEY);
    return NextResponse.json({ likes });
  } catch (err) {
    console.error("POST /api/likes error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
