import { NextRequest, NextResponse } from "next/server";
import {
  searchItems,
  getCheapestPrices,
  getCategories,
  getStates,
  getDistricts,
  getItemsByCategory,
  getPriceTrend,
  getAveragePriceByState,
} from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get("action") || "search";

    switch (action) {
      case "search": {
        const query = searchParams.get("q") || "";
        const category = searchParams.get("category") || undefined;
        const items = searchItems(query, category);
        return NextResponse.json({ items });
      }

      case "cheapest": {
        const itemCode = parseInt(searchParams.get("item_code") || "0");
        if (!itemCode) {
          return NextResponse.json({ error: "item_code required" }, { status: 400 });
        }
        const state = searchParams.get("state") || undefined;
        const district = searchParams.get("district") || undefined;
        const prices = getCheapestPrices(itemCode, state, district);
        return NextResponse.json({ prices });
      }

      case "categories": {
        const categories = getCategories();
        return NextResponse.json({ categories });
      }

      case "states": {
        const states = getStates();
        return NextResponse.json({ states });
      }

      case "districts": {
        const state = searchParams.get("state");
        if (!state) {
          return NextResponse.json({ error: "state required" }, { status: 400 });
        }
        const districts = getDistricts(state);
        return NextResponse.json({ districts });
      }

      case "by_category": {
        const cat = searchParams.get("category");
        if (!cat) {
          return NextResponse.json({ error: "category required" }, { status: 400 });
        }
        const items = getItemsByCategory(cat);
        return NextResponse.json({ items });
      }

      case "trend": {
        const itemCode = parseInt(searchParams.get("item_code") || "0");
        if (!itemCode) {
          return NextResponse.json({ error: "item_code required" }, { status: 400 });
        }
        const trend = getPriceTrend(itemCode);
        return NextResponse.json({ trend });
      }

      case "by_state": {
        const itemCode = parseInt(searchParams.get("item_code") || "0");
        if (!itemCode) {
          return NextResponse.json({ error: "item_code required" }, { status: 400 });
        }
        const byState = getAveragePriceByState(itemCode);
        return NextResponse.json({ byState });
      }

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Prices API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
