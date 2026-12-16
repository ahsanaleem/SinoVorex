import { createHmac } from "node:crypto";
import { NextRequest } from "next/server";
import { failure, json, rpc, safeEqual } from "@/lib/chat/server";
import { dispatch } from "@/lib/chat/whatsapp";
export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

type MetaMessage = {
  id?: string;
  from?: string;
  timestamp?: string;
  type?: string;
  text?: { body?: string };
  button?: { text?: string };
  interactive?: {
    button_reply?: { title?: string };
    list_reply?: { title?: string };
  };
};
type MetaValue = {
  metadata?: { phone_number_id?: string };
  contacts?: { wa_id?: string; profile?: { name?: string } }[];
  messages?: MetaMessage[];
  statuses?: {
    id?: string;
    status?: string;
    biz_opaque_callback_data?: string;
  }[];
};

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams;
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (
    !token ||
    query.get("hub.mode") !== "subscribe" ||
    !safeEqual(query.get("hub.verify_token") || "", token)
  )
    return json({ error: "Verification rejected." }, 403);
  return new Response(query.get("hub.challenge") || "", {
    headers: { "Content-Type": "text/plain" },
  });
}
export async function POST(req: NextRequest) {
  try {
    const secret = process.env.WHATSAPP_APP_SECRET;
    if (!secret || !process.env.WHATSAPP_PHONE_NUMBER_ID)
      return json({ error: "WhatsApp is not configured." }, 503);
    const raw = await req.text();
    if (raw.length > 1000000) return json({ error: "Payload too large." }, 413);
    const signature = `sha256=${createHmac("sha256", secret).update(raw).digest("hex")}`;
    if (!safeEqual(req.headers.get("x-hub-signature-256") || "", signature))
      return json({ error: "Invalid signature." }, 403);
    const payload = JSON.parse(raw) as {
      object?: string;
      entry?: { changes?: { field?: string; value?: MetaValue }[] }[];
    };
    if (payload.object !== "whatsapp_business_account")
      return json({ ok: true });
    for (const entry of payload.entry || []) {
      for (const change of entry.changes || []) {
        const value = change.value;
        if (
          change.field !== "messages" ||
          value?.metadata?.phone_number_id !==
            process.env.WHATSAPP_PHONE_NUMBER_ID
        )
          continue;
        for (const message of value.messages || []) {
          if (
            !message.id ||
            !message.from ||
            !Number.isFinite(Number(message.timestamp))
          )
            continue;
          const contact = value.contacts?.find(
            (item) => item.wa_id === message.from,
          );
          const body =
            message.text?.body ||
            message.button?.text ||
            message.interactive?.button_reply?.title ||
            message.interactive?.list_reply?.title ||
            `[${message.type || "Unsupported"} message received. Open WhatsApp to view this attachment or event.]`;
          await rpc("chat_receive", {
            p_channel: "whatsapp",
            p_key: message.from,
            p_name: contact?.profile?.name || message.from,
            p_contact: message.from,
            p_body: body.slice(0, 4000),
            p_request: `wa:${message.id}`,
            p_at: new Date(Number(message.timestamp) * 1000).toISOString(),
          });
        }
        for (const status of value.statuses || []) {
          if (!status.id || !status.status) continue;
          const callback = status.biz_opaque_callback_data;
          const messageId =
            callback && /^[0-9a-f-]{36}$/i.test(callback) ? callback : null;
          await rpc("chat_delivery", {
            p_external: status.id,
            p_message: messageId,
            p_status: status.status,
          });
        }
      }
    }
    await dispatch();
    return json({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
