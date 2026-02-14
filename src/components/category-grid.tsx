"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Drumstick,
  Fish,
  Egg,
  Wheat,
  Apple,
  Carrot,
  Droplets,
  Coffee,
  Cookie,
  ShoppingBasket,
} from "lucide-react";

const categoryIcons: Record<string, React.ElementType> = {
  AYAM: Drumstick,
  DAGING: Drumstick,
  "BAHAN LAUT": Fish,
  "IKAN DARAT": Fish,
  TELUR: Egg,
  BERAS: Wheat,
  TEPUNG: Wheat,
  "BUAH-BUAHAN": Apple,
  "SAYUR-SAYURAN": Carrot,
  "MINYAK DAN LEMAK": Droplets,
  "BAHAN-BAHAN MINUMAN": Coffee,
  GULA: Cookie,
  BISKUT: Cookie,
};

const primaryCategories = [
  "AYAM", "DAGING", "BAHAN LAUT", "TELUR", "BERAS",
  "SAYUR-SAYURAN", "BUAH-BUAHAN", "MINYAK DAN LEMAK",
  "GULA", "IKAN DARAT", "TEPUNG", "BAHAN-BAHAN MINUMAN",
];

interface Props {
  categories: string[];
}

export function CategoryGrid({ categories }: Props) {
  const displayed = primaryCategories.filter((c) => categories.includes(c));
  const others = categories.filter((c) => !primaryCategories.includes(c));

  return (
    <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
      {displayed.map((category, index) => {
        const Icon = categoryIcons[category] || ShoppingBasket;
        return (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
          >
            <Link
              href={`/cari?category=${encodeURIComponent(category)}`}
              className="group flex flex-col items-center gap-2 sm:gap-3 p-3 sm:p-5 rounded-xl bg-slate-900 border border-white/5 hover:border-emerald-500/30 hover:bg-slate-800/80 transition-all duration-200 min-h-[80px] sm:min-h-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors">
                <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-300 group-hover:text-white text-center leading-tight">
                {category.charAt(0) + category.slice(1).toLowerCase()}
              </span>
            </Link>
          </motion.div>
        );
      })}
      {others.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: displayed.length * 0.05, duration: 0.3 }}
        >
          <Link
            href="/cari"
            className="group flex flex-col items-center gap-3 p-5 rounded-xl bg-slate-900 border border-white/5 hover:border-amber-500/30 hover:bg-slate-800/80 transition-all duration-200"
          >
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
              <ShoppingBasket className="w-6 h-6 text-amber-400" />
            </div>
            <span className="text-sm font-medium text-slate-300 group-hover:text-white">
              +{others.length} lagi
            </span>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
