"use client";

import { motion } from "framer-motion";
import { Database, Store, Package, Calendar } from "lucide-react";

interface Props {
  stats: {
    totalPrices: number;
    totalItems: number;
    totalPremises: number;
    latestDate: string;
  };
}

const statItems = [
  { key: "totalPrices", label: "Rekod Harga", icon: Database, format: (v: number) => v.toLocaleString() + "+" },
  { key: "totalPremises", label: "Kedai", icon: Store, format: (v: number) => v.toLocaleString() + "+" },
  { key: "totalItems", label: "Barangan", icon: Package, format: (v: number) => v.toLocaleString() + "+" },
] as const;

export function StatsBar({ stats }: Props) {
  return (
    <div className="border-y border-white/5 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {statItems.map((item, index) => {
            const Icon = item.icon;
            const value = stats[item.key];
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-1">
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                  <span className="text-lg sm:text-3xl font-bold text-white">
                    {item.format(value)}
                  </span>
                </div>
                <p className="text-[10px] sm:text-sm text-slate-400">{item.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
