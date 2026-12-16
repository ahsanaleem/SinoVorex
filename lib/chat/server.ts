import "server-only";
import {
  createHash,
  createHmac,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export type Conversation = {
  id: string;
  channel: "web" | "whatsapp";
  external_key: string;
  name: string;
  contact: string;
  status: "open" | "closed";
  bot_enabled: boolean;
  last_inbound_at: string | null;
  updated_at: string;
};
export type Message = {
  id: string;
  conversation_id: string;
  author: "visitor" | "agent" | "bot";
  body: string;
  delivery: string;
  error: string | null;
  created_at: string;
};
export class ChatError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
export function configured() {
  return Boolean(
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_SECRET_KEY &&
    (process.env.CHAT_SESSION_SECRET?.length ?? 0) >= 32,
  );
}
export async function db<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  if (!configured())
    throw new ChatError(
      "Chat is being set up. Please contact us on WhatsApp or email.",
      503,
    );
  const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: {
      apikey: process.env.SUPABASE_SECRET_KEY!,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!response.ok)
    throw new ChatError(
      "Message storage is unavailable. Please try again.",
      503,
    );
  const text = await response.text();
  return text ? (JSON.parse(text) as T) : (undefined as T);
}
export function rpc<T>(name: string, body: unknown) {
  return db<T>(`rpc/${name}`, "POST", body);
}
export function safeEqual(left: string, right: string) {
  return timingSafeEqual(
    createHash("sha256").update(left).digest(),
    createHash("sha256").update(right).digest(),
  );
}
function signature(value: string) {
  const secret = process.env.CHAT_SESSION_SECRET;
  if (!secret || secret.length < 32)
    throw new ChatError("Chat session configuration is missing.", 503);
  return createHmac("sha256", secret).update(value).digest("hex");
}
export function session(req: NextRequest, scope: "visitor" | "admin") {
  const token = req.cookies.get(`sv_chat_${scope}`)?.value;
  if (!token) return null;
  const [id, expiry, mac] = token.split(".");
  if (
    !id ||
    !expiry ||
    !mac ||
    Number(expiry) < Date.now() ||
    !Number.isFinite(Number(expiry))
  )
    return null;
  return safeEqual(mac, signature(`${scope}:${id}.${expiry}`)) ? id : null;
}
export function setSession(
  res: NextResponse,
  scope: "visitor" | "admin",
  id: string = randomUUID(),
) {
  const seconds = scope === "admin" ? 8 * 3600 : 30 * 86400;
  const payload = `${id}.${Date.now() + seconds * 1000}`;
  res.cookies.set(
    `sv_chat_${scope}`,
    `${payload}.${signature(`${scope}:${payload}`)}`,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: seconds,
    },
  );
}
export function requireAdmin(req: NextRequest) {
  if (!session(req, "admin"))
    throw new ChatError("Please sign in to the inbox.", 401);
}
export function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  const expected = new URL(process.env.NEXT_PUBLIC_SITE_URL || req.url).origin;
  if (
    !origin ||
    (origin !== expected &&
      !(
        process.env.NODE_ENV !== "production" &&
        origin === new URL(req.url).origin
      ))
  ) {
    throw new ChatError("Request origin was rejected.", 403);
  }
}
export async function rateLimit(
  req: NextRequest,
  action: string,
  limit = 30,
  seconds = 60,
) {
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  const key = createHash("sha256").update(`${action}:${ip}`).digest("hex");
  if (
    !(await rpc<boolean>("chat_rate_limit", {
      p_key: key,
      p_limit: limit,
      p_seconds: seconds,
    }))
  ) {
    throw new ChatError("Too many requests. Please wait and try again.", 429);
  }
}
export async function input(req: NextRequest) {
  const raw = await req.text();
  if (raw.length > 20000) throw new ChatError("Message is too large.", 413);
  try {
    const value = JSON.parse(raw);
    if (value && typeof value === "object" && !Array.isArray(value))
      return value as Record<string, unknown>;
  } catch {
    /* Report a safe validation error. */
  }
  throw new ChatError("Invalid request.");
}
export function field(value: unknown, max = 4000) {
  if (typeof value !== "string" || !value.trim() || value.length > max)
    throw new ChatError(`Enter a value between 1 and ${max} characters.`);
  return value.trim();
}
export function uuid(value: unknown) {
  const id = field(value, 36);
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id,
    )
  )
    throw new ChatError("Invalid identifier.");
  return id;
}
export const json = (value: unknown, status = 200) =>
  NextResponse.json(value, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
export function failure(error: unknown) {
  return json(
    {
      error:
        error instanceof ChatError
          ? error.message
          : "Chat is temporarily unavailable. Please try again.",
    },
    error instanceof ChatError ? error.status : 503,
  );
}
export async function messages(conversation: string) {
  // Fetch the latest messages, then display them chronologically.
  const rows = await db<Message[]>(
    `chat_messages?conversation_id=eq.${conversation}&order=created_at.desc,id.desc&limit=200`,
  );
  return rows.reverse();
}
export async function conversation(id: string) {
  const rows = await db<Conversation[]>(`chat_conversations?id=eq.${uuid(id)}`);
  if (!rows[0]) throw new ChatError("Conversation not found.", 404);
  return rows[0];
}
