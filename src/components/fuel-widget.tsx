"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Fuel, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface FuelRow {
  date: string;
  ron95: number | null;
  ron97: number | null;
  diesel: number | null;
  series_type: string;
}

const fuelTypes = [
  { key: "ron95" as const, label: "RON 95", iconColor: "text-emerald-400" },
  { key: "ron97" as const, label: "RON 97", iconColor: "text-amber-400" },
  { key: "diesel" as const, label: "Diesel", iconColor: "text-blue-400" },
];

export function FuelWidget() {
  const [data, setData] = useState<FuelRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/fuel")
      .then((r) => r.json())
      .then((d: FuelRow[]) => {
        const levels = (Array.isArray(d) ? d : [])
          .filter((r) => r.series_type === "level")
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setData(levels);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-5 rounded-xl bg-slate-900 border border-white/5">
            <div className="flex items-center justify-between mb-3">
              <Skeleton className="h-5 w-24 bg-slate-800" />
              <Skeleton className="h-4 w-12 bg-slate-800" />
            </div>
            <Skeleton className="h-9 w-28 bg-slate-800 mb-1" />
            <Skeleton className="h-3 w-32 bg-slate-800" />
          </div>
        ))}
      </div>
    );
  }

  const latest = data[0];
  const prev = data[1];

  if (!latest) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {fuelTypes.map(({ key, label, iconColor }, index) => {
        const price = latest[key];
        const prevPrice = prev?.[key];
        const change = price != null && prevPrice != null ? price - prevPrice : 0;

        return (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className="p-5 rounded-xl bg-slate-900 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Fuel className={`w-5 h-5 ${iconColor}`} />
                <span className="font-semibold text-slate-200">{label}</span>
              </div>
              {change > 0 ? (
                <span className="flex items-center gap-1 text-xs text-red-400">
                  <TrendingUp className="w-3 h-3" />
                  +{change.toFixed(2)}
                </span>
              ) : change < 0 ? (
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <TrendingDown className="w-3 h-3" />
                  {change.toFixed(2)}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <Minus className="w-3 h-3" />
                  Sama
                </span>
              )}
            </div>
            <div className="text-3xl font-bold text-white">
              RM{price != null ? price.toFixed(2) : "—"}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              per liter &middot; {latest.date}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
