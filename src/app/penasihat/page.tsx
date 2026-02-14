"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  Bot,
  Send,
  User,
  Loader2,
  Sparkles,
  MapPin,
  Users,
  Wallet,
  RotateCcw,
  Info,
  Copy,
  Check,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function MarkdownMessage({ content }: { content: string }) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ children }) => (
          <h1 className="text-base sm:text-lg font-bold mt-3 mb-1">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-sm sm:text-base font-bold mt-3 mb-1">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-xs sm:text-sm font-bold mt-2 mb-1">{children}</h3>
        ),
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        ul: ({ children }) => (
          <ul className="list-disc list-inside mb-2 space-y-0.5">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside mb-2 space-y-0.5">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        strong: ({ children }) => (
          <strong className="font-semibold text-white">{children}</strong>
        ),
        em: ({ children }) => <em className="italic">{children}</em>,
        code: ({ children }) => (
          <code className="px-1.5 py-0.5 bg-slate-700 rounded text-emerald-300 text-xs">
            {children}
          </code>
        ),
        hr: () => <hr className="border-slate-600 my-2" />,
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <Button
      variant="ghost"
      size="xs"
      onClick={handleCopy}
      className="flex items-center gap-1 px-2 py-1 min-h-[44px] sm:min-h-0 text-[11px] text-slate-500 hover:text-slate-300 hover:bg-slate-700/50"
      title="Salin mesej"
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-emerald-400" />
          <span className="text-emerald-400">Disalin!</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>Salin</span>
        </>
      )}
    </Button>
  );
}

