"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Filter,
  ChevronDown,
  Store,
  TrendingDown,
  Tag,
  ArrowLeft,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Item {
  item_code: number;
  item_name: string;
  unit: string;
  item_group: string;
  item_category: string;
}

interface PriceResult {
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

export default function CariPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Skeleton className="h-9 w-64 bg-slate-800 mb-2" />
        <Skeleton className="h-5 w-full max-w-96 bg-slate-800 mb-8" />
        <Skeleton className="h-12 w-full bg-slate-800 rounded-xl mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <Skeleton className="h-12 bg-slate-800 rounded-xl" />
          <Skeleton className="h-12 bg-slate-800 rounded-xl" />
          <Skeleton className="h-12 bg-slate-800 rounded-xl" />
        </div>
      </div>
    }>
      <CariContent />
    </Suspense>
  );
}

function CariContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [prices, setPrices] = useState<PriceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  // Load categories and states on mount
  useEffect(() => {
    fetch("/api/prices?action=categories")
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []));
    fetch("/api/prices?action=states")
      .then((r) => r.json())
      .then((d) => setStates(d.states || []));
  }, []);

  // Load districts when state changes
  useEffect(() => {
    if (state) {
      fetch(`/api/prices?action=districts&state=${encodeURIComponent(state)}`)
        .then((r) => r.json())
        .then((d) => setDistricts(d.districts || []));
    } else {
      setDistricts([]);
      setDistrict("");
    }
  }, [state]);

  // Search items
  const searchItems = useCallback(() => {
    if (!query && !category) return;
    setLoading(true);
    const params = new URLSearchParams({ action: "search" });
    if (query) params.set("q", query);
    if (category) params.set("category", category);
    fetch(`/api/prices?${params}`)
      .then((r) => r.json())
      .then((d) => {
        setItems(d.items || []);
        setSelectedItem(null);
        setPrices([]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query, category]);

  // Auto-load items when category changes (not on every keystroke)
  useEffect(() => {
    if (category) {
      setLoading(true);
      const params = new URLSearchParams({ action: "search", category });
      if (query) params.set("q", query);
      fetch(`/api/prices?${params}`)
        .then((r) => r.json())
        .then((d) => {
          setItems(d.items || []);
          setSelectedItem(null);
          setPrices([]);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  // Get cheapest prices for selected item
  const loadPrices = (item: Item) => {
    setSelectedItem(item);
    setLoading(true);
    const params = new URLSearchParams({
      action: "cheapest",
      item_code: item.item_code.toString(),
    });
    if (state) params.set("state", state);
    if (district) params.set("district", district);
    fetch(`/api/prices?${params}`)
      .then((r) => r.json())
      .then((d) => {
        setPrices(d.prices || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const avgPrice =
    prices.length > 0
      ? prices.reduce((sum, p) => sum + p.price, 0) / prices.length
      : 0;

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
            Cari Harga Murah
          </motion.h1>
          <p className="text-sm sm:text-base text-slate-400">
            Cari dan bandingkan harga barangan di kedai berhampiran anda
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Search bar */}
        <div className="flex gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Cari barangan... (contoh: ayam, beras)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && searchItems()}
              className="h-auto pl-10 sm:pl-11 pr-3 sm:pr-4 py-3 bg-slate-900 border-white/10 rounded-xl text-sm sm:text-base"
            />
          </div>
          <Button
            onClick={searchItems}
            className="px-4 sm:px-6 py-3 h-auto bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl"
          >
            Cari
          </Button>
        </div>

        {/* Filter toggle */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-3 sm:mb-4 px-2 min-h-[44px]"
        >
          <Filter className="w-4 h-4" />
          Tapis & Filter
          <ChevronDown
            className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
          />
        </Button>

        {/* Filters */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-6"
            >
              {/* Category */}
              <Select
                value={category || "__all__"}
                onValueChange={(val) => {
                  setCategory(val === "__all__" ? "" : val);
                  setSelectedItem(null);
                  setPrices([]);
                }}
              >
                <SelectTrigger className="w-full data-[size=default]:h-auto px-4 py-3 bg-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 border-white/10 rounded-xl shadow-none text-sm sm:text-base">
                  <SelectValue placeholder="Semua Kategori" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/10 rounded-xl">
                  <SelectItem value="__all__">Semua Kategori</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* State */}
              <Select
                value={state || "__all__"}
                onValueChange={(val) => setState(val === "__all__" ? "" : val)}
              >
                <SelectTrigger className="w-full data-[size=default]:h-auto px-4 py-3 bg-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 border-white/10 rounded-xl shadow-none text-sm sm:text-base">
                  <SelectValue placeholder="Semua Negeri" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/10 rounded-xl">
                  <SelectItem value="__all__">Semua Negeri</SelectItem>
                  {states.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* District */}
              <Select
                value={district || "__all__"}
                onValueChange={(val) => setDistrict(val === "__all__" ? "" : val)}
                disabled={!state}
              >
                <SelectTrigger className="w-full data-[size=default]:h-auto px-4 py-3 bg-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 border-white/10 rounded-xl shadow-none text-sm sm:text-base">
                  <SelectValue placeholder="Semua Daerah" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-white/10 rounded-xl">
                  <SelectItem value="__all__">Semua Daerah</SelectItem>
                  {districts.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile: show back to items button when viewing prices */}
        {selectedItem && (
          <div className="lg:hidden mb-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { setSelectedItem(null); setPrices([]); }}
              className="text-sm text-slate-400 hover:text-white px-2 min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke senarai
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Item list — hide on mobile when prices are showing */}
          <div className={`lg:col-span-1 ${selectedItem ? "hidden lg:block" : ""}`}>
            <h3 className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
              {items.length > 0
                ? `${items.length} barangan ditemui`
                : "Pilih kategori atau cari barangan"}
            </h3>
            <div className="space-y-1.5 sm:space-y-2 max-h-[50vh] lg:max-h-[60vh] overflow-y-auto pr-1">
              {items.map((item, index) => (
                <motion.div
                  key={item.item_code}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                >
                  <Button
                    variant="ghost"
                    onClick={() => loadPrices(item)}
                    className={`w-full justify-start text-left h-auto p-3 sm:p-4 rounded-xl border transition-all duration-200 ${
                      selectedItem?.item_code === item.item_code
                        ? "bg-emerald-500/10 border-emerald-500/30 text-white"
                        : "bg-slate-900 border-white/5 hover:border-white/10 text-slate-300 hover:text-white hover:bg-slate-800"
                    }`}
                  >
                    <div>
                      <div className="font-medium text-xs sm:text-sm">{item.item_name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] sm:text-xs text-slate-500">{item.unit}</span>
                        <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                          {item.item_category}
                        </span>
                      </div>
                    </div>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Price results */}
          <div className={`lg:col-span-2 ${!selectedItem ? "hidden lg:block" : ""}`}>
            {loading && (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-3 sm:p-4 rounded-xl bg-slate-900 border border-white/5">
                    <div className="flex items-start justify-between gap-3 sm:gap-4">
                      <div className="flex-1">
                        <Skeleton className="h-5 w-36 sm:w-48 bg-slate-800 mb-2" />
                        <Skeleton className="h-3 w-48 sm:w-64 bg-slate-800 mb-2" />
                        <Skeleton className="h-4 w-24 bg-slate-800" />
                      </div>
                      <Skeleton className="h-7 w-20 bg-slate-800" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && selectedItem && prices.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base sm:text-lg font-bold truncate">{selectedItem.item_name}</h3>
                    <p className="text-xs sm:text-sm text-slate-400">
                      {selectedItem.unit} &middot; {prices.length} kedai ditemui
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <p className="text-[10px] sm:text-xs text-slate-500">Harga purata</p>
                    <p className="text-base sm:text-lg font-bold text-amber-400">
                      RM{avgPrice.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {prices.map((result, index) => {
                    const savings = avgPrice - result.price;
                    const isGoodDeal = savings > 0;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-3 sm:p-4 rounded-xl bg-slate-900 border border-white/5 hover:border-white/10 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                              <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                              <span className="font-semibold text-white text-sm truncate">
                                {result.premise_name}
                              </span>
                              {index === 0 && (
                                <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium flex-shrink-0">
                                  Termurah
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 mt-1 text-[10px] sm:text-xs text-slate-500">
                              <MapPin className="w-3 h-3 flex-shrink-0" />
                              <span className="truncate">{result.address}</span>
                            </div>
                            <div className="flex items-center gap-1.5 sm:gap-2 mt-1.5 flex-wrap">
                              <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                                {result.premise_type}
                              </span>
                              <span className="text-[10px] sm:text-xs text-slate-500">
                                {result.state}, {result.district}
                              </span>
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="text-lg sm:text-xl font-bold text-white">
                              RM{result.price.toFixed(2)}
                            </div>
                            {isGoodDeal && savings > 0.01 && (
                              <div className="flex items-center gap-1 text-[10px] sm:text-xs text-emerald-400 mt-1">
                                <TrendingDown className="w-3 h-3" />
                                Jimat RM{savings.toFixed(2)}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {!loading && selectedItem && prices.length === 0 && (
              <div className="text-center py-12 sm:py-20 text-slate-500">
                <Tag className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 opacity-50" />
                <p className="text-base sm:text-lg font-medium">Tiada harga ditemui</p>
                <p className="text-xs sm:text-sm mt-1">Cuba tukar negeri atau daerah</p>
              </div>
            )}

            {!loading && !selectedItem && (
              <div className="text-center py-12 sm:py-20 text-slate-500">
                <Search className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 opacity-50" />
                <p className="text-base sm:text-lg font-medium">Pilih barangan untuk lihat harga</p>
                <p className="text-xs sm:text-sm mt-1">
                  Cari atau pilih kategori, kemudian pilih barangan
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
