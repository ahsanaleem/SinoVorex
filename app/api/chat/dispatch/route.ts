import { NextRequest } from "next/server";
import { failure, json, safeEqual } from "@/lib/chat/server";
import { dispatch, whatsappConfigured } from "@/lib/chat/whatsapp";
export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (
    !secret ||
    !safeEqual(req.headers.get("authorization") || "", `Bearer ${secret}`)
  )
    return json({ error: "Unauthorized." }, 401);
  try {
    if (!whatsappConfigured())
      return json({ error: "WhatsApp is not configured." }, 503);
    await dispatch();
    return json({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
