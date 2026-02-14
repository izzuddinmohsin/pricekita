"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Search, TrendingDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  stats: {
    totalPrices: number;
    totalItems: number;
    totalPremises: number;
    latestDate: string;
  };
}

export function HeroSection({ stats }: Props) {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />
      <div className="absolute top-20 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-amber-500/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-10 sm:pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6"
          >
            <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Data terkini: {stats.latestDate}
          </motion.div>

          {/* Main heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 sm:mb-6">
            <span className="gradient-text">Cari Harga Murah</span>
            <br />
            <span className="text-slate-200">Di Kawasan Anda</span>
          </h1>

          <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto mb-8 sm:mb-10 px-2">
            Bandingkan harga barangan di{" "}
            <span className="text-emerald-400 font-semibold">
              {stats.totalPremises.toLocaleString()}+ kedai
            </span>{" "}
            seluruh Malaysia dengan data rasmi kerajaan
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <Button asChild size="lg" className="group w-full sm:w-auto h-auto px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold rounded-xl transition-all duration-300 glow-emerald hover:scale-105">
              <Link href="/cari">
                <Search className="w-5 h-5" />
                Mula Cari Harga
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-auto px-8 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border-slate-700">
              <Link href="/dashboard">
                Lihat Dashboard
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
