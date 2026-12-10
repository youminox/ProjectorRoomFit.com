"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import {
  CHAT_BRAND_NAME,
  CHAT_ENDPOINT,
  CHAT_SUBTITLE,
  CHAT_WELCOME_MESSAGE,
} from "@/lib/chat-constants";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function getVisitorId(): string {
  if (typeof window === "undefined") return "ssr";
  const key = "prf_visitor_id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = `v_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
    localStorage.setItem(key, id);
  }
  return id;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: CHAT_WELCOME_MESSAGE },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("prf:open-chat", handler);
    return () => window.removeEventListener("prf:open-chat", handler);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          visitor_id: getVisitorId(),
          page_url: typeof window !== "undefined" ? window.location.href : "https://projectorroomfit.com/",
          message: trimmed,
          history: nextMessages.slice(-8),
        }),
      });
      const data = await res.json();
      if (data.session_id) setSessionId(data.session_id);
      const reply =
        data.reply ||
        "Could you share your lens-to-wall distance and wall width? I can calculate the exact screen size for you.";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm having trouble connecting right now. Please try the Throw Calculator on the page or ask again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex h-[460px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#d6cfc2] bg-white shadow-2xl sm:w-[370px]">
          <div className="flex items-center justify-between bg-[#171a1c] px-4 py-3 text-white">
            <div>
              <div className="text-sm font-bold">{CHAT_BRAND_NAME}</div>
              <div className="text-[11px] text-[#f5b747]">{CHAT_SUBTITLE}</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-md px-2 py-1 text-xs text-[#c7c1b6] hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf8f4] p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#171a1c] text-white"
                      : "border border-[#e6dfd3] bg-white text-[#171a1c]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e6dfd3] bg-white px-3.5 py-2 text-[#78716c]">
                  Calculating room fit…
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e6dfd3] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about throw ratio, screens, mounts..."
              className="flex-1 rounded-xl border border-[#d6cfc2] bg-[#faf8f4] px-3 py-2 text-xs text-[#171a1c] focus:border-[#171a1c] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#f5b747] px-3.5 py-2 text-xs font-bold text-[#171a1c] transition hover:bg-[#e5a332] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-[#171a1c] px-4 py-3 text-xs font-bold text-white shadow-xl transition hover:scale-105 hover:bg-[#2a2f33]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#f5b747]" />
          <span>Room-Fit Chat</span>
        </button>
      )}
    </div>
  );
}
