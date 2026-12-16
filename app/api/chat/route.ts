import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";
import {
  ChatError,
  configured,
  db,
  failure,
  field,
  input,
  json,
  messages,
  rateLimit,
  rpc,
  sameOrigin,
  session,
  setSession,
  uuid,
  type Conversation,
} from "@/lib/chat/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    if (!configured()) return json({ available: false, messages: [] });
    const visitor = session(req, "visitor");
    if (!visitor) {
      const response = json({ available: true, messages: [] });
      setSession(response, "visitor");
      return response;
    }
    const rows = await db<Conversation[]>(
      `chat_conversations?channel=eq.web&external_key=eq.${uuid(visitor)}`,
    );
    return json({
      available: true,
      messages: rows[0] ? await messages(rows[0].id) : [],
    });
  } catch (error) {
    return failure(error);
  }
}
export async function POST(req: NextRequest) {
  try {
    sameOrigin(req);
    const data = await input(req);
    if (data.website) throw new ChatError("Request rejected.");
    await rateLimit(req, "web-chat", 20);
    const visitor = session(req, "visitor") || randomUUID();
    const id = await rpc<string>("chat_receive", {
      p_channel: "web",
      p_key: visitor,
      p_name: field(data.name || "Visitor", 120),
      p_contact:
        typeof data.contact === "string" ? data.contact.slice(0, 200) : "",
      p_body: field(data.body),
      p_request: `web:${visitor}:${uuid(data.requestId)}`,
      p_at: new Date().toISOString(),
    });
    const response = json({ available: true, messages: await messages(id) });
    setSession(response, "visitor", visitor);
    return response;
  } catch (error) {
    return failure(error);
  }
}
