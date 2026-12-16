const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const ts = require("typescript");
const { NextRequest } = require("next/server");

// Load route modules without starting Next.js or contacting a provider.
const cache = new Map();
function load(relativePath) {
  const filename = path.resolve(__dirname, "..", relativePath);
  if (cache.has(filename)) return cache.get(filename).exports;
  const module = { exports: {} };
  cache.set(filename, module);
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const localRequire = (name) => {
    if (name === "server-only") return {};
    if (name.startsWith("@/")) return load(`${name.slice(2)}.ts`);
    if (name.startsWith("."))
      return load(
        path.relative(
          path.resolve(__dirname, ".."),
          path.resolve(path.dirname(filename), `${name}.ts`),
        ),
      );
    return require(name);
  };
  vm.runInThisContext(`(function(require,module,exports){${compiled}\n})`, {
    filename,
  })(localRequire, module, module.exports);
  return module.exports;
}

test("chat sessions, route access, origins, signatures and dispatch authorization", async () => {
  const previous = { ...process.env };
  const originalFetch = global.fetch;
  try {
    process.env.CHAT_SESSION_SECRET = crypto.randomBytes(32).toString("hex");
    process.env.NEXT_PUBLIC_SITE_URL = "https://example.test";
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SECRET_KEY;
    delete process.env.WHATSAPP_ACCESS_TOKEN;
    const server = load("lib/chat/server.ts");
    const response = server.json({ ok: true });
    const id = crypto.randomUUID();
    server.setSession(response, "visitor", id);
    const token = response.cookies.get("sv_chat_visitor").value;
    const request = (cookie) =>
      new NextRequest("https://example.test/api/chat", { headers: { cookie } });
    assert.equal(
      server.session(request(`sv_chat_visitor=${token}`), "visitor"),
      id,
    );
    assert.equal(
      server.session(
        request(`sv_chat_visitor=${token.slice(0, -1)}z`),
        "visitor",
      ),
      null,
    );
    assert.equal(
      server.session(request(`sv_chat_admin=${token}`), "admin"),
      null,
    );
    assert.throws(() => server.requireAdmin(request("")), /sign in/);
    assert.throws(
      () =>
        server.sameOrigin(
          new NextRequest("https://example.test/api/inbox", {
            headers: { origin: "https://attacker.invalid" },
          }),
        ),
      /origin/,
    );

    const inbox = load("app/api/inbox/route.ts");
    assert.equal(
      (await inbox.GET(new NextRequest("https://example.test/api/inbox")))
        .status,
      401,
    );
    const chat = load("app/api/chat/route.ts");
    assert.equal((await (await chat.GET(request(""))).json()).available, false);
    assert.equal(
      (
        await chat.POST(
          new NextRequest("https://example.test/api/chat", {
            method: "POST",
            headers: { origin: "https://attacker.invalid" },
            body: "{}",
          }),
        )
      ).status,
      403,
    );

    process.env.WHATSAPP_VERIFY_TOKEN = "test-verification";
    process.env.WHATSAPP_APP_SECRET = "test-app-secret";
    process.env.WHATSAPP_PHONE_NUMBER_ID = "12345";
    const webhook = load("app/api/whatsapp/webhook/route.ts");
    assert.equal(
      (
        await webhook.GET(
          new NextRequest(
            "https://example.test/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=42",
          ),
        )
      ).status,
      403,
    );
    assert.equal(
      await (
        await webhook.GET(
          new NextRequest(
            "https://example.test/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=test-verification&hub.challenge=42",
          ),
        )
      ).text(),
      "42",
    );
    const payload = JSON.stringify({
      object: "whatsapp_business_account",
      entry: [],
    });
    const signature =
      "sha256=" +
      crypto
        .createHmac("sha256", process.env.WHATSAPP_APP_SECRET)
        .update(payload)
        .digest("hex");
    assert.equal(
      (
        await webhook.POST(
          new NextRequest("https://example.test/api/whatsapp/webhook", {
            method: "POST",
            body: payload,
          }),
        )
      ).status,
      403,
    );
    assert.equal(
      (
        await webhook.POST(
          new NextRequest("https://example.test/api/whatsapp/webhook", {
            method: "POST",
            headers: { "x-hub-signature-256": signature },
            body: payload,
          }),
        )
      ).status,
      200,
    );

    const worker = load("app/api/chat/dispatch/route.ts");
    process.env.CRON_SECRET = "test-cron-secret";
    assert.equal(
      (
        await worker.GET(
          new NextRequest("https://example.test/api/chat/dispatch"),
        )
      ).status,
      401,
    );

    // Replay payloads must use the same persistence key for transaction-level deduplication.
    const received = [];
    process.env.SUPABASE_URL = "https://database.invalid";
    process.env.SUPABASE_SECRET_KEY = "test-server-key";
    global.fetch = async (url, options) => {
      assert.match(String(url), /\/rpc\/chat_receive$/);
      received.push(JSON.parse(options.body));
      return new Response(JSON.stringify(id), { status: 200 });
    };
    const event = JSON.stringify({
      object: "whatsapp_business_account",
      entry: [
        {
          changes: [
            {
              field: "messages",
              value: {
                metadata: { phone_number_id: "12345" },
                messages: [
                  {
                    id: "wamid.test",
                    from: "15550000001",
                    timestamp: "1790000000",
                    type: "text",
                    text: { body: "Hello" },
                  },
                ],
              },
            },
          ],
        },
      ],
    });
    const eventSignature =
      "sha256=" +
      crypto
        .createHmac("sha256", process.env.WHATSAPP_APP_SECRET)
        .update(event)
        .digest("hex");
    for (let i = 0; i < 2; i++)
      assert.equal(
        (
          await webhook.POST(
            new NextRequest("https://example.test/api/whatsapp/webhook", {
              method: "POST",
              headers: { "x-hub-signature-256": eventSignature },
              body: event,
            }),
          )
        ).status,
        200,
      );
    assert.equal(received.length, 2);
    assert.equal(received[0].p_request, received[1].p_request);
    assert.equal(received[0].p_key, "15550000001");
  } finally {
    global.fetch = originalFetch;
    for (const key of Object.keys(process.env))
      if (!(key in previous)) delete process.env[key];
    Object.assign(process.env, previous);
  }
});
