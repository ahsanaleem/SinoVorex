# Connect chat and the team inbox

The visitor widget supports website conversations and a WhatsApp link. Staff use `/inbox` to read both channels, reply, close conversations, pause the bot, and edit automatic replies. Conversations from the two channels remain separate even when a visitor supplies the same phone number. The inbox shows the latest 200 conversations and latest 200 messages per conversation. Older records remain in the database.

## Connect storage and the inbox

1. Create a Supabase project in a region suitable for your business and visitors.
2. Run `supabase/chat.sql` once in the Supabase SQL editor. It creates tables, transactional message handling, rate limiting, and private permissions. For an existing installation, apply reviewed migrations instead of rerunning table creation.
3. Enable the project's Data API for the `public` schema. Copy the project URL and a server secret API key from Supabase settings.
4. Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` to `.env.local` and your hosting environment. Use the current `sb_secret_...` server key. These keys must stay server-side.
5. Generate distinct random values for `CHAT_SESSION_SECRET` (at least 32 characters), `CHAT_ADMIN_PASSWORD` (at least 16 characters), and `CRON_SECRET`. A password manager can generate these. A Node command that generates one random value is `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
6. Set `NEXT_PUBLIC_SITE_URL` to the exact public HTTPS origin. For local development, use `http://localhost:3000`.
7. Restart the server or redeploy. Open `/inbox` and sign in with `CHAT_ADMIN_PASSWORD`.
8. Send a website chat message in a separate browser profile. Confirm it appears in the inbox, then send a staff reply and confirm the visitor receives it.

The inbox uses one shared staff password and signed, HTTP-only sessions lasting eight hours. Rotate both the password and `CHAT_SESSION_SECRET` to revoke existing sessions. Rotating the session secret also disconnects visitor browser sessions. The database uses row-level security with access reserved for server routes. The browser receives no Supabase credential.

Without database configuration, the visitor widget provides WhatsApp and email links and explains that website chat is being connected. Messages are never represented as saved while storage is unavailable.

## Connect WhatsApp

1. Create or use a Meta business portfolio and developer app with WhatsApp Cloud API enabled. Complete Meta's current business/phone-number onboarding. Start with the test number and recipients provided by Meta.
2. Set `WHATSAPP_PHONE_NUMBER_ID` to the API phone-number ID. Set `WHATSAPP_ACCESS_TOKEN` to a suitable server/system-user token with messaging access to that number. Set `WHATSAPP_APP_SECRET` to the Meta app secret.
3. Set `WHATSAPP_GRAPH_VERSION` to the Graph API version supported by your app, including the `v` prefix, such as `v26.0` if available for your app. Follow Meta's version migration schedule.
4. Set a random `WHATSAPP_VERIFY_TOKEN`. Deploy the app with these variables.
5. In Meta's webhook configuration, use `https://sinovorex.com/api/whatsapp/webhook` as the callback URL and the same verification token. Subscribe to the WhatsApp `messages` field and ensure the app is subscribed to your WhatsApp Business Account.
6. Send a message to the connected number from a test customer. Confirm the incoming text, automatic reply, and delivery status appear in `/inbox`.
7. Confirm the public WhatsApp contact in `components/sinovorex/data.ts` matches the number you onboarded. Changing an existing WhatsApp app number to API use depends on Meta's migration/coexistence options. Complete that onboarding before changing the public contact link.

The webhook verifies Meta's SHA-256 signature and accepts events only for the configured phone-number ID. Repeated webhook deliveries use the same message key and do not create duplicate messages or bot replies.

## Automatic replies and queued delivery

Website replies are stored in the same transaction as the visitor message. WhatsApp replies enter an outbox and are dispatched by webhook and staff-reply requests. Add a recurring job to call `GET https://sinovorex.com/api/chat/dispatch` with `Authorization: Bearer <CRON_SECRET>` every minute to drain queued messages after interruptions or bursts. Use a scheduler supported by your hosting plan. The route claims up to three messages per request and supports a 60-second execution allowance.

For Vercel Cron, add the route and schedule to your existing `vercel.json` after checking the plan's minimum schedule interval. Vercel sends the configured `CRON_SECRET` as the Authorization bearer token. For another scheduler, configure that header explicitly. Avoid query-string secrets.

The default automation covers a first-message greeting, pricing/quote questions, shipping questions, minimum-order questions, and human handoff. Staff can edit these texts and disable future greetings/FAQs under **Auto replies**. Human/agent/person/stop keywords pause that conversation's bot. Staff replies also pause it. Pausing a conversation or taking it over cancels queued bot replies that have not started sending. Resume it from the conversation header when appropriate. These are predefined English keyword rules.

WhatsApp free-form messages are sent only within 24 hours of the latest incoming customer message. Outside this window, the inbox asks staff to wait for a new message. Approved-template campaigns and scheduled promotional follow-ups are outside this implementation.

Messages move through pending, sending, sent, delivered, read, failed, or unknown states. A network timeout can occur after Meta accepts a send, so ambiguous sends are marked unknown and are not automatically resent. Check delivery in WhatsApp before manually sending again. Meta's status webhooks can reconcile an unknown status. Requests interrupted during sending are marked unknown by the next worker run after two minutes. Configure the worker before production use.

Text replies are supported. Incoming image, audio, document, reaction, or other unsupported events appear as labelled placeholders. Media downloading and outgoing attachments are not implemented. View those through your connected WhatsApp tooling where available.

## Verify before enabling customer traffic

Run `node --test tests/chat-security.test.cjs` for the session and route security regression checks. Run `supabase/chat.test.sql` after `chat.sql` in a disposable PostgreSQL database for transactional regression checks. The SQL tests roll back their test records.

- Check an unauthenticated `/api/inbox` request returns 401.
- Confirm anonymous Supabase API access cannot read any `chat_*` table or call the chat functions.
- Send a website message, retry it with the same request ID, and confirm there is one visitor message and at most one automatic reply.
- Confirm another browser profile cannot see the first visitor's messages.
- Test human handoff, staff replies, closing/reopening a conversation, and editing auto replies.
- Replay a signed WhatsApp webhook and confirm it is deduplicated. Reject a webhook with an invalid signature.
- Test an expired WhatsApp reply window and an invalid Meta token. Confirm errors remain visible in the inbox.
- Confirm the scheduled dispatch endpoint rejects an incorrect bearer secret.
- Review the privacy page and choose the database region and retention practices appropriate to your business. Deleting a conversation in Supabase deletes its messages through the foreign-key cascade.

## Provider references

- [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys)
- [Supabase API security](https://supabase.com/docs/guides/api/securing-your-api)
- [Meta service messages and customer-service windows](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages)
- [Meta webhook signature verification](https://developers.facebook.com/docs/graph-api/webhooks/getting-started)