export default function PenasihatPage() {
  const [budget, setBudget] = useState("80");
  const [familySize, setFamilySize] = useState("4");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [states, setStates] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/prices?action=states")
      .then((r) => r.json())
      .then((d) => setStates(d.states || []));
  }, []);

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

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const resetChat = () => {
    setStarted(false);
    setMessages([]);
    setInput("");
    setLoading(false);
  };

  const startChat = async () => {
    if (!district || !budget || !familySize) return;
    setStarted(true);
    setLoading(true);

    const userContent = `Bajet saya RM${budget}/minggu untuk ${familySize} orang di ${district}, ${state}. Cadangkan menu jimat.`;

    try {
      const res = await fetch("/api/ai/budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: parseFloat(budget),
          familySize: parseInt(familySize),
          district,
        }),
      });
      const data = await res.json();
      setMessages([
        { role: "user", content: userContent },
        { role: "assistant", content: data.advice },
      ]);
    } catch {
      setMessages([
        { role: "user", content: userContent },
        {
          role: "assistant",
          content:
            "Maaf, perkhidmatan AI sedang tidak tersedia. Tip: Bandingkan harga di beberapa kedai dan beli barang keperluan asas dahulu.",
        },
      ]);
    }
    setLoading(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: userMsg },
    ];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: parseFloat(budget),
          familySize: parseInt(familySize),
          district,
          message: userMsg,
          history: updatedMessages,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.advice },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Maaf, saya tidak dapat menjawab sekarang. Sila cuba lagi.",
        },
      ]);
    }
    setLoading(false);
  };

  if (!started) {
    return (
      <div className="min-h-screen">
        <div className="bg-gradient-to-b from-emerald-500/5 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-4 sm:pb-6">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2"
            >
              Penasihat Bajet AI
            </motion.h1>
            <p className="text-sm sm:text-base text-slate-400">
              Dapatkan cadangan menu mingguan jimat berdasarkan harga sebenar di
              kawasan anda
            </p>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 sm:p-6 rounded-2xl bg-slate-900 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-white text-sm sm:text-base">Mulakan Perbualan</h2>
                <p className="text-xs sm:text-sm text-slate-400">
                  Isi maklumat di bawah untuk mula
                </p>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 mb-1.5">
                  <Wallet className="w-4 h-4 text-amber-400" />
                  Bajet Mingguan (RM)
                </label>
                <Input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="80"
                  className="h-auto px-4 py-3 bg-slate-800 border-white/10 rounded-xl text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 mb-1.5">
                  <Users className="w-4 h-4 text-amber-400" />
                  Ahli Keluarga
                </label>
                <Input
                  type="number"
                  value={familySize}
                  onChange={(e) => setFamilySize(e.target.value)}
                  placeholder="4"
                  className="h-auto px-4 py-3 bg-slate-800 border-white/10 rounded-xl text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 mb-1.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  Negeri
                </label>
                <Select
                  value={state}
                  onValueChange={setState}
                >
                  <SelectTrigger className="w-full data-[size=default]:h-auto px-4 py-3 bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 border-white/10 rounded-xl shadow-none text-sm sm:text-base">
                    <SelectValue placeholder="Pilih Negeri" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/10 rounded-xl">
                    {states.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 mb-1.5">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  Daerah
                </label>
                <Select
                  value={district}
                  onValueChange={setDistrict}
                  disabled={!state}
                >
                  <SelectTrigger className="w-full data-[size=default]:h-auto px-4 py-3 bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 border-white/10 rounded-xl shadow-none text-sm sm:text-base">
                    <SelectValue placeholder="Pilih Daerah" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-white/10 rounded-xl">
                    {districts.map((d) => (
                      <SelectItem key={d} value={d}>
                        {d}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-xl bg-slate-800/50 border border-white/5">
                <Info className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                <p className="text-[11px] sm:text-xs text-slate-400">
                  Perbualan tidak disimpan. Gunakan butang &quot;Salin&quot; pada
                  mesej untuk menyalin cadangan yang diberikan.
                </p>
              </div>

              <Button
                onClick={startChat}
                disabled={!district || !budget || !familySize}
                className="w-full h-auto py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-semibold rounded-xl"
              >
                <Sparkles className="w-5 h-5" />
                Dapatkan Cadangan
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100dvh-4rem)] flex flex-col">
      {/* Chat header */}
      <div className="shrink-0 border-b border-white/5 bg-slate-900/50">
        <div className="max-w-3xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="font-bold text-white text-xs sm:text-sm">
                  Penasihat Bajet AI
                </h2>
                <p className="text-[10px] sm:text-xs text-slate-400 truncate">
                  RM{budget}/minggu &middot; {familySize} orang &middot;{" "}
                  {district}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetChat}
              className="text-[10px] sm:text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 border-white/5 rounded-lg shrink-0 min-h-[36px] sm:min-h-0"
            >
              <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">Mula Semula</span>
              <span className="sm:hidden">Reset</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Messages - scrollable area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-3xl mx-auto px-3 sm:px-6 py-3 sm:py-4 space-y-3 sm:space-y-4">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-2 sm:gap-3 ${
                  msg.role === "user" ? "justify-end" : ""
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                  </div>
                )}
                <div className="max-w-[85%] sm:max-w-[80%]">
                  <div
                    className={`p-3 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-emerald-500 text-white rounded-br-md"
                        : "bg-slate-800 text-slate-200 rounded-bl-md"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <MarkdownMessage content={msg.content} />
                    ) : (
                      msg.content
                    )}
                  </div>
                  <div className={`mt-1 ${msg.role === "user" ? "flex justify-end" : ""}`}>
                    <CopyButton text={msg.content} />
                  </div>
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-700 flex items-center justify-center shrink-0 mt-1">
                    <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-2 sm:gap-3"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
              </div>
              <div className="bg-slate-800 rounded-2xl rounded-bl-md px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                <span className="text-xs sm:text-sm text-slate-400">
                  Sedang berfikir...
                </span>
              </div>
            </motion.div>
          )}

          <div ref={chatEndRef} />
        </div>
      </div>

      {/* Input - fixed at bottom with safe area */}
      <div className="shrink-0 border-t border-white/5 bg-slate-900/80 backdrop-blur-lg pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-3xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3">
          <div className="flex gap-2 sm:gap-3">
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Tanya soalan lanjut..."
              className="h-auto flex-1 px-3 sm:px-4 py-3 bg-slate-800 border-white/10 rounded-xl text-sm"
            />
            <Button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              size="icon"
              className="h-auto w-auto px-3 sm:px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl min-w-[44px]"
            >
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
