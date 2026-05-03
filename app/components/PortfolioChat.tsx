"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: number;
  sender: "bot" | "user";
  text: string;
};

type LeadData = {
  name: string | null;
  contact: string | null;
  service: string | null;
  packageName: string | null;
  brandName: string | null;
  businessType: string | null;
  projectBrief: string | null;
  styleNotes: string | null;
  colors: string | null;
  reference: string | null;
  pagesOrSections: string | null;
  features: string | null;
  deadline: string | null;
  budget: string | null;
};

type ChatApiResponse = {
  reply?: string;
  leadReady?: boolean;
  whatsappUrl?: string | null;
  notified?: boolean;
  lead?: LeadData;
};

const quickReplies = ["Services", "Work process", "Contact"];

function SendIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 4L11 13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M20 4L14 20L11 13L4 10L20 4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center">
      <div className="flex h-9 w-20 items-center justify-center rounded-full border border-yellow-300/20 bg-black/30 backdrop-blur-xl">
        <motion.div
          className="h-[3px] w-10 rounded-full bg-yellow-300 shadow-[0_0_16px_rgba(250,204,21,0.9)]"
          animate={{ y: [-6, 6], opacity: [0.65, 1, 0.65] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}

function LiveDot() {
  return (
    <span className="absolute -right-1 -top-1 z-20 flex h-4 w-4 items-center justify-center">
      <span className="absolute inline-flex h-4 w-4 rounded-full bg-yellow-300/35 blur-[2px]" />
      <span className="absolute inline-flex h-4 w-4 rounded-full bg-yellow-300/20 animate-ping" />
      <span className="relative h-2.5 w-2.5 rounded-full border border-black/20 bg-yellow-300 shadow-[0_0_14px_rgba(250,204,21,1)]" />
    </span>
  );
}

function AssistantAvatar({ size = 42 }: { size?: number }) {
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-full bg-yellow-300/15 blur-[14px]" />
      <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-black/25 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <Image
          src="/ai-younes.png"
          alt="Younes Sadeki AI"
          fill
          className="object-cover scale-[1.08]"
          sizes={`${size}px`}
          priority
        />
      </div>
      <LiveDot />
    </div>
  );
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hello 👋\nTell me what you need and I’ll guide you to the best option.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [leadReady, setLeadReady] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [notified, setNotified] = useState(false);
  const [lead, setLead] = useState<LeadData>({
    name: null,
    contact: null,
    service: null,
    packageName: null,
    brandName: null,
    businessType: null,
    projectBrief: null,
    styleNotes: null,
    colors: null,
    reference: null,
    pagesOrSections: null,
    features: null,
    deadline: null,
    budget: null,
  });

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = async (custom?: string) => {
    const text = (custom ?? input).trim();
    if (!text) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text,
    };

    const updated = [...messages, userMessage];

    setMessages(updated);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          history: updated,
        }),
      });

      const data: ChatApiResponse = await res.json();

      const reply: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: data.reply ?? "I’m here to help.",
      };

      setLeadReady(Boolean(data.leadReady));
      setWhatsappUrl(data.whatsappUrl ?? null);
      setNotified(Boolean(data.notified));
      setLead(
        data.lead ?? {
          name: null,
          contact: null,
          service: null,
          packageName: null,
          brandName: null,
          businessType: null,
          projectBrief: null,
          styleNotes: null,
          colors: null,
          reference: null,
          pagesOrSections: null,
          features: null,
          deadline: null,
          budget: null,
        }
      );

      setMessages((prev) => [...prev, reply]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          sender: "bot",
          text: "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, typing, leadReady, notified]);

  const replies = useMemo(() => quickReplies.slice(0, 3), []);

  return (
    <div className="fixed bottom-3 right-3 z-[999] sm:bottom-5 sm:right-5 md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="
              mb-3 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04]
              shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-[28px]
              h-[min(72vh,620px)] w-[min(calc(100vw-24px),360px)]
              sm:mb-4 sm:h-[600px] sm:w-[360px]
              lg:h-[620px] lg:w-[370px]
            "
          >
            <style jsx>{`
              .chat-scroll {
                scrollbar-width: thin;
                scrollbar-color: #facc15 transparent;
                mask-image: linear-gradient(
                  to bottom,
                  rgba(0, 0, 0, 0.35) 0%,
                  rgba(0, 0, 0, 1) 10%,
                  rgba(0, 0, 0, 1) 88%,
                  rgba(0, 0, 0, 0.55) 100%
                );
              }

              .chat-scroll::-webkit-scrollbar {
                width: 7px;
              }

              .chat-scroll::-webkit-scrollbar-track {
                background: transparent;
              }

              .chat-scroll::-webkit-scrollbar-thumb {
                background: #facc15;
                border-radius: 999px;
                box-shadow: 0 0 12px rgba(250, 204, 21, 0.55);
              }
            `}</style>

            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 z-20 text-lg text-white/70 transition hover:text-white sm:right-5 sm:top-5 sm:text-xl"
              aria-label="Close chat"
            >
              ×
            </button>

            <div className="flex h-full flex-col">
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4 sm:px-5 sm:py-5">
                <AssistantAvatar size={42} />

                <div className="min-w-0">
                  <h2 className="truncate text-[16px] font-bold text-white sm:text-[17px]">
                    Younes Sadeki AI
                  </h2>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-300 shadow-[0_0_12px_rgba(250,204,21,1)] animate-pulse" />
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/42 sm:text-xs sm:tracking-[0.22em]">
                      Live Smart Assistant
                    </p>
                  </div>
                </div>
              </div>

              <div className="chat-scroll flex-1 overflow-y-auto px-3 py-3 sm:px-4 sm:py-4">
                <div className="space-y-3">
                  {messages.map((m, index) => {
                    const age = messages.length - index - 1;

                    let opacityClass = "opacity-100";
                    if (age === 1) opacityClass = "opacity-75";
                    if (age === 2) opacityClass = "opacity-50";
                    if (age >= 3) opacityClass = "opacity-25";

                    return (
                      <div
                        key={m.id}
                        className={`flex ${
                          m.sender === "user" ? "justify-end" : "justify-start"
                        } ${opacityClass} transition-opacity duration-300`}
                      >
                        <div
                          className={`max-w-[84%] whitespace-pre-line rounded-2xl px-3.5 py-3 text-[13px] leading-6 backdrop-blur-xl sm:max-w-[80%] sm:px-4 sm:text-sm ${
                            m.sender === "user"
                              ? "bg-yellow-300 text-black shadow-[0_10px_24px_rgba(250,204,21,0.16)]"
                              : "border border-white/10 bg-black/40 text-white"
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    );
                  })}

                  {typing && <TypingIndicator />}

                  {leadReady && !notified && whatsappUrl && (
                    <div className="pt-1">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block rounded-2xl border border-yellow-300/25 bg-yellow-300 px-4 py-3 text-center text-sm font-medium text-black shadow-[0_10px_24px_rgba(250,204,21,0.16)] transition hover:scale-[1.01]"
                      >
                        Continue on WhatsApp
                      </a>
                    </div>
                  )}

                  {notified && (
                    <div className="pt-1">
                      <div className="rounded-2xl border border-yellow-300/20 bg-yellow-300/10 px-4 py-3 text-sm text-yellow-200 backdrop-blur-xl">
                        Request confirmed. You will receive the next-step confirmation shortly.
                      </div>
                    </div>
                  )}

                  <div ref={bottomRef} />
                </div>
              </div>

              <div className="px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
                <div className="mb-3 flex flex-wrap gap-2">
                  {replies.map((r) => (
                    <button
                      key={r}
                      onClick={() => sendMessage(r)}
                      className="rounded-full border border-white/10 bg-black/25 px-3 py-2 text-[11px] text-white/82 transition hover:border-yellow-300/40 hover:bg-yellow-300/10 hover:text-white sm:text-xs"
                    >
                      {r}
                    </button>
                  ))}
                </div>

                <div className="mb-3 rounded-2xl border border-white/8 bg-black/20 px-3 py-3 text-[11px] text-white/45 sm:text-xs">
                  <div>WhatsApp: +213699060399</div>
                  <div className="mt-1">Email: sadekiyounes@gmail.com</div>
                </div>

                <div className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    placeholder="Ask about your project..."
                    className="h-11 flex-1 rounded-full border border-white/10 bg-black/40 px-4 text-sm text-white outline-none backdrop-blur-xl placeholder:text-white/35"
                  />

                  <button
                    onClick={() => sendMessage()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-300 text-black shadow-[0_0_18px_rgba(250,204,21,0.3)] transition hover:scale-[1.02]"
                    aria-label="Send message"
                  >
                    <SendIcon />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-3 rounded-full border border-white/10 bg-black/60 px-3 py-2.5 backdrop-blur-xl transition hover:border-yellow-300/20 sm:px-4 sm:py-3"
      >
        <AssistantAvatar size={40} />

        <div className="text-left">
          <p className="text-[10px] uppercase text-white/50 sm:text-xs">
            Ask Younes
          </p>
          <p className="text-sm text-white">AI Assistant</p>
        </div>
      </button>
    </div>
  );
}