import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import type { GuestbookEntry } from "@/types/database";

const KEY = "portfolio:guestbook";
const MAX_ENTRIES = 100;
const MAX_NAME_LEN = 60;
const MAX_MESSAGE_LEN = 300;

export async function GET() {
  try {
    const raw = await redis.lrange<GuestbookEntry | string>(
      KEY,
      0,
      MAX_ENTRIES - 1
    );

    const data: GuestbookEntry[] = (raw ?? []).map((item) =>
      typeof item === "string" ? (JSON.parse(item) as GuestbookEntry) : item
    );

    return NextResponse.json({ data });
  } catch (err) {
    console.error("GET /api/guestbook error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: unknown;
      message?: unknown;
    };

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || name.length > MAX_NAME_LEN) {
      return NextResponse.json(
        { error: `Name is required (max ${MAX_NAME_LEN} chars)` },
        { status: 400 }
      );
    }

    if (!message || message.length > MAX_MESSAGE_LEN) {
      return NextResponse.json(
        { error: `Message is required (max ${MAX_MESSAGE_LEN} chars)` },
        { status: 400 }
      );
    }

    const entry: GuestbookEntry = {
      id: crypto.randomUUID(),
      name,
      message,
      created_at: new Date().toISOString(),
      liked: false,
    };

    await redis.lpush(KEY, JSON.stringify(entry));
    await redis.ltrim(KEY, 0, MAX_ENTRIES - 1);

    return NextResponse.json({ data: entry }, { status: 201 });
  } catch (err) {
    console.error("POST /api/guestbook error:", err);
    return NextResponse.json({ error: "Failed to post entry" }, { status: 500 });
  }
}
