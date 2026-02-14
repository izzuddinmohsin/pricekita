import { NextRequest, NextResponse } from "next/server";
import { getAIBudgetAdvice } from "@/lib/ai";
import { getCheapestItemsForDistrict } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { budget, familySize, district, message, history } = body;

    if (!budget || !familySize || !district) {
      return NextResponse.json(
        { error: "budget, familySize, and district are required" },
        { status: 400 }
      );
    }

    const cheapestItems = getCheapestItemsForDistrict(district, 20);

    const advice = await getAIBudgetAdvice(
      budget,
      familySize,
      district,
      cheapestItems,
      message,
      history
    );

    return NextResponse.json({ advice, items: cheapestItems });
  } catch (error) {
    console.error("AI Budget API error:", error);
    return NextResponse.json(
      {
        advice:
          "Maaf, perkhidmatan AI sedang tidak tersedia. Tip: Bandingkan harga di beberapa kedai sebelum membeli dan beli barang keperluan asas dahulu.",
      },
      { status: 200 }
    );
  }
}
