import { getStats, getCategories } from "@/lib/db";
import { HeroSection } from "@/components/hero-section";
import { CategoryGrid } from "@/components/category-grid";
import { FuelWidget } from "@/components/fuel-widget";
import { StatsBar } from "@/components/stats-bar";
import { FadeIn } from "@/components/page-transition";
import Link from "next/link";

export default function HomePage() {
  const stats = getStats();
  const categories = getCategories();

  return (
    <div className="min-h-screen">
      <HeroSection stats={stats} />
      <StatsBar stats={stats} />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <FadeIn delay={0.2}>
          <h2 className="text-xl sm:text-2xl font-bold mb-1 sm:mb-2">Kategori Barangan</h2>
          <p className="text-sm sm:text-base text-slate-400 mb-6 sm:mb-8">Pilih kategori untuk mula cari harga murah</p>
        </FadeIn>
        <CategoryGrid categories={categories} />
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <FadeIn delay={0.3}>
          <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Harga Minyak Terkini</h2>
        </FadeIn>
        <FuelWidget />
      </section>
      <footer className="border-t border-white/5 py-6 sm:py-8 mt-8 sm:mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-xs sm:text-sm">
          <p>
            Data 100% daripada{" "}
            <Link href="https://data.gov.my" target="_blank" className="text-amber-400/70 hover:text-amber-400 transition-colors">
              data.gov.my
            </Link>
            {" "}&middot; PriceCatcher, Kerajaan Malaysia
          </p>
          <p className="mt-1">
            Dibina oleh{" "}
            <Link href="https://github.com/izzuddinmohsin" target="_blank" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Izzuddin Mohsin
            </Link>
            {" "}untuk{" "}
            <Link href="https://krackeddevs.com/events/krackathon-q1-2026" target="_blank" className="text-white/70 hover:text-amber-400 transition-colors">
              Krackathon Q1 2026
            </Link>
            {" "}&middot;{" "}
            <Link href="/tentang" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Tentang PriceKita
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
