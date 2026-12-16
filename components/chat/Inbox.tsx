"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, MessageCircle, Send, Settings, X } from "lucide-react";
import type { Conversation, Message } from "@/lib/chat/server";
import { chatRequest } from "./api";

type Automation = {
  enabled: boolean;
  welcome: string;
  pricing: string;
  shipping: string;
  moq: string;
  handoff: string;
};
type InboxData = {
  conversations: Conversation[];
  settings: Automation;
  whatsappReady: boolean;
};
type Detail = { conversation: Conversation; messages: Message[] };
const inputClass =
  "w-full rounded-xl border border-ink/20 bg-white p-3 text-base";

function AutomationForm({
  initial,
  onClose,
}: {
  initial: Automation;
  onClose: () => void;
}) {
  const [settings, setSettings] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fields = [
    ["welcome", "First-message greeting"],
    ["pricing", "Pricing and quote questions"],
    ["shipping", "Shipping questions"],
    ["moq", "Minimum order questions"],
    ["handoff", "Human handoff acknowledgement"],
  ] as const;
  return (
    <section className="mx-auto w-full max-w-3xl p-5 md:p-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Automatic replies</h2>
        <button
          onClick={onClose}
          className="rounded-full p-3"
          aria-label="Close settings"
        >
          <X />
        </button>
      </div>
      <p className="mb-6 text-sm text-ink/65">
        Greetings are sent once per conversation. English keywords trigger the
        matching answer. A human request or staff reply pauses automation for
        that conversation.
      </p>
      <form
        className="space-y-5"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError("");
          try {
            await chatRequest("/api/inbox", {
              action: "settings",
              ...settings,
            });
            onClose();
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={settings.enabled}
            onChange={(event) =>
              setSettings({ ...settings, enabled: event.target.checked })
            }
            className="h-5 w-5"
          />
          Enable greetings and FAQ replies
        </label>
        {fields.map(([key, label]) => (
          <label key={key} className="block text-sm font-medium">
            {label}
            <textarea
              required
              maxLength={4000}
              rows={4}
              className={`${inputClass} mt-2 font-normal`}
              value={settings[key]}
              onChange={(event) =>
                setSettings({ ...settings, [key]: event.target.value })
              }
            />
          </label>
        ))}
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="rounded-full bg-ink px-6 py-3 text-white disabled:opacity-50"
        >
          {busy ? "Saving…" : "Save replies"}
        </button>
      </form>
    </section>
  );
}

export function Inbox() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [data, setData] = useState<InboxData | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [query, setQuery] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [revision, setRevision] = useState(0);
  const request = useRef<{ conversation: string; body: string; id: string }>();
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const refresh = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/inbox", { cache: "no-store" });
        const result = await response.json();
        if (cancelled) return;
        if (response.status === 401) {
          setAuthenticated(false);
          return;
        }
        if (!response.ok) throw new Error(result.error);
        setData(result);
        setAuthenticated(true);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      } finally {
        if (!cancelled) setChecking(false);
      }
    };
    void refresh();
    const timer = setInterval(refresh, 5000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [revision]);

  useEffect(() => {
    if (!selected || !authenticated) {
      setDetail(null);
      return;
    }
    let cancelled = false;
    const refresh = async () => {
      if (document.hidden) return;
      try {
        const result = await chatRequest<Detail>(
          `/api/inbox?conversation=${selected}`,
        );
        if (!cancelled) setDetail(result);
      } catch (err) {
        if (!cancelled) setError((err as Error).message);
      }
    };
    void refresh();
    const timer = setInterval(refresh, 4000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [selected, authenticated, revision]);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [detail?.messages.length]);

  const changeConversation = async (changes: object) => {
    setBusy(true);
    setError("");
    try {
      await chatRequest("/api/inbox", {
        action: "update",
        conversationId: selected,
        ...changes,
      });
      setRevision((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const send = async () => {
    if (!selected || !body.trim() || busy) return;
    setBusy(true);
    setError("");
    if (
      request.current?.body !== body ||
      request.current.conversation !== selected
    )
      request.current = {
        conversation: selected,
        body,
        id: crypto.randomUUID(),
      };
    try {
      await chatRequest("/api/inbox", {
        action: "reply",
        conversationId: selected,
        body,
        requestId: request.current.id,
      });
      setBody("");
      request.current = undefined;
      setRevision((n) => n + 1);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (checking)
    return (
      <main id="main-content" className="p-10">
        Loading inbox…
      </main>
    );
  if (!authenticated)
    return (
      <main
        id="main-content"
        className="grid min-h-screen place-items-center bg-paper p-5"
      >
        <form
          className="w-full max-w-md rounded-3xl border border-ink/10 bg-white p-8 shadow-sm"
          onSubmit={async (event) => {
            event.preventDefault();
            setBusy(true);
            setError("");
            try {
              await chatRequest("/api/inbox", { action: "login", password });
              setPassword("");
              setAuthenticated(true);
              setRevision((n) => n + 1);
            } catch (err) {
              setError((err as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <a href="/" className="text-sm text-ink/60">
            SinoVorex
          </a>
          <h1 className="mb-2 mt-5 text-3xl font-semibold">Team inbox</h1>
          <p className="mb-6 text-sm text-ink/65">
            Sign in to manage website and WhatsApp conversations.
          </p>
          <label className="text-sm font-medium">
            Inbox password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          {error && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            disabled={busy}
            className="mt-5 w-full rounded-full bg-ink py-3 text-white disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </main>
    );

  const visible = (data?.conversations || []).filter((c) =>
    `${c.name} ${c.contact} ${c.channel} ${c.status}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const active = detail?.conversation.id === selected ? detail : null;
  const expired =
    active?.conversation.channel === "whatsapp" &&
    (!active.conversation.last_inbound_at ||
      Date.now() - Date.parse(active.conversation.last_inbound_at) >= 86400000);
  return (
    <main id="main-content" className="flex h-dvh flex-col bg-paper text-ink">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-white px-5 py-4">
        <div>
          <a
            href="/"
            className="text-xs font-semibold uppercase tracking-widest text-ink/60"
          >
            SinoVorex
          </a>
          <h1 className="text-xl font-semibold">Team inbox</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSettingsOpen(true)}
            className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-sm"
          >
            <Settings size={16} />
            Auto replies
          </button>
          <button
            onClick={async () => {
              try {
                await chatRequest("/api/inbox", { action: "logout" });
                setAuthenticated(false);
                setData(null);
                setDetail(null);
                setSelected(null);
              } catch (err) {
                setError((err as Error).message);
              }
            }}
            className="rounded-full px-4 py-2 text-sm"
          >
            Sign out
          </button>
        </div>
      </header>
      {error && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 bg-red-50 px-5 py-3 text-sm text-red-800"
        >
          {error}
          <button onClick={() => setError("")} aria-label="Dismiss error">
            <X size={18} />
          </button>
        </div>
      )}
      {data && !data.whatsappReady && (
        <p className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-950">
          Website chat is connected. Add WhatsApp credentials to receive and
          reply to WhatsApp messages.
        </p>
      )}
      {settingsOpen && data ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <AutomationForm
            initial={data.settings}
            onClose={() => {
              setSettingsOpen(false);
              setRevision((n) => n + 1);
            }}
          />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1">
          <aside
            className={`${selected ? "hidden md:flex" : "flex"} w-full shrink-0 flex-col border-r border-ink/10 bg-white md:w-80`}
          >
            <div className="p-4">
              <label className="sr-only" htmlFor="inbox-search">
                Search conversations
              </label>
              <input
                id="inbox-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, channel or status"
                className={inputClass}
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {visible.map((c) => (
                <button
                  key={c.id}
                  disabled={busy}
                  onClick={() => {
                    setSelected(c.id);
                    setBody("");
                    setDetail(null);
                  }}
                  className={`block w-full border-b border-ink/5 p-4 text-left ${selected === c.id ? "bg-flame/10" : "hover:bg-paper"}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold">{c.name}</span>
                    <span className="text-xs text-ink/60">{c.status}</span>
                  </div>
                  <p className="mt-1 truncate text-sm text-ink/65">
                    {c.contact || "Website visitor"}
                  </p>
                  <p className="mt-2 text-xs text-ink/55">
                    {c.channel === "web" ? "Website" : "WhatsApp"} ·{" "}
                    {new Date(c.updated_at).toLocaleString()}
                  </p>
                </button>
              ))}
              {!visible.length && (
                <p className="p-5 text-sm text-ink/60">
                  Conversations will appear here when a visitor sends a message.
                </p>
              )}
            </div>
            <p className="p-3 text-xs text-ink/55">
              Showing the 200 most recently updated conversations.
            </p>
          </aside>
          <section
            className={`${selected ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col`}
            aria-label="Conversation"
          >
            {!active ? (
              <div className="grid flex-1 place-items-center p-8 text-center text-ink/55">
                <div>
                  <MessageCircle className="mx-auto mb-3" />
                  <p>
                    {selected
                      ? "Loading conversation…"
                      : "Choose a conversation to read and reply."}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 p-4">
                  <div className="flex items-center gap-2">
                    <button
                      disabled={busy}
                      onClick={() => setSelected(null)}
                      className="p-2 md:hidden"
                      aria-label="Back to conversations"
                    >
                      <ArrowLeft size={20} />
                    </button>
                    <div>
                      <h2 className="font-semibold">
                        {active.conversation.name}
                      </h2>
                      <p className="text-xs text-ink/60">
                        {active.conversation.channel === "web"
                          ? "Website"
                          : "WhatsApp"}{" "}
                        · {active.conversation.contact}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 text-xs">
                    <button
                      disabled={busy}
                      onClick={() =>
                        void changeConversation({
                          botEnabled: !active.conversation.bot_enabled,
                        })
                      }
                      className="rounded-full border border-ink/20 px-3 py-2"
                    >
                      {active.conversation.bot_enabled
                        ? "Pause bot"
                        : "Resume bot"}
                    </button>
                    <button
                      disabled={busy}
                      onClick={() =>
                        void changeConversation({
                          status:
                            active.conversation.status === "open"
                              ? "closed"
                              : "open",
                        })
                      }
                      className="rounded-full border border-ink/20 px-3 py-2"
                    >
                      {active.conversation.status === "open"
                        ? "Mark closed"
                        : "Reopen"}
                    </button>
                  </div>
                </div>
                <div
                  role="log"
                  aria-live="polite"
                  aria-label="Conversation messages"
                  className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 md:p-6"
                >
                  <p className="text-center text-xs text-ink/50">
                    Latest 200 messages
                  </p>
                  {active.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`max-w-[85%] rounded-2xl p-4 ${m.author === "visitor" ? "bg-white" : "ml-auto bg-ink text-white"}`}
                    >
                      <p className="mb-2 text-xs opacity-60">
                        {m.author === "visitor"
                          ? active.conversation.name
                          : m.author === "bot"
                            ? "Automatic reply"
                            : "Team"}{" "}
                        · {new Date(m.created_at).toLocaleString()}
                      </p>
                      <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                        {m.body}
                      </p>
                      {m.author !== "visitor" && (
                        <p className="mt-2 text-xs opacity-75">
                          {m.delivery}
                          {m.error ? ` — ${m.error}` : ""}
                        </p>
                      )}
                    </div>
                  ))}
                  <div ref={end} />
                </div>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void send();
                  }}
                  className="border-t border-ink/10 bg-white p-4"
                >
                  {expired && (
                    <p className="mb-3 text-sm text-amber-800">
                      The WhatsApp 24-hour reply window has expired. Wait for a
                      new customer message.
                    </p>
                  )}
                  <label className="sr-only" htmlFor="staff-reply">
                    Reply
                  </label>
                  <div className="flex gap-3">
                    <textarea
                      id="staff-reply"
                      rows={3}
                      maxLength={4000}
                      required
                      value={body}
                      onChange={(event) => setBody(event.target.value)}
                      placeholder="Write a reply…"
                      className={`${inputClass} resize-none`}
                    />
                    <button
                      disabled={busy || expired || !body.trim()}
                      className="flex shrink-0 items-center gap-2 rounded-xl bg-ink px-5 text-white disabled:opacity-40"
                    >
                      <Send size={18} />
                      <span className="hidden sm:inline">Send</span>
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-ink/55">
                    Sending a staff reply pauses automatic replies for this
                    conversation.
                  </p>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
