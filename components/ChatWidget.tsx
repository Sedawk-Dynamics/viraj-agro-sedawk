"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ENQUIRY_EMAIL, LAB_REPORT_EVERY_BATCH, MOQ_KG, PHONE, registrations } from "@/lib/site";

const CONTACT = `📞 ${PHONE}\n📧 ${ENQUIRY_EMAIL}`;
const LAB_LINE = LAB_REPORT_EVERY_BATCH
  ? "\n\nA lab report from an accredited laboratory is provided for each batch."
  : "";

function BotIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <line x1="16" y1="4" x2="16" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 1 C13.5 1 11 3 11 5.5 C11 7.5 13 9 16 8.5 C19 9 21 7.5 21 5.5 C21 3 18.5 1 16 1Z" fill="currentColor" opacity="0.85" />
      <line x1="16" y1="2" x2="16" y2="8" stroke="currentColor" strokeWidth="0.7" strokeLinecap="round" opacity="0.5" />
      <rect x="5" y="9" width="22" height="17" rx="5" fill="currentColor" opacity="0.15" />
      <rect x="5" y="9" width="22" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="11.5" cy="16" r="2" fill="currentColor" />
      <circle cx="11.5" cy="15.3" r="0.6" fill="white" opacity="0.7" />
      <circle cx="20.5" cy="16" r="2" fill="currentColor" />
      <circle cx="20.5" cy="15.3" r="0.6" fill="white" opacity="0.7" />
      <path d="M11 21 Q16 24.5 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

type Message = { id: number; from: "bot" | "user"; text: string };

const QUICK_REPLIES = [
  "What products do you sell?",
  "Do you export worldwide?",
  "Custom packaging available?",
  "How to place an order?",
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();

  // Products overview
  if (/(product|sell|offer|range|what do you)/i.test(q) && !/(powder|leaf|tea|dried)/i.test(q)) {
    return `We offer 3 moringa products:\n\n🌿 Moringa Leaf Powder\n🍃 Moringa Dried Leaves\n🍵 Moringa Tea Cut\n\nPrivate label and custom packing are available on request.`;
  }

  // Moringa Powder
  if (/(powder|leaf powder)/i.test(q)) {
    return `🌿 Moringa Leaf Powder\n\nFine dark green powder, 80-100 mesh. Used in food, beverage and nutrition products. Standard packing is 25 kg.${LAB_LINE}`;
  }

  // Dried Leaves
  if (/(dried leaf|dried leave|whole leaf|moringa leaf)/i.test(q)) {
    return `🍃 Moringa Dried Leaves\n\nWhole dried moringa leaves, supplied in bulk. Standard packing is 25 kg.${LAB_LINE}`;
  }

  // Tea Cut
  if (/(tea|tea cut|infusion|herbal)/i.test(q)) {
    return `🍵 Moringa Tea Cut\n\nCut moringa leaves for teas and herbal blends. Standard packing is 25 kg.${LAB_LINE}`;
  }

  // Certifications
  if (/(certif|apeda|fssai|iec|complian|standard|approv)/i.test(q)) {
    return `We are an export trading company. We source from manufacturers whose licences and certificates we verify.${registrations.length ? `\n\nOur company registrations:\n${registrations.map((r) => `${r.label}: ${r.value}`).join("\n")}` : ""}\n\nFor certificate copies, please contact us:\n${CONTACT}`;
  }

  // Shipping / Export / Countries
  if (/(ship|export|deliver|country|countries|worldwide|global|international)/i.test(q)) {
    return `🌍 Enquiries are welcome from buyers in all countries. We ship by sea or air through our freight partners, FOB or CIF.\n\nWe arrange the invoice, packing list, certificate of origin, phytosanitary certificate and lab report for each order.`;
  }

  // Custom Packaging / Private Label
  if (/(custom|packaging|private label|brand|oem|label)/i.test(q)) {
    return `📦 Packing options:\n\n✅ 25 kg food-grade bag\n✅ 50 kg multi-layer paper bag\n✅ Private label and custom sizes on request, subject to supplier capability\n✅ Cartons and pallets as per buyer requirement`;
  }

  // Nutrition / protein / vitamins
  if (/(protein|vitamin|nutrition|nutrient|calori|iron|calcium|amino|antioxid|mineral)/i.test(q)) {
    return `Full nutrient values are given in the lab report (COA). To request nutrient data, please contact us:\n\n${CONTACT}`;
  }

  // MOQ / Minimum order
  if (/(moq|minimum order|min order|quantity)/i.test(q)) {
    return `${MOQ_KG ? `Our MOQ is ${MOQ_KG} kg.` : "Please send us the product and quantity you need and we will confirm the MOQ."}\n\n${CONTACT}`;
  }

  // Pricing / Cost / Price
  if (/(price|pricing|cost|rate|quote|quotation)/i.test(q)) {
    return `Pricing depends on the product, quantity and packing. Please send us these details for a quote:\n\n${CONTACT}\n\nWe reply within 24 hours.`;
  }

  // Quality / Lab / Testing
  if (/(quality|lab|test|nabl|purity|safe|hygien)/i.test(q)) {
    return `We buy only from manufacturers whose licences we verify, and we check the lab report before every dispatch. Third-party inspection is available on request.`;
  }

  // Order / How to order / Buy
  if (/(order|buy|purchase|how to|get start|sourcing|enquir|inquir)/i.test(q)) {
    return `How an order works:\n\n1️⃣ We verify the supplier\n2️⃣ We agree the specification and send a sample\n3️⃣ The manufacturer processes and packs\n4️⃣ We check the lab report\n5️⃣ We prepare documents and arrange shipping\n\n${CONTACT}`;
  }

  // Contact / Phone / Email / WhatsApp
  if (/(contact|phone|call|email|whatsapp|reach|touch)/i.test(q)) {
    return `📬 Get in touch with us:\n\n${CONTACT}\n📍 Kanpur, Uttar Pradesh, India\n\nWe reply within 24 hours.`;
  }

  // About company
  if (/(about|who are|company|viraj|founded|story)/i.test(q)) {
    return `🌱 Viraj Agro Naturals Pvt. Ltd. is an Indian export trading company for moringa products, established in 2025 and based in Kanpur, Uttar Pradesh.\n\nWe source from manufacturers whose licences and certificates we verify, and handle export documentation and shipping.`;
  }

  // Greetings
  if (/(hi|hello|hey|good morning|good evening|namaste)/i.test(q)) {
    return `Hello! 👋 Welcome to Viraj Agro Naturals.\n\nYou can ask me about:\n🌿 Our products\n📦 Packing\n🌍 Export and shipping\n📞 How to place an order`;
  }

  // Thanks
  if (/(thank|thanks|thank you|thx)/i.test(q)) {
    return `You're welcome! 😊 For direct enquiries:\n${CONTACT}`;
  }

  // Default fallback
  return `I don't have a specific answer for that. Please contact us:\n\n${CONTACT}\n\nWe reply within 24 hours.`;
}

