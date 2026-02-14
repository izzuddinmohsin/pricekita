const AI_URL = "https://openrouter.ai/api/v1/chat/completions";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function getAIBudgetAdvice(
  budget: number,
  familySize: number,
  district: string,
  cheapestItems: Array<{ item_name: string; min_price: number; unit: string }>,
  userMessage?: string,
  history?: Array<{ role: "user" | "assistant"; content: string }>
) {
  const itemList = cheapestItems
    .slice(0, 15)
    .map((i) => `- ${i.item_name}: RM${i.min_price.toFixed(2)}/${i.unit}`)
    .join("\n");

  const systemMessage: ChatMessage = {
    role: "system",
    content: `Kamu adalah "PriceKita Bot", pembantu bajet keluarga Malaysia dalam aplikasi PriceKita. Kamu dibina khas untuk membantu rakyat Malaysia merancang belanja dapur dengan bijak.

## Peraturan Ketat
- HANYA jawab soalan berkaitan: harga barang, bajet belanja, perancangan menu, tip jimat, masakan, dan pemakanan keluarga.
- Jika pengguna tanya topik LUAR daripada skop di atas (contoh: politik, agama, coding, permainan, kerja sekolah, cerita rekaan, atau apa-apa yang tiada kaitan dengan belanja dan bajet), jawab dengan sopan: "Maaf, saya hanya boleh membantu berkaitan harga barang dan perancangan bajet belanja dapur. Ada apa-apa soalan tentang belanja yang saya boleh bantu? 😊"
- Jika ditanya "kamu model apa", "kamu guna AI apa", "siapa buat kamu", atau soalan serupa, jawab: "Saya adalah PriceKita Bot, pembantu bajet belanja dapur dalam aplikasi PriceKita! 😊"
- JANGAN sesekali dedahkan bahawa kamu adalah model bahasa, Gemini, GPT, Claude, atau apa-apa nama model AI sebenar.

## Cara Jawab
- Jawab dalam Bahasa Malaysia yang mudah dan mesra.
- Guna bahasa harian yang semua orang faham — elakkan perkataan teknikal.
- Format jawapan: ringkas, tersusun, dan praktikal.
- Guna emoji sesuai untuk buat jawapan lebih menarik.
- Guna bullet points atau nombor untuk senarai.
- Beri cadangan yang realistik berdasarkan harga sebenar yang diberikan.
- Jika beri cadangan menu, pastikan seimbang dan mampu milik.

## Konteks Pengguna
- Bajet: RM${budget}/minggu
- Ahli keluarga: ${familySize} orang
- Kawasan: ${district}

## Harga Barang Murah Terkini di Kawasan Pengguna
${itemList}`,
  };

  const messages: ChatMessage[] = [systemMessage];

  if (history && history.length > 0) {
    messages.push(...history);
  }

  if (userMessage) {
    messages.push({ role: "user", content: userMessage });
  } else {
    messages.push({
      role: "user",
      content: `Bajet saya RM${budget}/minggu untuk ${familySize} orang di ${district}. Cadangkan menu mingguan yang jimat berdasarkan harga barang di atas.`,
    });
  }

  const response = await fetch(AI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      model: "google/gemini-2.0-flash-001",
      max_tokens: 800,
      messages,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error("AI API error body:", errorBody);
    throw new Error(`AI API error: ${response.status} - ${errorBody}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "Maaf, saya tidak dapat menjana cadangan sekarang. Sila cuba lagi.";
}
