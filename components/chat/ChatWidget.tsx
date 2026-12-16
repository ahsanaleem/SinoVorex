"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { COMPANY } from "@/components/sinovorex/data";
import { useCopy, waHref } from "@/components/sinovorex/ChatButtons";
import type { Message } from "@/lib/chat/server";
import { chatRequest } from "./api";

type ChatState = { available: boolean; messages: Message[] };
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ChatState | null>(null);
  const [body, setBody] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const retry = useRef<{ body: string; id: string }>();
  const end = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { copied, copy } = useCopy();

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    const refresh = async () => {
      if (document.hidden) return;
      try {
        const result = await chatRequest<ChatState>("/api/chat");
        if (!cancelled) setState(result);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      }
    };
    void refresh();
    const timer = setInterval(refresh, 5000);
    panel.current?.focus();
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [open]);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [state?.messages.length]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };
  const send = async (text: string) => {
    if (!text.trim() || sending || !state?.available) return;
    setSending(true);
    setError("");
    if (retry.current?.body !== text)
      retry.current = { body: text, id: crypto.randomUUID() };
    try {
      const result = await chatRequest<ChatState>("/api/chat", {
        body: text,
        name: name.trim() || "Visitor",
        contact,
        requestId: retry.current.id,
      });
      setState(result);
      setBody("");
      retry.current = undefined;
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[160] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      {open && (
        <div
          ref={panel}
          tabIndex={-1}
          role="dialog"
          aria-label="Chat with SinoVorex"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
          className="flex max-h-[80dvh] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white text-ink shadow-2xl"
        >
          <div className="flex items-center justify-between bg-ink p-4 text-white">
            <div>
              <h2 className="font-semibold">SinoVorex chat</h2>
              <p className="text-xs text-white/75">
                Automatic answers · Team replies within 24 hours
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {!state && (
              <p className="text-sm text-ink/70">Connecting to chat…</p>
            )}
            {state && !state.available && (
              <p className="text-sm leading-relaxed">
                Website chat is being connected. You can reach our team on
                WhatsApp or email below.
              </p>
            )}
            {state?.available && !state.messages.length && (
              <p className="text-sm leading-relaxed text-ink/75">
                Tell us about your product or project. You can ask about fees,
                shipping or minimum quantities.
              </p>
            )}
            <div
              role="log"
              aria-live="polite"
              aria-label="Chat messages"
              className="space-y-3"
            >
              {state?.messages.map((message) => (
                <div
                  key={message.id}
                  className={`max-w-[92%] rounded-2xl px-3 py-2.5 text-sm ${message.author === "visitor" ? "ml-auto bg-ink text-white" : "bg-paper text-ink"}`}
                >
                  <p className="mb-1 text-xs opacity-70">
                    {message.author === "visitor"
                      ? "You"
                      : message.author === "bot"
                        ? "Automatic reply"
                        : "SinoVorex team"}
                  </p>
                  <p className="whitespace-pre-wrap break-words">
                    {message.body}
                  </p>
                </div>
              ))}
              <div ref={end} />
            </div>
          </div>
          {error && (
            <p role="alert" className="px-4 pb-2 text-sm text-red-700">
              {error}
            </p>
          )}
          {state?.available && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(body);
              }}
              className="space-y-2 border-t border-ink/10 p-4"
            >
              {!state.messages.length && (
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs">
                    Name (optional)
                    <input
                      value={name}
                      maxLength={120}
                      onChange={(event) => setName(event.target.value)}
                      autoComplete="name"
                      className="mt-1 w-full rounded-lg border border-ink/20 p-2 text-base"
                    />
                  </label>
                  <label className="text-xs">
                    Email or phone (optional)
                    <input
                      value={contact}
                      maxLength={200}
                      onChange={(event) => setContact(event.target.value)}
                      className="mt-1 w-full rounded-lg border border-ink/20 p-2 text-base"
                    />
                  </label>
                </div>
              )}
              <label className="sr-only" htmlFor="visitor-chat-message">
                Your message
              </label>
              <div className="flex gap-2">
                <textarea
                  id="visitor-chat-message"
                  value={body}
                  onChange={(event) => setBody(event.target.value)}
                  maxLength={4000}
                  required
                  rows={2}
                  className="min-w-0 flex-1 resize-none rounded-xl border border-ink/20 p-2 text-base"
                  placeholder="Type your message…"
                />
                <button
                  disabled={sending || !body.trim()}
                  type="submit"
                  aria-label="Send message"
                  className="grid w-12 shrink-0 place-items-center rounded-xl bg-ink text-white disabled:opacity-40"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <button
                  type="button"
                  disabled={sending}
                  onClick={() => void send("human")}
                  className="min-h-9 underline underline-offset-2"
                >
                  Talk to the team
                </button>
                <a href="/privacy" className="underline underline-offset-2">
                  How we use your messages
                </a>
              </div>
            </form>
          )}
          <div className="flex flex-wrap gap-3 border-t border-ink/10 bg-paper px-4 py-3 text-xs">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#166534] underline"
            >
              Open WhatsApp
            </a>
            <a href={`mailto:${COMPANY.email}`} className="underline">
              Email
            </a>
            <button type="button" onClick={copy} className="underline">
              {copied ? "WeChat ID copied" : "Copy WeChat ID"}
            </button>
          </div>
        </div>
      )}
      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Chat with SinoVorex"}
        className="flex h-14 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-xl"
      >
        <MessageCircle size={22} />
        {open ? "Close" : "Chat with us"}
      </button>
    </div>
  );
}
