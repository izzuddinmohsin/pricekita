import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "data", "pricekita.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath, { readonly: true });
    db.pragma("cache_size = -64000");
  }
  return db;
}

// Types
export interface Item {
  item_code: number;
  item_name: string;
  unit: string;
  item_group: string;
  item_category: string;
}

export interface Premise {
  premise_code: number;
  premise_name: string;
  address: string;
  premise_type: string;
  state: string;
  district: string;
}

export interface PriceRecord {
  id: number;
  date: string;
  premise_code: number;
  item_code: number;
  price: number;
}

export interface PriceResult {
  price: number;
  premise_name: string;
  address: string;
  premise_type: string;
  item_name: string;
  unit: string;
  date: string;
  state: string;
  district: string;
}

export interface PriceTrend {
  date: string;
  avg_price: number;
  min_price: number;
  max_price: number;
}

// Queries
export function getCategories(): string[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT DISTINCT item_category FROM items WHERE item_category != '' ORDER BY item_category"
    )
    .all() as { item_category: string }[];
  return rows.map((r) => r.item_category);
}

export function getStates(): string[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT DISTINCT state FROM premises WHERE state != '' ORDER BY state"
    )
    .all() as { state: string }[];
  return rows.map((r) => r.state);
}

export function getDistricts(state: string): string[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT DISTINCT district FROM premises WHERE state = ? AND district != '' ORDER BY district"
    )
    .all(state) as { district: string }[];
  return rows.map((r) => r.district);
}

export function searchItems(query: string, category?: string): Item[] {
  const db = getDb();
  let sql = "SELECT * FROM items WHERE 1=1";
  const params: string[] = [];

  if (query) {
    sql += " AND item_name LIKE ?";
    params.push(`%${query}%`);
  }
  if (category) {
    sql += " AND item_category = ?";
    params.push(category);
  }
  sql += " ORDER BY item_name LIMIT 50";

  return db.prepare(sql).all(...params) as Item[];
}

export function getItemsByCategory(category: string): Item[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM items WHERE item_category = ? ORDER BY item_name")
    .all(category) as Item[];
}

export function getCheapestPrices(
  itemCode: number,
  state?: string,
  district?: string
): PriceResult[] {
  const db = getDb();
  let sql = `
    SELECT p.price, p.date, pr.premise_name, pr.address, pr.premise_type, pr.state, pr.district,
           i.item_name, i.unit
    FROM prices p
    JOIN premises pr ON p.premise_code = pr.premise_code
    JOIN items i ON p.item_code = i.item_code
    WHERE p.item_code = ?
      AND p.date = (SELECT MAX(date) FROM prices WHERE item_code = ?)
  `;
  const params: (string | number)[] = [itemCode, itemCode];

  if (state) {
    sql += " AND pr.state = ?";
    params.push(state);
  }
  if (district) {
    sql += " AND pr.district = ?";
    params.push(district);
  }
  sql += " ORDER BY p.price ASC LIMIT 20";

  return db.prepare(sql).all(...params) as PriceResult[];
}

export function getPriceTrend(itemCode: number): PriceTrend[] {
  const db = getDb();
  return db
    .prepare(
      `
    SELECT date, AVG(price) as avg_price, MIN(price) as min_price, MAX(price) as max_price
    FROM prices WHERE item_code = ?
    GROUP BY date ORDER BY date
  `
    )
    .all(itemCode) as PriceTrend[];
}

export function getStats() {
  const db = getDb();
  const totalPrices = db.prepare("SELECT COUNT(*) as c FROM prices").get() as {
    c: number;
  };
  const totalItems = db.prepare("SELECT COUNT(*) as c FROM items").get() as {
    c: number;
  };
  const totalPremises = db
    .prepare("SELECT COUNT(*) as c FROM premises")
    .get() as { c: number };
  const latestDate = db
    .prepare("SELECT MAX(date) as d FROM prices")
    .get() as { d: string };
  return {
    totalPrices: totalPrices.c,
    totalItems: totalItems.c,
    totalPremises: totalPremises.c,
    latestDate: latestDate.d,
  };
}

export function getTopPriceChanges() {
  const db = getDb();
  return db
    .prepare(
      `
    SELECT i.item_name, i.unit, i.item_code,
      AVG(CASE WHEN p.date >= (SELECT MAX(date) FROM prices) THEN p.price END) as latest_avg,
      AVG(CASE WHEN p.date = (
        SELECT DISTINCT date FROM prices ORDER BY date DESC LIMIT 1 OFFSET 3
      ) THEN p.price END) as prev_avg
    FROM prices p
    JOIN items i ON p.item_code = i.item_code
    GROUP BY i.item_code
    HAVING latest_avg IS NOT NULL AND prev_avg IS NOT NULL
    ORDER BY (latest_avg - prev_avg) / prev_avg DESC
    LIMIT 10
  `
    )
    .all() as {
    item_name: string;
    unit: string;
    item_code: number;
    latest_avg: number;
    prev_avg: number;
  }[];
}

export function getAveragePriceByState(itemCode: number) {
  const db = getDb();
  return db
    .prepare(
      `
    SELECT pr.state, AVG(p.price) as avg_price, MIN(p.price) as min_price, MAX(p.price) as max_price, COUNT(*) as count
    FROM prices p
    JOIN premises pr ON p.premise_code = pr.premise_code
    WHERE p.item_code = ? AND p.date = (SELECT MAX(date) FROM prices WHERE item_code = ?)
    GROUP BY pr.state
    ORDER BY avg_price ASC
  `
    )
    .all(itemCode, itemCode) as {
    state: string;
    avg_price: number;
    min_price: number;
    max_price: number;
    count: number;
  }[];
}

export function getCheapestItemsForDistrict(district: string, limit = 20) {
  const db = getDb();
  return db
    .prepare(
      `
    SELECT i.item_name, i.unit, i.item_code, MIN(p.price) as min_price, AVG(p.price) as avg_price
    FROM prices p
    JOIN items i ON p.item_code = i.item_code
    JOIN premises pr ON p.premise_code = pr.premise_code
    WHERE pr.district = ? AND p.date = (SELECT MAX(date) FROM prices)
    GROUP BY i.item_code
    ORDER BY i.item_category, i.item_name
    LIMIT ?
  `
    )
    .all(district, limit) as {
    item_name: string;
    unit: string;
    item_code: number;
    min_price: number;
    avg_price: number;
  }[];
}
