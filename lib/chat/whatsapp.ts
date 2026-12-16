import "server-only";
import { conversation, db, rpc, type Message } from "./server";

export function whatsappConfigured() {
  return Boolean(
    process.env.WHATSAPP_ACCESS_TOKEN &&
    process.env.WHATSAPP_PHONE_NUMBER_ID &&
    /^v\d+\.0$/.test(process.env.WHATSAPP_GRAPH_VERSION || ""),
  );
}
export async function dispatch(conversationId: string | null = null) {
  if (!whatsappConfigured()) return;
  const queue = await rpc<Message[]>("chat_claim", {
    p_conversation: conversationId,
  });
  for (const message of queue) {
    const c = await conversation(message.conversation_id);
    if (
      c.channel !== "whatsapp" ||
      !c.last_inbound_at ||
      Date.now() - Date.parse(c.last_inbound_at) >= 86400000
    ) {
      await db(`chat_messages?id=eq.${message.id}`, "PATCH", {
        delivery: "failed",
        error:
          "WhatsApp reply window expired. Wait for a new customer message.",
      });
      continue;
    }
    try {
      const response = await fetch(
        `https://graph.facebook.com/${process.env.WHATSAPP_GRAPH_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          method: "POST",
          signal: AbortSignal.timeout(15000),
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: c.external_key,
            type: "text",
            text: { body: message.body },
            biz_opaque_callback_data: message.id,
          }),
        },
      );
      const result = await response.json();
      if (response.ok && result.messages?.[0]?.id) {
        // A delivery webhook can arrive before this response. Do not downgrade its status.
        await rpc("chat_delivery", {
          p_external: result.messages[0].id,
          p_message: message.id,
          p_status: "sent",
        });
      } else {
        await db(
          `chat_messages?id=eq.${message.id}&delivery=eq.sending`,
          "PATCH",
          {
            delivery: response.status >= 500 ? "unknown" : "failed",
            error: `WhatsApp rejected or could not confirm the send (HTTP ${response.status}). Check the account and delivery status.`,
          },
        );
      }
    } catch {
      // A timeout may occur after Meta accepted the message. Never retry an ambiguous send automatically.
      await db(
        `chat_messages?id=eq.${message.id}&delivery=eq.sending`,
        "PATCH",
        {
          delivery: "unknown",
          error:
            "Delivery could not be confirmed. Check WhatsApp before sending again.",
        },
      );
    }
  }
}
