import { NextResponse } from "next/server";
import { getStats, getTopPriceChanges } from "@/lib/db";

export async function GET() {
  try {
    const stats = getStats();
    const topChanges = getTopPriceChanges();
    return NextResponse.json({ stats, topChanges });
  } catch (error) {
    console.error("Stats API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
