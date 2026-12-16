import { NextRequest } from "next/server";
import {
  ChatError,
  conversation,
  db,
  failure,
  field,
  input,
  json,
  messages,
  rateLimit,
  requireAdmin,
  rpc,
  safeEqual,
  sameOrigin,
  setSession,
  uuid,
} from "@/lib/chat/server";
import { dispatch, whatsappConfigured } from "@/lib/chat/whatsapp";
export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    requireAdmin(req);
    const id = req.nextUrl.searchParams.get("conversation");
    if (id)
      return json({
        conversation: await conversation(id),
        messages: await messages(uuid(id)),
      });
    return json({
      conversations: await db(
        "chat_conversations?order=updated_at.desc&limit=200",
      ),
      settings: (await db<object[]>("chat_settings?id=eq.1"))[0],
      whatsappReady: whatsappConfigured(),
    });
  } catch (error) {
    return failure(error);
  }
}
export async function POST(req: NextRequest) {
  try {
    sameOrigin(req);
    const data = await input(req);
    if (data.action === "login") {
      await rateLimit(req, "inbox-login", 10, 900);
      const password = process.env.CHAT_ADMIN_PASSWORD;
      if (!password || password.length < 16)
        throw new ChatError(
          "Set an inbox password of at least 16 characters on the server.",
          503,
        );
      if (!safeEqual(field(data.password, 500), password))
        throw new ChatError("Incorrect password.", 401);
      const response = json({ ok: true });
      setSession(response, "admin");
      return response;
    }
    requireAdmin(req);
    if (data.action === "logout") {
      const response = json({ ok: true });
      response.cookies.delete("sv_chat_admin");
      return response;
    }
    if (data.action === "settings") {
      const settings: Record<string, string | boolean> = {
        enabled: data.enabled === true,
      };
      for (const key of ["welcome", "pricing", "shipping", "moq", "handoff"])
        settings[key] = field(data[key]);
      await db("chat_settings?id=eq.1", "PATCH", settings);
      return json({ ok: true });
    }
    const c = await conversation(uuid(data.conversationId));
    if (data.action === "update") {
      await rpc("chat_update", {
        p_conversation: c.id,
        p_bot: typeof data.botEnabled === "boolean" ? data.botEnabled : null,
        p_status: data.status === "open" || data.status === "closed" ? data.status : null,
      });
      return json({ ok: true });
    }
    if (data.action !== "reply") throw new ChatError("Unknown inbox action.");
    if (c.channel === "whatsapp") {
      if (!whatsappConfigured())
        throw new ChatError("Connect WhatsApp before sending a reply.", 503);
      if (
        !c.last_inbound_at ||
        Date.now() - Date.parse(c.last_inbound_at) >= 86400000
      )
        throw new ChatError(
          "The WhatsApp reply window has expired. Wait for a new customer message.",
        );
    }
    await rpc("chat_reply", {
      p_conversation: c.id,
      p_body: field(data.body),
      p_request: `agent:${c.id}:${uuid(data.requestId)}`,
    });
    await dispatch(c.id);
    return json({ messages: await messages(c.id) });
  } catch (error) {
    return failure(error);
  }
}
