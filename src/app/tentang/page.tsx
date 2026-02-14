"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Database,
  Globe,
  Users,
  Bot,
  Search,
  BarChart3,
  Shield,
  Heart,
  ExternalLink,
  Code,
  Server,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const features = [
  {
    icon: Search,
    title: "Cari Harga Murah",
    desc: "Bandingkan harga barangan di kedai berhampiran anda dengan data terkini.",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Dashboard Analitik",
    desc: "Lihat trend harga, perbandingan negeri, dan barangan paling banyak naik harga.",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Bot,
    title: "Penasihat Bajet AI",
    desc: "Dapatkan cadangan menu mingguan jimat berdasarkan harga sebenar di kawasan anda.",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-400",
  },
];

const techStack = [
  { name: "Next.js 16", desc: "React framework" },
  { name: "TypeScript", desc: "Type safety" },
  { name: "Tailwind CSS v4", desc: "Styling" },
  { name: "shadcn/ui", desc: "Komponen UI" },
  { name: "SQLite", desc: "Pangkalan data" },
  { name: "Recharts", desc: "Carta & graf" },
  { name: "Framer Motion", desc: "Animasi" },
  { name: "Gemini Flash 2.0", desc: "AI chat" },
];

export default function TentangPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-amber-500/5 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-10 sm:pb-16 text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <Link
              href="https://krackeddevs.com/events/krackathon-q1-2026"
              target="_blank"
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6 hover:bg-emerald-500/20 transition-colors"
            >
              <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Krackathon Q1 2026
              <ExternalLink className="w-3 h-3" />
            </Link>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight mb-4 sm:mb-6">
              <span className="gradient-text">Tentang</span>{" "}
              <span className="text-slate-200">PriceKita</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto px-2">
              Menjadikan data harga kerajaan lebih berguna untuk rakyat Malaysia.
              <br className="hidden sm:block" />
              <span className="text-emerald-400 font-semibold">Jimat belanja, hidup senang.</span>
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12 sm:space-y-16">
        {/* Problem & Solution */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                <Globe className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Masalah</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Setiap hari, jutaan rakyat Malaysia berhadapan dengan kos sara hidup yang semakin meningkat.
                Harga ayam, telur, minyak masak, beras — semuanya naik. Tetapi tiada cara mudah untuk
                mengetahui kedai mana yang menjual paling murah berhampiran anda.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-emerald-500/20">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">Penyelesaian</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="text-emerald-400 font-semibold">PriceKita</span> mengubah data pengawasan
                harga kerajaan (732,000+ rekod) menjadi aplikasi intuitif yang membantu rakyat Malaysia
                mencari harga barang runcit paling murah, membandingkan harga, dan mendapatkan cadangan
                bajet AI.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* Features */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2 variants={fadeUp} className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
            Ciri-Ciri Utama
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1 }}
                  className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5 hover:border-white/10 transition-colors text-center"
                >
                  <div className={`w-12 h-12 rounded-xl ${f.iconBg} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className={`w-6 h-6 ${f.iconColor}`} />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Data Source */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-white/5">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
                <Database className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white mb-1">Sumber Data</h2>
                <p className="text-sm text-slate-400">Data rasmi kerajaan Malaysia — telus dan dipercayai</p>
              </div>
            </div>

            {/* Highlighted data.gov.my banner */}
            <Link
              href="https://data.gov.my"
              target="_blank"
              className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-amber-500/10 to-emerald-500/10 border border-amber-500/30 mb-4 sm:mb-6 hover:border-amber-500/50 transition-colors group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm sm:text-base font-bold text-amber-400">data.gov.my</p>
                <p className="text-xs sm:text-sm text-slate-300">Portal Data Terbuka Malaysia — Sumber data rasmi kerajaan</p>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">Semua data harga dalam PriceKita bersumber 100% daripada data.gov.my</p>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
              <div className="p-4 rounded-xl bg-slate-800/50 border border-white/5">
                <p className="text-xs text-slate-500 mb-1">Sumber Utama</p>
                <p className="text-sm font-semibold text-white">PriceCatcher — data.gov.my</p>
                <p className="text-xs text-slate-400 mt-1">Program pengawasan harga barangan oleh KPDN</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/50 border border-white/5">
                <p className="text-xs text-slate-500 mb-1">Liputan</p>
                <p className="text-sm font-semibold text-white">16 negeri, 3,837 kedai, 756 barangan</p>
                <p className="text-xs text-slate-400 mt-1">732,000+ rekod harga terkini</p>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
              <p className="text-xs text-slate-400">
                Semua data dimuat turun terus dari portal data terbuka kerajaan — tiada API luaran dipanggil semasa penggunaan.
              </p>
            </div>
          </motion.div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2 variants={fadeUp} className="text-xl sm:text-2xl font-bold text-white mb-6 sm:mb-8 text-center">
            Teknologi
          </motion.h2>
          <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {techStack.map((t) => (
              <div key={t.name} className="p-3 sm:p-4 rounded-xl bg-slate-900 border border-white/5 text-center">
                <p className="text-xs sm:text-sm font-semibold text-white">{t.name}</p>
                <p className="text-[10px] sm:text-xs text-slate-500 mt-0.5">{t.desc}</p>
              </div>
            ))}
          </motion.div>
        </motion.section>

        {/* AI Disclosure */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5">
            <div className="flex items-start gap-3 mb-4">
              <Code className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-1">Penggunaan AI</h3>
                <p className="text-xs sm:text-sm text-slate-400">Ketelusan penggunaan alatan AI dalam projek ini</p>
              </div>
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50">
                <Server className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-white">Claude Code (Anthropic)</p>
                  <p className="text-[10px] sm:text-xs text-slate-400">Pembangunan kod dengan bantuan AI</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50">
                <Bot className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-white">Gemini Flash 2.0 (via OpenRouter)</p>
                  <p className="text-[10px] sm:text-xs text-slate-400">Penasihat bajet AI dalam aplikasi</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50">
                <Users className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-medium text-white">Claude (Anthropic)</p>
                  <p className="text-[10px] sm:text-xs text-slate-400">Perancangan dan persediaan pra-hackathon</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* Community Benefit */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="p-5 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-amber-500/10 border border-emerald-500/20 text-center">
            <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400 mx-auto mb-4" />
            <h2 className="text-lg sm:text-2xl font-bold text-white mb-2">Manfaat Komuniti</h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto mb-6">
              PriceKita membantu rakyat Malaysia menjimat wang belanja runcit dengan menunjukkan
              perbezaan harga sebenar antara kedai. Setiap ringgit yang dijimat membantu keluarga Malaysia.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button asChild className="w-full sm:w-auto h-auto px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold rounded-xl">
                <Link href="/cari">
                  <Search className="w-4 h-4" />
                  Mula Cari Harga
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full sm:w-auto h-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border-slate-700">
                <Link href="/penasihat">
                  <Bot className="w-4 h-4" />
                  Cuba Penasihat AI
                </Link>
              </Button>
            </div>
          </motion.div>
        </motion.section>

        {/* Developer & Event */}
        <motion.section
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Developer */}
            <Link
              href="https://github.com/izzuddinmohsin"
              target="_blank"
              className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5 hover:border-emerald-500/30 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                  <svg className="w-5 h-5 text-slate-300" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors">Izzuddin Mohsin</p>
                  <p className="text-xs text-slate-500">Developer</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors ml-auto" />
              </div>
              <p className="text-xs text-slate-400">github.com/izzuddinmohsin</p>
            </Link>

            {/* Event */}
            <Link
              href="https://krackeddevs.com/events/krackathon-q1-2026"
              target="_blank"
              className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5 hover:border-amber-500/30 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold text-white group-hover:text-amber-400 transition-colors">Krackathon Q1 2026</p>
                  <p className="text-xs text-slate-500">Hackathon oleh KrackedDevs</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-amber-400 transition-colors ml-auto" />
              </div>
              <p className="text-xs text-slate-400">krackeddevs.com/events/krackathon-q1-2026</p>
            </Link>
          </motion.div>
        </motion.section>

        {/* Footer credit */}
        <footer className="border-t border-white/5 pt-6 sm:pt-8 text-center text-slate-500 text-xs sm:text-sm">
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
            <Link href="/" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Laman Utama
            </Link>
          </p>
        </footer>
      </div>
    </div>
  );
}