let nextId = 10;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: "bot", text: "Hello 👋 Welcome to Viraj Agro Naturals!" },
    { id: 2, from: "bot", text: "Ask me anything about our moringa products, export services or how to place an order." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleVisibility = () => { if (!document.hidden) setOpen(false); };
    const handleBeforeUnload = () => setOpen(false);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350);
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setInput("");

    const userMsg: Message = { id: nextId++, from: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(trimmed);
      setTyping(false);
      setMessages((prev) => [...prev, { id: nextId++, from: "bot", text: reply }]);
    }, 900);
  }

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-window"
            initial={{ scale: 0, opacity: 0, borderRadius: "50%", originX: 1, originY: 1 }}
            animate={{ scale: 1, opacity: 1, borderRadius: "24px" }}
            exit={{ scale: 0, opacity: 0, borderRadius: "50%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ transformOrigin: "bottom right", maxHeight: "520px" }}
            className="w-[320px] sm:w-[360px] bg-white shadow-2xl overflow-hidden flex flex-col"
            aria-label="Chat support window"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-band to-[#0f3d20] px-5 py-4 flex items-center justify-center shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt="Viraj Agro Naturals" className="h-9 w-auto brightness-0 invert" />
            </div>

            {/* Messages */}
            <div className="flex-1 px-4 py-4 bg-gray-50 space-y-3 overflow-y-auto" style={{ minHeight: "220px" }}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className={`flex items-end gap-2 ${msg.from === "user" ? "flex-row-reverse" : ""}`}
                >
                  {msg.from === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-band to-[#0f3d20] flex items-center justify-center text-white shrink-0">
                      <BotIcon size={15} />
                    </div>
                  )}
                  <div
                    className={`text-[0.8rem] px-3.5 py-2.5 rounded-2xl shadow-sm max-w-[78%] leading-relaxed whitespace-pre-line ${
                      msg.from === "bot"
                        ? "bg-white text-[#27313B] rounded-bl-sm"
                        : "bg-gradient-to-br from-brand-accent to-brand-deep text-white rounded-br-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-band to-[#0f3d20] flex items-center justify-center text-white shrink-0">
                    <BotIcon size={15} />
                  </div>
                  <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-brand-accent block"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-1.5">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => sendMessage(qr)}
                    className="text-[0.72rem] px-2.5 py-1 rounded-full border border-brand-accent/40 text-brand-deep hover:bg-brand-accent hover:text-white transition-colors"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center gap-2 shrink-0">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") sendMessage(input); }}
                placeholder="Ask about products, shipping..."
                className="flex-1 text-sm bg-gray-100 rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-brand-accent/40 text-[#27313B] placeholder:text-gray-400"
              />
              <button
                onClick={() => sendMessage(input)}
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-accent to-brand-deep flex items-center justify-center shrink-0 hover:opacity-90 transition"
              >
                <svg width="14" height="14" viewBox="0 0 20 20" fill="white">
                  <path d="M2.94 17.94l16-7.94-16-7.94v6.25l11.43 1.69-11.43 1.69v6.25z" />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bubble */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        animate={open ? { rotate: 90 } : { rotate: 0 }}
        transition={{ duration: 0.15 }}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-accent to-brand-deep text-white flex items-center justify-center shadow-[0_8px_24px_rgba(20,83,45,0.4)] hover:shadow-[0_12px_32px_rgba(20,83,45,0.5)] transition-shadow"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.svg key="x" initial={{ opacity: 0, rotate: -90, scale: 0.5 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.5 }} transition={{ duration: 0.15 }} width="18" height="18" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </motion.svg>
          ) : (
            <motion.div key="bot" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} transition={{ duration: 0.15 }} className="text-white">
              <BotIcon size={26} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
