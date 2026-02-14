import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "data", "fuelprice.json");
    const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    return NextResponse.json(data);
  } catch (error) {
    console.error("Fuel API error:", error);
    return NextResponse.json({ error: "Failed to load fuel prices" }, { status: 500 });
  }
}
