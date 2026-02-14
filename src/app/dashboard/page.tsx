"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface TopChange {
  item_name: string;
  unit: string;
  item_code: number;
  latest_avg: number;
  prev_avg: number;
}

interface TrendData {
  date: string;
  avg_price: number;
  min_price: number;
  max_price: number;
}

interface StatePrice {
  state: string;
  avg_price: number;
  min_price: number;
  max_price: number;
  count: number;
}

export default function DashboardPage() {
  const [topChanges, setTopChanges] = useState<TopChange[]>([]);
  const [loading, setLoading] = useState(true);
  const [trendItem, setTrendItem] = useState<number | null>(null);
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  const [stateData, setStateData] = useState<StatePrice[]>([]);
  const [trendLoading, setTrendLoading] = useState(false);
  const [stats, setStats] = useState<{
    totalPrices: number;
    totalItems: number;
    totalPremises: number;
    latestDate: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((d) => {
        setTopChanges(d.topChanges || []);
        setStats(d.stats || null);
        setLoading(false);

        // Auto-load trend for first item
        if (d.topChanges?.length > 0) {
          loadTrend(d.topChanges[0].item_code);
        }
      })
      .catch(() => setLoading(false));
  }, []);

  const loadTrend = (itemCode: number) => {
    setTrendItem(itemCode);
    setTrendLoading(true);

    Promise.all([
      fetch(`/api/prices?action=trend&item_code=${itemCode}`).then((r) =>
        r.json()
      ),
      fetch(`/api/prices?action=by_state&item_code=${itemCode}`).then((r) =>
        r.json()
      ),
    ])
      .then(([trendRes, stateRes]) => {
        setTrendData(trendRes.trend || []);
        setStateData(stateRes.byState || []);
        setTrendLoading(false);
      })
      .catch(() => setTrendLoading(false));
  };

  const selectedItemName = topChanges.find(
    (i) => i.item_code === trendItem
  )?.item_name;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        <Skeleton className="h-8 sm:h-9 w-48 sm:w-56 bg-slate-800 mb-2" />
        <Skeleton className="h-5 w-full max-w-80 bg-slate-800 mb-6 sm:mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-20 min-w-[200px] lg:min-w-0 bg-slate-800 rounded-xl" />
            ))}
          </div>
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Skeleton className="h-64 sm:h-80 bg-slate-800 rounded-xl" />
            <Skeleton className="h-56 sm:h-72 bg-slate-800 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-b from-emerald-500/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4 sm:pb-6">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2"
          >
            Dashboard Harga
          </motion.h1>
          <p className="text-sm sm:text-base text-slate-400">
            Analisis dan trend harga barangan di seluruh Malaysia
            {stats && (
              <span className="text-slate-500">
                {" "}
                &middot; Data sehingga {stats.latestDate}
              </span>
            )}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Top price changes — horizontal scroll on mobile */}
          <div className="lg:col-span-1">
            <h3 className="flex items-center gap-2 text-base sm:text-lg font-bold mb-3 sm:mb-4">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
              Barangan Harga Naik
            </h3>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 snap-x snap-mandatory lg:snap-none">
              {topChanges.map((item, index) => {
                const changePercent =
                  item.prev_avg > 0
                    ? ((item.latest_avg - item.prev_avg) / item.prev_avg) * 100
                    : 0;
                const isUp = changePercent > 0;
                return (
                  <motion.div
                    key={item.item_code}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="snap-start min-w-[220px] lg:min-w-0"
                  >
                    <Button
                      variant="ghost"
                      onClick={() => loadTrend(item.item_code)}
                      className={`w-full justify-start text-left h-auto p-3 sm:p-4 rounded-xl border transition-all duration-200 ${
                        trendItem === item.item_code
                          ? "bg-emerald-500/10 border-emerald-500/30"
                          : "bg-slate-900 border-white/5 hover:border-white/10 hover:bg-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-xs sm:text-sm text-white truncate">
                            {item.item_name}
                          </p>
                          <p className="text-[10px] sm:text-xs text-slate-500">{item.unit}</p>
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          <p className="font-bold text-sm sm:text-base text-white">
                            RM{item.latest_avg.toFixed(2)}
                          </p>
                          <div
                            className={`flex items-center gap-0.5 text-[10px] sm:text-xs ${
                              isUp ? "text-red-400" : "text-emerald-400"
                            }`}
                          >
                            {isUp ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ArrowDownRight className="w-3 h-3" />
                            )}
                            {Math.abs(changePercent).toFixed(1)}%
                          </div>
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Charts */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Price trend chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-4 sm:p-6 rounded-xl bg-slate-900 border border-white/5"
            >
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div>
                  <h3 className="font-bold text-white text-sm sm:text-base">Trend Harga</h3>
                  <p className="text-xs sm:text-sm text-slate-400">
                    {selectedItemName || "Pilih barangan"}
                  </p>
                </div>
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
              </div>

              {trendLoading ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full bg-slate-800" />
                  <Skeleton className="h-48 sm:h-56 w-full bg-slate-800 rounded-lg" />
                  <Skeleton className="h-4 w-3/4 bg-slate-800" />
                </div>
              ) : trendData.length > 0 ? (
                <div className="w-full">
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={trendData} margin={{ left: 0, right: 10, top: 5, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis
                          dataKey="date"
                          stroke="#64748b"
                          fontSize={11}
                          tickFormatter={(v) => v.slice(5)}
                        />
                        <YAxis stroke="#64748b" fontSize={10} width={40} tickFormatter={(v) => `${v}`} />
                        <Tooltip
                          contentStyle={{
                            background: "#1e293b",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "8px",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                          formatter={(value) => [
                            `RM${Number(value).toFixed(2)}`,
                            "",
                          ]}
                        />
                        <Line
                          type="monotone"
                          dataKey="avg_price"
                          stroke="#10B981"
                          strokeWidth={2}
                          dot={{ fill: "#10B981", r: 3 }}
                          name="Harga Purata"
                        />
                        <Line
                          type="monotone"
                          dataKey="min_price"
                          stroke="#3b82f6"
                          strokeWidth={1}
                          strokeDasharray="4 4"
                          dot={false}
                          name="Harga Minimum"
                        />
                        <Line
                          type="monotone"
                          dataKey="max_price"
                          stroke="#ef4444"
                          strokeWidth={1}
                          strokeDasharray="4 4"
                          dot={false}
                          name="Harga Maksimum"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex items-center justify-center h-48 sm:h-64 text-slate-500 text-sm">
                  Pilih barangan untuk lihat trend
                </div>
              )}
            </motion.div>

            {/* State comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-4 sm:p-6 rounded-xl bg-slate-900 border border-white/5"
            >
              <div className="mb-3 sm:mb-4">
                <h3 className="font-bold text-white text-sm sm:text-base">
                  Perbandingan Mengikut Negeri
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  Harga purata {selectedItemName || "—"} mengikut negeri
                </p>
              </div>

              {stateData.length > 0 ? (
                <div className="w-full">
                    <ResponsiveContainer width="100%" height={Math.max(300, stateData.length * 28)}>
                      <BarChart
                        data={stateData.map((s) => ({
                          ...s,
                          state: s.state
                            .replace("W.P. ", "")
                            .replace("Negeri Sembilan", "N. Sembilan")
                            .replace("Pulau Pinang", "P. Pinang"),
                        }))}
                        layout="vertical"
                        margin={{ left: 0, right: 10, top: 0, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke="#1e293b"
                          horizontal={false}
                        />
                        <XAxis type="number" stroke="#64748b" fontSize={10} tickFormatter={(v) => `RM${v}`} />
                        <YAxis
                          type="category"
                          dataKey="state"
                          stroke="#94a3b8"
                          fontSize={10}
                          width={90}
                          tick={{ fill: "#94a3b8" }}
                        />
                        <Tooltip
                          contentStyle={{
                            background: "#1e293b",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "8px",
                            color: "#f8fafc",
                            fontSize: "12px",
                          }}
                          formatter={(value) => [
                            `RM${Number(value).toFixed(2)}`,
                            "Purata",
                          ]}
                        />
                        <Bar dataKey="avg_price" radius={[0, 4, 4, 0]}>
                          {stateData.map((_, index) => (
                            <Cell
                              key={index}
                              fill={index === 0 ? "#10B981" : "#334155"}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex items-center justify-center h-36 sm:h-48 text-slate-500 text-sm">
                  Pilih barangan untuk lihat perbandingan
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
