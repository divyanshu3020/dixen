import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import type { SprayWall } from "@/types/database";

const KEY = "portfolio:spray_walls";
const MAX_SNAPSHOTS = 60;
const MAX_DATA_URL_LEN = 500_000;

export async function GET() {
  try {
    const raw = await redis.lrange<SprayWall | string>(
      KEY,
      0,
      MAX_SNAPSHOTS - 1
    );

    const data: SprayWall[] = (raw ?? []).map((item) =>
      typeof item === "string" ? (JSON.parse(item) as SprayWall) : item
    );

    return NextResponse.json({ data });
  } catch (err) {
    console.error("GET /api/spray error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { canvas_data?: unknown };
    const canvasData =
      typeof body.canvas_data === "string" ? body.canvas_data : "";

    if (
      !canvasData ||
      !canvasData.startsWith("data:image/") ||
      canvasData.length > MAX_DATA_URL_LEN
    ) {
      return NextResponse.json(
        { error: "Valid canvas_data image is required" },
        { status: 400 }
      );
    }

    const snapshot: SprayWall = {
      id: crypto.randomUUID(),
      canvas_data: canvasData,
      created_at: new Date().toISOString(),
    };

    await redis.lpush(KEY, JSON.stringify(snapshot));
    await redis.ltrim(KEY, 0, MAX_SNAPSHOTS - 1);

    return NextResponse.json({ data: snapshot }, { status: 201 });
  } catch (err) {
    console.error("POST /api/spray error:", err);
    return NextResponse.json(
      { error: "Failed to save spray wall" },
      { status: 500 }
    );
  }
}
