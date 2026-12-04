Warning: truncated output (original token count: 72176)
Total output lines: 3787

var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// lib/common.js
var ENV = {};
var setEnv = /* @__PURE__ */ __name((e) => {
  ENV = e || {};
}, "setEnv");
var env = /* @__PURE__ */ __name((k, d = "") => String(ENV[k] ?? d).trim(), "env");
var json = /* @__PURE__ */ __name((status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra } }), "json");
var DEFAULT_ASSISTANT_ALLOWED_ORIGINS = ["https://bymarccc.com", "https://bymarccc-test.pages.dev"];
function checkOrigin(request) {
  const configured = env("ASSISTANT_ALLOWED_ORIGINS").split(",").map((s) => s.trim()).filter(Boolean);
  // Fail closed, not open: when the env var isn't set in Cloudflare, fall back to the site's own
  // known origins instead of allowing every origin. This was previously `if (!allowed.length) return
  // true`, which meant a missing/misconfigured env var silently disabled the origin check in
  // production. Setting ASSISTANT_ALLOWED_ORIGINS explicitly in Cloudflare still overrides this list.
  const allowed = configured.length ? configured : DEFAULT_ASSISTANT_ALLOWED_ORIGINS;
  const origin = request.headers.get("origin") || "";
  return allowed.includes(origin);
}
__name(checkOrigin, "checkOrigin");
var buckets = /* @__PURE__ */ new Map();
function rateLimit(request, limitPerMin = Number(env("ASSISTANT_RATE_LIMIT_PER_MIN", "20"))) {
  const ip = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "anon").split(",")[0].trim();
  const now = Date.now(), win = 6e4;
  const b = buckets.get(ip) || { t: now, n: 0 };
  if (now - b.t > win) {
    b.t = now;
    b.n = 0;
  }
  b.n += 1;
  buckets.set(ip, b);
  if (buckets.size > 5e3) buckets.clear();
  return b.n <= limitPerMin;
}
__name(rateLimit, "rateLimit");
function guard(request, { methods = ["POST"] } = {}) {
  if (!methods.includes(request.method)) return json(405, { error: "Method not allowed" });
  if (!checkOrigin(request)) return json(403, { error: "Forbidden origin" });
  if (!rateLimit(request)) return json(429, { error: "Too many requests. Please wait a moment." });
  if (!env("OPENAI_API_KEY")) return json(503, { error: "ASSISTANT_NOT_CONFIGURED" });
  return null;
}
__name(guard, "guard");
async function openai(path, body, { timeoutMs = 6e4, form = null } = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(`https://api.openai.com/v1/${path}`, {
      method: "POST",
      signal: ctrl.signal,
      headers: form ? { Authorization: `Bearer ${env("OPENAI_API_KEY")}` } : { Authorization: `Bearer ${env("OPENAI_API_KEY")}`, "Content-Type": "application/json" },
      body: form || JSON.stringify(body)
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = data?.error?.message || `OpenAI ${r.status}`;
      const e = new Error(msg);
      e.status = r.status;
      e.code = data?.error?.code || null;
      e.param = data?.error?.param || null;
      throw e;
    }
    return data;
  } finally {
    clearTimeout(t);
  }
}
__name(openai, "openai");
async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
__name(readJson, "readJson");

// lib/stripe.js — dynamic Stripe Checkout (real multi-item cart, real card payments)
function stripeFormEncode(obj, prefix, out) {
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => stripeFormEncode(v, `${prefix}[${i}]`, out));
  } else if (obj && typeof obj === "object") {
    for (const k of Object.keys(obj)) {
      const val = obj[k];
      if (val === void 0 || val === null || val === "") continue;
      stripeFormEncode(val, prefix ? `${prefix}[${k}]` : k, out);
    }
  } else {
    out.append(prefix, String(obj));
  }
}
__name(stripeFormEncode, "stripeFormEncode");
async function stripeRequest(path, { method = "GET", params, idempotencyKey } = {}) {
  const key = env("STRIPE_SECRET_KEY");
  if (!key) {
    const e = new Error("STRIPE_NOT_CONFIGURED");
    e.status = 503;
    throw e;
  }
  const body = new URLSearchParams();
  if (params) stripeFormEncode(params, "", body);
  const headers = { Authorization: `Bearer ${key}` };
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  let url = `https://api.stripe.com/v1/${path}`;
  if (method === "GET") {
    if (params) url += `?${body.toString()}`;
  } else {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
  }
  const r = await fetch(url, {
    method,
    headers,
    body: method === "GET" ? void 0 : body.toString()
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(data?.error?.message || `Stripe ${r.status}`);
    e.status = r.status;
    throw e;
  }
  return data;
}
__name(stripeRequest, "stripeRequest");
function stripeGuard(request) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!checkOrigin(request)) return json(403, { error: "Forbidden origin" });
  if (!rateLimit(request)) return json(429, { error: "Too many requests. Please wait a moment." });
  if (!env("STRIPE_SECRET_KEY")) return json(503, { error: "STRIPE_NOT_CONFIGURED" });
  return null;
}
__name(stripeGuard, "stripeGuard");
async function checkoutCreate(request, origin) {
  const g = stripeGuard(request);
  if (g) return g;
  const body = await readJson(request);
  if (!body) return json(400, { error: "Invalid JSON" });
  const items = Array.isArray(body.items) ? body.items : [];
  if (!items.length) return json(400, { error: "Empty bag" });
  const c = body.customer || {};
  // geo pricing: the shipping country decides currency, markup and shipping (Romania = RON exactly as before)
  const geoCC = geoCountryCode(c.country) || "RO";
  const rule = geoRule(geoCC, await geoRates());
  const currency = rule.cur.toLowerCase();
  // customer account: tier / referral discount, free shipping, store credit (all decided here, never in the browser)
  const actx = await acctCheckoutContext(request).catch(() => null);
  const pct = actx ? actx.pct : 0;
  try { items.splice(0, items.length, ...(await acctTrustedRon(items))); } catch {}
  let order_id;
  try { order_id = await assignOrderNumber(body.order_id, "card"); }
  catch (e) { console.error("order number failed", String(e && e.message || e)); return json(503, { error: "ORDER_NUMBER_FAILED" }); }
  const metaBase = {
    order_id,
    full_name: String(c.full_name || "").slice(0, 200),
    phone: String(c.phone || "").slice(0, 60),
    address: String(c.address || "").slice(0, 200),
    apartment: String(c.apartment || "").slice(0, 100),
    city: String(c.city || "").slice(0, 100),
    postal_code: String(c.postal_code || "").slice(0, 30),
    country: String(c.country || "").slice(0, 60),
    billing: String(c.billing || "").slice(0, 60),
    items_summary: String(body.items_summary || "").slice(0, 480)
  };
  const addTo = await verifyAddTo(body.addto).catch(() => null);
  const shipping = addTo || (actx && actx.freeShip) ? 0 : rule.ship;
  if (addTo) metaBase.add_to = addTo.id;
  metaBase.geo_cc = rule.cc; metaBase.geo_cur = rule.cur; metaBase.geo_fx = String(rule.fx); metaBase.geo_ship = String(shipping);
  const shippingMinor = shipping > 0 ? Math.round(shipping * 100) : 0;
  // Server-side total, in minor units (bani) — never trust a client-sent total for what gets charged.
  const itemsTotalMinor = items.slice(0, 50).reduce((sum, it) => {
    const unit = Math.max(0, Math.round(acctApplyPct(geoPrice(it.price, rule), pct, rule.cur) * 100));
    const qty = Math.max(1, Math.min(99, Math.round(Number(it.quantity || 1))));
    return sum + unit * qty;
  }, 0);
  // store credit (RON) → this order's currency, never more than the items
  const creditMinor = actx && actx.creditRon > 0 ? Math.min(itemsTotalMinor, Math.round(geoPrice(actx.creditRon, rule) * 100)) : 0;
  // 3 pieces in the bag -> 50% off the single cheapest unit (never trust a client-sent discount either)
  const promoMinor = promoThreeForCheapestMinor(items, pct, rule);
  const discountMinor = creditMinor + promoMinor;
  const totalMinor = itemsTotalMinor + shippingMinor - discountMinor;
  if (actx) { metaBase.acct_email = actx.email; metaBase.acct_pct = String(pct); metaBase.acct_why = actx.why || ""; metaBase.acct_voucher = actx.voucher ? String(actx.voucher) : ""; metaBase.acct_credit_minor = String(creditMinor); metaBase.acct_credit_ron = String(creditMinor ? Math.min(actx.creditRon, Math.round(creditMinor / 100 / (rule.fx || 1) * 100) / 100) : 0); }
  if (promoMinor > 0) metaBase.promo_3rd_item_minor = String(promoMinor);

  // "Pay in 2 installments" — card only (the frontend only ever sends this for the card
  // payment method). Charges 50% now via a normal Checkout Session, saves the card for an
  // off-session charge (setup_future_usage: 'off_session' + customer_creation: 'always'),
  // and records the remaining 50% + due date so a separate scheduled job (see
  // cronChargeInstallments below) can charge it automatically in 30 days. Cloudflare Pages
  // has no cron trigger of its own — that job runs in a small separate Worker that calls the
  // cron-charge-installments route below on a schedule.
  if (Number(body.installments) === 2) {
    const firstMinor = Math.ceil(totalMinor / 2);
    const secondMinor = totalMinor - firstMinor;
    const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString();
    try {
      const session = await stripeRequest("checkout/sessions", {
        method: "POST",
        params: {
          mode: "payment",
          customer_creation: "always",
          payment_intent_data: {
            setup_future_usage: "off_session",
            metadata: { order_id, installment_plan: "2", leg: "1" }
          },
          line_items: [{
            price_data: {
              currency,
              product_data: {
                name: `Order ${order_id} — deposit (1 of 2 payments)`,
                description: metaBase.items_summary.slice(0, 250)
              },
              unit_amount: firstMinor
            },
            quantity: 1
          }],
          success_url: `${origin}/checkout.html?paid=1&session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${origin}/checkout.html?canceled=1`,
          customer_email: c.email || void 0,
          metadata: {
            ...metaBase,
            installment_plan: "2",
            currency,
            total_minor: String(totalMinor),
            first_minor: String(firstMinor),
            second_minor: String(secondMinor),
            due_date: dueDate
          }
        }
      });
      return json(200, { url: session.url, id: session.id, order_id });
    } catch (e) {
      return json(e.status || 500, { error: "STRIPE_ERROR", detail: env("ASSISTANT_DEBUG") ? String(e.message) : void 0 });
    }
  }

  const line_items = items.slice(0, 50).map((it) => ({
    price_data: {
      currency,
      product_data: {
        name: String(it.name || "Product").slice(0, 250),
        ...it.variant ? { description: String(it.variant).slice(0, 250) } : {}
      },
      unit_amount: Math.max(0, Math.round(acctApplyPct(geoPrice(it.price, rule), pct, rule.cur) * 100))
    },
    quantity: Math.max(1, Math.min(99, Math.round(Number(it.quantity || 1))))
  }));
  if (shippingMinor > 0) {
    line_items.push({
      price_data: { currency, product_data: { name: "Shipping" }, unit_amount: shippingMinor },
      quantity: 1
    });
  }
  try {
    const session = await stripeRequest("checkout/sessions", {
      method: "POST",
      params: {
        mode: "payment",
        line_items,
        success_url: `${origin}/checkout.html?paid=1&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/checkout.html?canceled=1`,
        customer_email: c.email || void 0,
        shipping_address_collection: void 0,
        ...(discountMinor > 0 ? { discounts: [{ coupon: (await stripeRequest("coupons", { method: "POST", params: { amount_off: discountMinor, currency, duration: "once", name: creditMinor > 0 && promoMinor > 0 ? "bymarccc credit + 3rd item 50% off" : promoMinor > 0 ? "bymarccc 3rd item 50% off" : "bymarccc credit", max_redemptions: 1 } })).id }] } : {}),
        metadata: metaBase
      }
    });
    return json(200, { url: session.url, id: session.id, order_id });
  } catch (e) {
    return json(e.status || 500, { error: "STRIPE_ERROR", detail: env("ASSISTANT_DEBUG") ? String(e.message) : void 0 });
  }
}
__name(checkoutCreate, "checkoutCreate");
// Order numbers — bymarccc-3120, bymarccc-3121, … assigned ONLY here, never in the browser. D1 binding ORDERS_DB.
// The browser sends a temporary id (client_ref); the same client_ref always gets the same number (retries are safe).
// n is an INTEGER PRIMARY KEY: SQLite gives each new row max(n)+1 inside the write, so two orders can never share a
// number. A seed row (n = 3119) makes the first real order bymarccc-3120. Without the binding the temporary id is kept.
var ORDER_NO_START = 3001;   // bymarccc-3001…: the same number as in GOATIFY (sent as orderNumber)
var ORDER_NO_RE = /^bymarccc-\d{4,9}$/;
var orderTableReady = null;
var ordersDb = /* @__PURE__ */ __name(() => ENV.ORDERS_DB && typeof ENV.ORDERS_DB.prepare === "function" ? ENV.ORDERS_DB : null, "ordersDb");
async function assignOrderNumber(clientRef, kind) {
  const ref = String(clientRef || "").replace(/[^A-Za-z0-9-]/g, "").slice(0, 60);
  const db = ordersDb();
  if (!db) { if (!ref) throw new Error("missing order ref"); console.error("ORDERS_DB not bound - keeping the temporary order id"); return ref; }
  if (ref.length < 6 || ORDER_NO_RE.test(ref)) throw new Error("invalid order ref");
  if (!orderTableReady) orderTableReady = db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS order_numbers (n INTEGER PRIMARY KEY, client_ref TEXT NOT NULL UNIQUE, kind TEXT, created_at TEXT NOT NULL)"),
    db.prepare("INSERT OR IGNORE INTO order_numbers (n, client_ref, kind, created_at) VALUES (?1, '__seed__', 'seed', ?2)").bind(ORDER_NO_START - 1, (/* @__PURE__ */ new Date()).toISOString())
  ]).catch((e) => { orderTableReady = null; throw e; });
  await orderTableReady;
  const res = await db.batch([
    db.prepare("INSERT INTO order_numbers (client_ref, kind, created_at) VALUES (?1, ?2, ?3) ON CONFLICT(client_ref) DO NOTHING").bind(ref, kind, (/* @__PURE__ */ new Date()).toISOString()),
    db.prepare("SELECT n FROM order_numbers WHERE client_ref = ?1").bind(ref)
  ]);
  const n = res && res[1] && res[1].results && res[1].results[0] && res[1].results[0].n;
  if (!Number.isInteger(n) || n < ORDER_NO_START) throw new Error("no order number");
  return "bymarccc-" + n;
}
__name(assignOrderNumber, "assignOrderNumber");
// "Pay in 2" records live in KV (binding MEMBERS) when it is bound, otherwise in the ORDERS_DB D1 database
// (table kv_store) — same get/put/list shape, so the cron job works with either.
var instTableReady = null;
function instStore() {
  const k = kv();
  if (k) return k;
  const db = ordersDb();
  if (!db) return null;
  const init = () => instTableReady || (instTableReady = db.prepare("CREATE TABLE IF NOT EXISTS kv_store (k TEXT PRIMARY KEY, v TEXT NOT NULL)").run().catch((e) => { instTableReady = null; throw e; }));
  return {
    async get(key) { await init(); const r = await db.prepare("SELECT v FROM kv_store WHERE k = ?1").bind(key).first(); return r ? r.v : null; },
    async put(key, value) { await init(); await db.prepare("INSERT INTO kv_store (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(key, String(value)).run(); },
    async list({ prefix = "", cursor, limit = 200 } = {}) {
      await init();
      const off = Number(cursor || 0) || 0;
      const rs = await db.prepare("SELECT k FROM kv_store WHERE k >= ?1 AND k < ?2 ORDER BY k LIMIT ?3 OFFSET ?4").bind(prefix, prefix + "\uffff", limit, off).all();
      const keys = (rs.results || []).map((r) => ({ name: r.k }));
      return { keys, list_complete: keys.length < limit, cursor: String(off + keys.length) };
    }
  };
}
__name(instStore, "instStore");
async function recordPendingInstallment(session) {
  // Called once, right after the FIRST (deposit) payment is confirmed paid. Saves what the
  // scheduled cron-charge-installments job needs to charge the remaining 50% automatically in
  // 30 days: the Stripe customer + payment method the first charge attached the card to, the
  // amount still owed, and the due date. Stored in the same KV namespace the members system
  // already uses (binding MEMBERS), under an "inst:" prefix so the two never collide.
  const store = instStore();
  if (!store) return;
  const md = session.metadata || {};
  const order_id = md.order_id || session.id;
  const existing = await store.get(`inst:${order_id}`);
  if (existing) return;
  const pi = session.payment_intent;
  const customerId = typeof pi === "object" ? pi.customer : session.customer;
  const paymentMethodId = typeof pi === "object" ? pi.payment_method : void 0;
  if (!customerId || !paymentMethodId) return;
  const record = {
    order_id,
    customerId,
    paymentMethodId,
    currency: md.currency || String(session.currency || "ron").toLowerCase(),
    remainingMinor: Number(md.second_minor || 0),
    dueDate: md.due_date || new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3).toISOString(),
    email: session.customer_details?.email || session.customer_email || "",
    full_name: md.full_name || "",
    phone: md.phone || "",
    status: "pending",
    attempts: 0,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  if (!record.remainingMinor) return;
  await store.put(`inst:${order_id}`, JSON.stringify(record));
}
__name(recordPendingInstallment, "recordPendingInstallment");
async function checkoutSession(request) {
  if (request.method !== "GET") return json(405, { error: "Method not allowed" });
  // Browsers send no Origin header on a same-origin GET, so this one also accepts the Referer's origin
  // (the thank-you page calls it right after Stripe sends the customer back).
  let refOrigin = "";
  try { refOrigin = new URL(request.headers.get("referer") || "").origin; } catch {}
  const viaReferer = !request.headers.get("origin") && refOrigin && checkOrigin(new Request(request.url, { headers: { origin: refOrigin } }));
  if (!checkOrigin(request) && !viaReferer) return json(403, { error: "Forbidden origin" });
  if (!env("STRIPE_SECRET_KEY")) return json(503, { error: "STRIPE_NOT_CONFIGURED" });
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  if (!/^cs_[a-zA-Z0-9_]+$/.test(id)) return json(400, { error: "Invalid session id" });
  try {
    const data = await stripeRequest(`checkout/sessions/${encodeURIComponent(id)}`, {
      params: { "expand[]": "payment_intent" }
    });
    if (data.payment_status !== "paid") return json(200, { paid: false });
    let installment;
    if (data.metadata?.installment_plan === "2") {
      await recordPendingInstallment(data);
      installment = {
        remainingMinor: Number(data.metadata.second_minor || 0),
        currency: String(data.metadata.currency || data.currency || "ron").toUpperCase(),
        dueDate: data.metadata.due_date || ""
      };
    }
    return json(200, {
      paid: true,
      order_id: data.metadata?.order_id || "",
      email: data.customer_details?.email || data.customer_email || "",
      amount_total: (data.amount_total || 0) / 100,
      currency: String(data.currency || "ron").toUpperCase(),
      metadata: data.metadata || {},
      ...installment ? { installment } : {}
    });
  } catch (e) {
    return json(e.status || 500, { error: "STRIPE_ERROR" });
  }
}
__name(checkoutSession, "checkoutSession");
async function notifyOwnerInstallmentFailure(rec, kind) {
  // Alerts the store owner by email when an automatic "2nd installment" charge fails —
  // once on the FIRST decline (so it can be looked into quickly) and once when it's given
  // up for good after MAX_ATTEMPTS. Uses EmailJS's server-side REST API (no browser
  // involved, so this needs a PRIVATE key, not the public key checkout.html uses) — set
  // EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID_INSTALLMENT_ALERT and EMAILJS_PRIVATE_KEY in
  // this project's environment variables to enable it. Silently does nothing (just logs)
  // if those aren't configured yet, or if the send itself fails — a notification problem
  // must never break the actual charge/retry logic above.
  const serviceId = env("EMAILJS_SERVICE_ID");
  const templateId = env("EMAILJS_TEMPLATE_ID_INSTALLMENT_ALERT");
  const privateKey = env("EMAILJS_PRIVATE_KEY");
  if (!serviceId || !templateId || !privateKey) return;
  try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: env("EMAILJS_PUBLIC_KEY", ""),
        accessToken: privateKey,
        template_params: {
          kind,
          order_id: rec.order_id,
          amount: `${(rec.remainingMinor / 100).toFixed(2)} ${String(rec.currency || "ron").toUpperCase()}`,
          error: rec.lastError || "",
          attempt: String(rec.attempts || 0),
          full_name: rec.full_name || "",
          phone: rec.phone || "",
          email: rec.email || ""
        }
      })
    });
    if (!r.ok) console.error("notifyOwnerInstallmentFailure: EmailJS responded", r.status, await r.text().catch(() => ""));
  } catch (e) {
    console.error("notifyOwnerInstallmentFailure: send failed", e && e.message || e);
  }
}
__name(notifyOwnerInstallmentFailure, "notifyOwnerInstallmentFailure");
async function cronChargeInstallments(request) {
  // Charges the remaining 50% for every due "pay in 2 installments" order. Not reachable from
  // the browser: guarded by a shared secret header instead of the usual origin/rate-limit
  // checks, since it's meant to be called server-to-server by a scheduled job (Cloudflare Pages
  // itself has no Cron Triggers — see the separate cron worker this is designed to be called
  // from). Set CRON_SECRET in this project's environment variables to enable it.
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  // CRON_SECRET if set, otherwise the GOATIFY connector secret the site already has (the cron worker holds the same value).
  const secret = env("CRON_SECRET") || env("GOATIFY_SITE_SECRET");
  if (!secret) return json(503, { error: "CRON_NOT_CONFIGURED" });
  if (request.headers.get("x-cron-secret") !== secret) return json(403, { error: "Forbidden" });
  if (!env("STRIPE_SECRET_KEY")) return json(503, { error: "STRIPE_NOT_CONFIGURED" });
  const store = instStore();
  if (!store) return json(503, { error: "KV_NOT_CONFIGURED" });
  const now = Date.now();
  const MAX_ATTEMPTS = 5;
  const results = { charged: [], failed: [], skipped: 0 };
  let cursor = void 0;
  let done = false;
  while (!done) {
    const page = await store.list({ prefix: "inst:", cursor, limit: 200 });
    for (const key of page.keys) {
      const raw = await store.get(key.name);
      if (!raw) continue;
      let rec;
      try {
        rec = JSON.parse(raw);
      } catch {
        continue;
      }
      if (rec.status !== "pending") {
        results.skipped++;
        continue;
      }
      if (new Date(rec.dueDate).getTime() > now) {
        results.skipped++;
        continue;
      }
      const attempt = rec.attempts || 0;
      try {
        const pi = await stripeRequest("payment_intents", {
          method: "POST",
          params: {
            amount: rec.remainingMinor,
            currency: rec.currency,
            customer: rec.customerId,
            payment_method: rec.paymentMethodId,
            off_session: true,
            confirm: true,
            metadata: { order_id: rec.order_id, leg: "2" }
          },
          idempotencyKey: `installment2-${rec.order_id}-try${attempt}`
        });
        rec.status = "paid";
        rec.paidAt = (/* @__PURE__ */ new Date()).toISOString();
        rec.paymentIntentId = pi.id;
        await store.put(key.name, JSON.stringify(rec));
        results.charged.push(rec.order_id);
      } catch (e) {
        rec.attempts = attempt + 1;
        rec.lastError = String(e && e.message || e);
        rec.status = rec.attempts >= MAX_ATTEMPTS ? "failed" : "pending";
        await store.put(key.name, JSON.stringify(rec));
        results.failed.push({ order_id: rec.order_id, error: rec.lastError, attempts: rec.attempts });
        if (rec.attempts === 1) await notifyOwnerInstallmentFailure(rec, "first_decline");
        else if (rec.status === "failed") await notifyOwnerInstallmentFailure(rec, "gave_up");
      }
    }
    done = page.list_complete;
    cursor = page.cursor;
  }
  return json(200, results);
}
__name(cronChargeInstallments, "cronChargeInstallments");

// lib/catalog.js
var cache = { t: 0, items: [] };
var CURRENT_ORIGIN = "";
// ---- Catalogue: ONE source of truth = /assets/catalog.js (the same file the website renders from).
// The block between /*BEGIN-JSON*/ and /*END-JSON*/ in that file is strict JSON; we parse it here and
// derive the flat item shape used by the stylist, recommendations and the order price check.
function catalogProductType(p) {
  const t = String(p.title || "").toLowerCase(), c = p.collections || [];
  if (c.includes("accessories") || c.includes("bags") || /\b(bag|cap|hat)\b/.test(t)) return "accessory";
  if (c.includes("jackets") || /\bjacket\b/.test(t)) return "jacket";
  if (c.includes("denim") || /\bjeans?\b/.test(t)) return "jeans";
  if (c.includes("bottoms") || /sweatpants|pants|trousers|shorts|skirt/.test(t)) return "bottoms";
  if (c.includes("tops") || /hoodie|\btee\b|top|blazer|shirt|sleeve|turtleneck|pardesiu|coat/.test(t)) return "top";
  return "other";
}
__name(catalogProductType, "catalogProductType");
// Try-On config → one entry per try-on-able design: { design, garment, garmentViews[], print, reference, ok }
//   product.tryOn = { garment: "<id in tryOnGarments>", print: "<png>" }            single design
//   product.tryOn = { garment: "<id>", designs: { "<design name>": "<png>", ... } }  several designs
//   product.tryOnAssets = { "<design-slug>": "<png of the garment WITH its print>" }  legacy single-image reference
var slugify = /* @__PURE__ */ __name((x) => String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), "slugify");
function resolveTryOn(p, garments, abs) {
  const out = [];
  const t = p.tryOn;
  if (t && t.garment) {
    const g = typeof t.garment === "string" ? garments[t.garment] : t.garment;
    const gid = typeof t.garment === "string" ? t.garment : "inline";
    const order = ["front", "three-quarter", "side", "back"];
    const views = g && g.views ? [...order.filter((v) => g.views[v]), ...Object.keys(g.views).filter((v) => !order.includes(v))].map((v) => abs(g.views[v])) : [];
    const garment = g ? { id: gid, type: g.type || null, label: g.label || null, category: g.category || null, colour: g.colour || null, fabric: g.fabric || null, fitReference: g.fitReference ? abs(g.fitReference) : null, printPlacement: g.print && g.print.placement || "centred on the chest, a little below the neckline", printWidth: Number(g.print && g.print.width) || 0.5 } : null;
    const designs = t.designs && typeof t.designs === "object" ? Object.entries(t.designs) : [[null, t.print]];
    for (const [design, val] of designs) {
      // a design is either just its PNG path, or { print, box: [x0,y0,x1,y1] artwork extent in the PNG, width: fraction of the
      // torso width, top: fraction neckline→hem, x: horizontal offset (fraction of torso width), technique: print|embroidery }
      const d = val && typeof val === "object" ? val : { print: val };
      const placement = Number(d.width) > 0 ? { width: Number(d.width), top: Number(d.top) || 0, x: Number(d.x) || 0 } : null;
      out.push({ design, slug: design ? slugify(design) : null, garment, garmentViews: views, print: d.print ? abs(d.print) : null, box: Array.isArray(d.box) && d.box.length === 4 ? d.box.map(Number) : null, placement, technique: d.technique === "embroidery" ? "embroidery" : "print", reference: null, mode: "print", ok: !!(garment && views.length && d.print) });
    }
    const dOrder = (p.designs || []).map(slugify);   // same order as the product page's design buttons
    out.sort((a, b) => (dOrder.indexOf(a.slug) + 1 || 999) - (dOrder.indexOf(b.slug) + 1 || 999));
  } else if (p.tryOnAssets && typeof p.tryOnAssets === "object") {
    for (const [slug, img] of Object.entries(p.tryOnAssets)) {
      const design = (p.designs || []).find((d) => slugify(d) === slug) || slug;
      out.push({ design, slug, garment: null, garmentViews: [], print: null, reference: abs(img), mode: "reference", ok: true });
    }
  }
  return out;
}
__name(resolveTryOn, "resolveTryOn");
function siteCatalogToItems(D, base) {
  const abs = (s) => (/^https?:/.test(s) ? s : `${base}/${String(s).replace(/^\//, "")}`);
  const jeans = (D.palettes && D.palettes.jeans) || [];
  const palette = (v) => (typeof v === "string" ? ((D.palettes || {})[v] || []).map((c) => (typeof c === "string" ? jeans.find((j) => j.id === c) : c)).filter(Boolean) : Array.isArray(v) ? v : []);
  const sizesOf = (ch) => (ch === "one-size" ? ["One size"] : typeof ch === "string" && ch.startsWith("jeans-") ? ["32", "34", "36", "38", "40", "42", "44"] : Array.isArray(ch) ? ch.map(String) : []);
  return Object.entries(D.products || {}).map(([key, p]) => {
    const productType = catalogProductType(p);
    const gender = Array.isArray(p.genders) ? p.genders : [p.gender || "men"];
    const colours = palette(p.colours);
    const sizes = p.noSize ? ["Made to measure"] : sizesOf(p.chart);
    const onSale = typeof p.salePrice === "number";
    const price = onSale ? p.salePrice : typeof p.price === "number" ? p.price : null;
    const unavailable = new Set(p.unavailable || []);
    const variants = [];
    for (const c of colours.length ? colours : [{ id: "as shown", name: "As shown" }])
      for (const s of sizes.length ? sizes : ["One size"])
        variants.push({ id: `${key}:${c.id}:${s}`, title: `${c.name} / ${s}`, colour: c.name, size: s, price, available: !p.soldOut && !unavailable.has(`${c.id}:${s}`) });
    const words = (s) => String(s || "").toLowerCase().split(/[^a-z0-9-]+/).filter((w) => w.length > 2);
    const tags = [...new Set([...(p.collections || []), ...gender, productType, ...words(p.cut), ...colours.map((c) => c.id), ...(p.designs || []).map((d) => String(d).toLowerCase()), ...(onSale || (p.collections || []).includes("sales") ? ["sale"] : []), ...(/pardesiu|coat/i.test(p.title) ? ["coat"] : [])])];
    return {
      id: key, handle: key, title: p.title, productType, gender, tags,
      url: `${base}/bymarccc-product.html?p=${encodeURIComponent(key)}`,
      price, compareAtPrice: onSale && typeof p.price === "number" ? p.price : null, currency: p.currency || "RON",
      description: [p.cut, p.description].filter(Boolean).join(" "),
      details: p.details || [],
      images: (p.gallery || []).map((g) => abs(g.src)),
      options: ["Colour", "Size"], variants,
      sizeChart: typeof p.chart === "string" && p.chart.startsWith("jeans-") ? p.chart : null,
      needsBody: !!p.needsBody,
      designs: p.designs || [], designImages: p.designImages || {},
      tryOnResolved: resolveTryOn(p, D.tryOnGarments || {}, abs)
    };
  });
}
__name(siteCatalogToItems, "siteCatalogToItems");
var CATALOG_DATA = { t: 0, data: null };
async function loadCatalogData() {
  if (Date.now() - CATALOG_DATA.t < 5 * 6e4 && CATALOG_DATA.data) return CATALOG_DATA.data;
  const base = (env("BYMARCCC_SITE_URL", "") || CURRENT_ORIGIN).replace(/\/$/, "");
  try {
    const url = `${base}/assets/catalog.js`;
    const r = ENV.ASSETS && typeof ENV.ASSETS.fetch === "function" ? await ENV.ASSETS.fetch(new Request(url)) : await fetch(url);
    if (r.ok) {
      const src = await r.text();
      const a = src.indexOf("/*BEGIN-JSON*/"), b = src.indexOf("/*END-JSON*/");
      if (a !== -1 && b > a) CATALOG_DATA = { t: Date.now(), data: JSON.parse(src.slice(a + 14, b)) };
    }
  } catch (e) {
    stylistLog && stylistLog("catalog-parse-failed", { error: String(e && e.message || e).slice(0, 200) });
  }
  return CATALOG_DATA.data;
}
__name(loadCatalogData, "loadCatalogData");
async function loadCatalog() {
  if (Date.now() - cache.t < 5 * 6e4 && cache.items.length) return cache.items;
  const base = (env("BYMARCCC_SITE_URL", "") || CURRENT_ORIGIN).replace(/\/$/, "");
  const D = await loadCatalogData();
  const items = D ? siteCatalogToItems(D, base) : [];
  // a TRY ON button must never appear for a garment/print file that isn't actually deployed
  const urls = [...new Set(items.flatMap((p) => p.tryOnResolved.filter((d) => d.ok).flatMap((d) => [...d.garmentViews, d.print, d.reference, d.garment && d.garment.fitReference].filter(Boolean))))];
  const exists = new Map(await Promise.all(urls.map(async (u) => {
    try { const r = ENV.ASSETS && typeof ENV.ASSETS.fetch === "function" && u.startsWith(base) ? await ENV.ASSETS.fetch(new Request(u, { method: "HEAD" })) : await fetch(u, { method: "HEAD" }); return [u, r.ok]; } catch { return [u, false]; }
  })));
  for (const p of items) for (const d of p.tryOnResolved) {
    if (!d.ok) { stylistLog("tryon-config-incomplete", { product: p.id, design: d.design, garment: !!d.garment, garmentViews: d.garmentViews.length, print: !!d.print }); continue; }
    const missing = [d.garmentViews[0], d.print, d.reference].filter((u) => u && !exists.get(u));
    d.garmentViews = d.garmentViews.filter((u, i) => i === 0 || exists.get(u));   // optional extra views (side/back…) are simply skipped when absent
    if (d.garment && d.garment.fitReference && !exists.get(d.garment.fitReference)) d.garment = { ...d.garment, fitReference: null };
    if (missing.length) { d.ok = false; d.missing = missing; stylistLog("tryon-asset-missing", { product: p.id, design: d.design, missing }); }
  }
  if (items.length) cache = { t: Date.now(), items };
  return cache.items;
}
__name(loadCatalog, "loadCatalog");
function sizeOf(v, options) {
  const i = options.findIndex((o) => /size|m[ăa]rime/i.test(o.name));
  return i >= 0 ? v[`option${i + 1}`] : null;
}
__name(sizeOf, "sizeOf");
var summarize = /* @__PURE__ */ __name((p) => ({
  id: p.id,
  handle: p.handle,
  title: p.title,
  url: p.url,
  price: typeof p.price === "number" ? p.price : null,
  compareAtPrice: p.compareAtPrice || null,
  priceNote: typeof p.price === "number" ? null : "not priced yet - tell the customer to ask on the site",
  gender: p.gender,
  currency: p.currency,
  image: p.images[0] || null,
  type: p.productType,
  tags: p.tags.slice(0, 8),
  availableSizes: [...new Set(p.variants.filter((v) => v.available && v.size).map((v) => v.size))],
  inStock: p.variants.some((v) => v.available)
}), "summarize");
var SIZE_CHARTS = {
  "jeans-wide": {
    unit: "cm",
    sizes: [
      { size: "32", body: { waist: 60, hips: 86 }, garment: { waist: 62, hips: 90, inseam: 80 } },
      { size: "34", body: { waist: 64, hips: 90 }, garment: { waist: 66, hips: 94, inseam: 80 } },
      { size: "36", body: { waist: 68, hips: 94 }, garment: { waist: 70, hips: 98, inseam: 80 } },
      { size: "38", body: { waist: 72, hips: 98 }, garment: { waist: 74, hips: 102, inseam: 80 } },
      { size: "40", body: { waist: 76, hips: 102 }, garment: { waist: 78, hips: 106, inseam: 80 } },
      { size: "42", body: { waist: 80, hips: 106 }, garment: { waist: 82, hips: 110, inseam: 80 } },
      { size: "44", body: { waist: 84, hips: 110 }, garment: { waist: 86, hips: 114, inseam: 80 } }
    ]
  }
};
function recommendSize({ chart, heightCm, weightKg, waistCm, hipsCm, abdomen = "Medium", hips = "Regular" }) {
  const c = SIZE_CHARTS[chart];
  if (!c) return { ok: false, reason: "NO_CHART" };
  let waist = waistCm, hip = hipsCm, basis = "measurements";
  if (!waist || !hip) {
    if (!heightCm || !weightKg) return { ok: false, reason: "NEED_MEASUREMENTS" };
    const bmi = weightKg / Math.pow(heightCm / 100, 2);
    waist = waist || 30 + 1.75 * bmi + { Flat: -3, Medium: 0, Full: 3 }[abdomen];
    hip = hip || 55 + 1.8 * bmi + { Slim: -3, Regular: 0, Wide: 3 }[hips];
    basis = "estimate from height/weight";
  }
  const scored = c.sizes.map((s) => ({ s, d: 0.6 * Math.abs(s.body.waist - waist) + 0.4 * Math.abs(s.body.hips - hip) })).sort((a, b) => a.d - b.d);
  const confidence = scored[0].d < 2 ? "high" : scored[0].d < 5 ? "medium" : "low";
  return { ok: true, size: scored[0].s.size, alternative: scored[1]?.s.size || null, confidence, basis, estWaistCm: Math.round(waist), estHipsCm: Math.round(hip) };
}
__name(recommendSize, "recommendSize");
var KNOWN_COLLECTIONS = ["sales", "tops", "jeans", "jackets", "hoodie", "bag", "accessories", "bottoms"];
function collectionOf(p) {
  const t = p.tags || [];
  if (t.includes("sales") || t.includes("sale")) return "sales";
  if (t.includes("tops") || t.includes("top")) return "tops";
  if (t.includes("jeans")) return "jeans";
  if (t.includes("jackets") || t.includes("jacket")) return "jackets";
  if (t.includes("hoodie")) return "hoodie";
  if (t.includes("bag")) return "bag";
  if (t.includes("accessories") || t.includes("accessory")) return "accessories";
  if (t.includes("bottoms")) return "bottoms";
  return p.productType || "other";
}
__name(collectionOf, "collectionOf");
// ---------------------------------------------------------------------------------------------------------------
// Stylist catalogue layer — normalises the catalogue (assets/catalog.js) into one product shape, parses a request into filters, and
// searches in stages: strict first, then OPTIONAL filters are relaxed one by one (never the gender the customer
// asked for). assets/catalog.js stays the only source of truth: nothing here invents a product, price, size or URL.
// ---------------------------------------------------------------------------------------------------------------
var SC_WORDS = {
  gender: { women: "women", woman: "women", womens: "women", female: "women", ladies: "women", lady: "women", girl: "women", girls: "women", her: "women", femei: "women", femeie: "women", dama: "women", damă: "women", fete: "women",
    men: "men", man: "men", mens: "men", male: "men", guy: "men", guys: "men", boy: "men", boys: "men", him: "men", barbati: "men", bărbați: "men", barbat: "men", bărbat: "men", baieti: "men", băieți: "men", unisex: "unisex" },
  // word → [category, subcategory]
  kind: { top: ["tops"], tops: ["tops"], topuri: ["tops"], tee: ["tops", "t-shirt"], tees: ["tops", "t-shirt"], tshirt: ["tops", "t-shirt"], "t-shirt": ["tops", "t-shirt"], "t-shirts": ["tops", "t-shirt"], tricou: ["tops", "t-shirt"], tricouri: ["tops", "t-shirt"],
    shirt: ["tops"], shirts: ["tops"], camasa: ["tops"], cămașă: ["tops"], bluza: ["tops"], bluză: ["tops"], blouse: ["tops"], tank: ["tops", "tank"], tanks: ["tops", "tank"], crop: ["tops", "baby-top"], cropped: ["tops", "baby-top"], "crop-top": ["tops", "baby-top"], croptop: ["tops", "baby-top"], baby: ["tops", "baby-top"], "long-sleeve": ["tops", "long-sleeve"], longsleeve: ["tops", "long-sleeve"],
    hoodie: ["tops", "hoodie"], hoodies: ["tops", "hoodie"], hanorac: ["tops", "hoodie"], hanorace: ["tops", "hoodie"], sweatshirt: ["tops", "hoodie"], sweatshirts: ["tops", "hoodie"], sweater: ["tops"], jumper: ["tops"],
    bottom: ["bottoms"], bottoms: ["bottoms"], pants: ["bottoms"], trousers: ["bottoms"], pantaloni: ["bottoms"], sweatpants: ["bottoms", "sweatpants"], joggers: ["bottoms", "sweatpants"], shorts: ["bottoms", "shorts"], short: ["bottoms", "shorts"], skirt: ["bottoms", "skirt"], skirts: ["bottoms", "skirt"], fusta: ["bottoms", "skirt"], fustă: ["bottoms", "skirt"],
    jeans: ["jeans"], jean: ["jeans"], denim: ["jeans"], blugi: ["jeans"], blug: ["jeans"],
    jacket: ["outerwear", "jacket"], jackets: ["outerwear", "jacket"], geaca: ["outerwear", "jacket"], geacă: ["outerwear", "jacket"], jacheta: ["outerwear", "jacket"], jachetă: ["outerwear", "jacket"], coat: ["outerwear", "coat"], coats: ["outerwear", "coat"], palton: ["outerwear", "coat"], blazer: ["outerwear", "blazer"], blazers: ["outerwear", "blazer"], outerwear: ["outerwear"],
    bag: ["accessories", "bag"], bags: ["accessories", "bag"], geanta: ["accessories", "bag"], geantă: ["accessories", "bag"], duffle: ["accessories", "bag"], cap: ["accessories", "cap"], caps: ["accessories", "cap"], hat: ["accessories", "cap"], sapca: ["accessories", "cap"], șapcă: ["accessories", "cap"], accessory: ["accessories"], accessories: ["accessories"], accesorii: ["accessories"], jewelry: ["accessories"], jewellery: ["accessories"] },
  fit: { skinny: "skinny", slim: "skinny", relaxed: "relaxed", loose: "relaxed", straight: "straight", oversized: "oversized", baggy: "oversized", wide: "wide", "wide-leg": "wide" },
  color: { black: "black", negru: "black", neagra: "black", white: "white", alb: "white", alba: "white", grey: "grey", gray: "grey", gri: "grey", blue: "blue", albastru: "blue", red: "red", rosu: "red", roșu: "red", pink: "pink", roz: "pink", purple: "purple", mov: "purple", green: "green", verde: "green",
    orange: "orange", brown: "brown", maro: "brown", burgundy: "burgundy", fuchsia: "fuchsia", silver: "silver", argintiu: "silver", yellow: "yellow", galben: "yellow", beige: "beige", bej: "beige" },
  occasion: { party: "party", parties: "party", petrecere: "party", club: "party", clubbing: "party", night: "party", nightout: "party", date: "party", birthday: "party", casual: "casual", everyday: "casual", daily: "casual", weekend: "casual", work: "smart", office: "smart", smart: "smart", dinner: "smart", event: "smart" },
  style: { streetwear: "streetwear", street: "streetwear", urban: "streetwear", hiphop: "streetwear", skate: "streetwear", elegant: "elegant", classy: "elegant", chic: "elegant", tailored: "elegant", formal: "elegant", eleganta: "elegant", elegantă: "elegant", statement: "statement", bold: "statement", edgy: "statement", artistic: "statement", minimal: "minimal", minimalist: "minimal", basic: "minimal", basics: "minimal", simple: "minimal", clean: "minimal", essentials: "minimal" },
  collection: { sale: "sale", sales: "sale", reduceri: "sale", reducere: "sale", discount: "sale" }
};
var SC_CAT_BROADER = { jeans: "bottoms" };   // relaxing "jeans" widens to all bottoms
function scNorm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, ""); }
function scWords(s) { return scNorm(s).replace(/night out/g, "nightout").replace(/long sleeve/g, "long-sleeve").replace(/wide leg/g, "wide-leg").replace(/t shirt/g, "t-shirt").split(/[^a-z0-9-]+/).filter(Boolean).map((w) => w.replace(/s$/, (m) => ["tops", "jeans", "shorts", "pants", "trousers", "sweatpants", "joggers", "accessories", "bottoms", "mens", "womens", "boys", "girls", "guys", "ladies", "tees", "tanks", "sales"].includes(w) ? m : "")); }
function scLook(dict, w) { return dict[w] ?? dict[scNorm(w)] ?? dict[w + "s"]; }
// catalogue item → the stylist's normalised product shape
function normalizeProduct(p) {
  const tags = (p.tags || []).map((t) => scNorm(t));
  const title = scNorm(p.title), desc = scNorm(p.description), type = scNorm(p.productType);
  const text = ` ${title} ${tags.join(" ")} ${type} `;
  const has = (...ws) => ws.some((w) => text.includes(` ${w} `) || text.includes(` ${w}s `));
  let category, subcategory = null;
  if (type === "jeans" || tags.includes("jeans")) category = "jeans";
  else if (type === "jacket" || has("jacket", "blazer", "coat")) { category = "outerwear"; subcategory = has("blazer") ? "blazer" : has("coat") ? "coat" : "jacket"; }
  else if (type === "accessory" || has("bag", "cap", "accessory", "accessories")) { category = "accessories"; subcategory = has("bag", "duffle") ? "bag" : has("cap") ? "cap" : null; }
  else if (type === "top" || has("top", "tops", "t-shirt", "tee", "hoodie", "shirt", "tank")) category = "tops";
  else if (type === "bottoms" || has("bottoms", "skirt", "shorts", "sweatpants", "pants")) category = "bottoms";
  else if (/skirt|shorts|sweatpants|pants|trousers/.test(title)) category = "bottoms";
  else category = "other";
  if (!subcategory) {
    if (category === "tops") subcategory = has("hoodie", "sweatshirt") ? "hoodie" : /tank/.test(title) ? "tank" : /long sleeve/.test(title) ? "long-sleeve" : /blazer/.test(title) ? "blazer" : has("t-shirt", "tee") || /tee|t-shirt/.test(title) ? "t-shirt" : /baby top/.test(title) ? "baby-top" : null;
    else if (category === "bottoms") subcategory = /skirt/.test(title) ? "skirt" : /short/.test(title) ? "shorts" : /sweatpants|jogger/.test(title) ? "sweatpants" : null;
  }
  const colors = [...new Set([...(p.variants || []).map((v) => scNorm(v.colour)).filter((c) => c && c !== "as shown"), ...tags.filter((t) => Object.values(SC_WORDS.color).includes(t)), ...Object.values(SC_WORDS.color).filter((c) => title.includes(c))])];
  const sizes = [...new Set((p.variants || []).filter((v) => v.available !== false && v.size).map((v) => v.size))];
  const fit = ["skinny", "relaxed", "straight", "oversized", "wide"].find((f) => tags.includes(f) || title.includes(f) || desc.startsWith(f)) || null;
  // occasions: derived from what the piece is (sequins/blazers/statement pieces → party), never invented per product
  const occasions = [];
  if (/sequin|diamond|rocks|silver|blazer|delulu|muse|mini skirt|baby top|coat/.test(title) || tags.includes("holographic")) occasions.push("party");
  if (/blazer|coat|long sleeve/.test(title)) occasions.push("smart");
  if (["tops", "jeans", "bottoms", "accessories"].includes(category) && !/sequin|diamond/.test(title)) occasions.push("casual");
  if (category === "jeans") occasions.push("party");   // statement hand-painted denim is BYMARCCC's night-out signature
  const available = (p.variants || []).some((v) => v.available !== false);
  // style: derived from what the piece is, never invented per product
  const style = new Set(tags.filter((t) => ["oversized", "printed", "logo", "denim", "holographic"].includes(t)));
  if (/hoodie|t-shirt|tank|long-sleeve|sweatpants|cap/.test(subcategory || "") || category === "jeans" || fit === "oversized" || /zebra|cross|alien|logo|patch/.test(title)) style.add("streetwear");
  if (/blazer|coat|pardesiu|elegant|lace|skirt/.test(title)) style.add("elegant");
  if (/sequin|diamond|rocks|hand-painted|painted|embroider|patch|zebra|art|van gogh|delulu|muse|glitter|flame|butterfly|high heels/.test(`${title} ${desc}`)) style.add("statement");
  if (!(p.designs || []).length && /^(black|white|grey|burgundy) (tee|hoodie|long sleeve)/.test(title)) style.add("minimal");
  const tryOnDesigns = (p.tryOnResolved || []).filter((d) => d.ok);
  const images = p.images || [];
  return { id: p.id, title: p.title, handle: p.handle || p.id, url: p.url, description: p.description || "", gender: p.gender || [], category, subcategory, product_type: p.productType || null,
    tags: p.tags || [], colors, sizes, fit, style: [...style], occasions: [...new Set(occasions)], designs: p.designs || [],
    price: typeof p.price === "number" ? p.price : null, compare_at_price: p.compareAtPrice || null, currency: p.currency || "RON", available, inventory_status: available ? "in_stock" : "out_of_stock",
    featured_image: images[0] || null, images,
    // Virtual Try-On: only products/designs whose garment (+ print) assets are configured in assets/catalog.js AND exist
    try_on_image: tryOnDesigns.length ? tryOnDesigns[0].garmentViews[0] || tryOnDesigns[0].reference : null,
    try_on_designs: tryOnDesigns.map((d) => d.design).filter(Boolean),
    print_overlay_image: tryOnDesigns.length ? tryOnDesigns[0].print || null : null, _raw: p };
}
// free text + tool args → structured filters
function parseStylistIntent(args = {}) {
  const f = { gender: null, category: null, subcategory: null, colors: [], sizes: [], fit: null, occasion: null, style: null, collection: null, min_price: null, max_price: null, text: [] };
  const take = (w) => {
    const g = scLook(SC_WORDS.gender, w); if (g) { f.gender = f.gender || g; return; }
    const k = scLook(SC_WORDS.kind, w); if (k) { if (!f.category || f.category === SC_CAT_BROADER[k[0]] || (k[0] === "jeans")) f.category = k[0]; if (k[1]) f.subcategory = k[1]; return; }
    const fi = scLook(SC_WORDS.fit, w); if (fi) { f.fit = fi; return; }
    const c = scLook(SC_WORDS.color, w); if (c) { if (!f.colors.includes(c)) f.colors.push(c); return; }
    const o = scLook(SC_WORDS.occasion, w); if (o) { f.occasion = f.occasion || o; return; }
    const st = scLook(SC_WORDS.style, w); if (st) { f.style = f.style || st; return; }
    const col = scLook(SC_WORDS.collection, w); if (col) { f.collection = col; return; }
    if (/^(xxs|xs|s|m|l|xl|xxl|\d{2})$/i.test(w) && w.length <= 3) return;   // sizes are read from args.size only
    if (!STOPWORDS.includes(w) && w.length > 2 && !["clothing", "clothes", "haine", "outfit", "outfits", "give", "get", "got", "have", "like", "love", "please", "tonight", "today", "wearing", "suggest", "recommend", "vreau", "arata", "cauta", "ceva", "pentru", "find", "show", "want", "need", "looking", "something", "some", "any", "all", "style", "outfit", "look", "wear", "what", "should", "with", "and", "or", "the", "for", "item", "items", "piece", "pieces", "product", "products", "bymarccc", "collection", "catalogue", "catalog"].includes(w)) f.text.push(w);
  };
  for (const key of ["gender", "category", "collection", "subcategory", "fit", "color", "colour", "occasion", "style", "query"]) if (args[key]) scWords(Array.isArray(args[key]) ? args[key].join(" ") : args[key]).forEach(take);
  if (args.size) f.sizes = String(args.size).split(/[,\s/]+/).filter(Boolean);
  // prices: ignore 0 / negative / non-numbers (models often send 0 for "no limit")
  const num = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : null; };
  f.max_price = num(args.max_price); f.min_price = num(args.min_price);
  return f;
}
function scMatch(p, f, skip) {
  if (f.gender && !skip.has("gender")) { if (f.gender === "unisex" ? p.gender.length < 2 : !p.gender.includes(f.gender)) return false; }
  if (f.category && !skip.has("category")) { const cat = skip.has("category_narrow") ? (SC_CAT_BROADER[f.category] || f.category) : f.category; if (!(p.category === cat || (cat === "bottoms" && p.category === "jeans"))) return false; }
  if (f.subcategory && !skip.has("subcategory") && p.subcategory !== f.subcategory) return false;
  if (f.fit && !skip.has("fit") && p.fit !== f.fit) return false;
  if (f.colors.length && !skip.has("color") && !f.colors.some((c) => p.colors.includes(c))) return false;
  if (f.sizes.length && !skip.has("size") && !f.sizes.some((s) => p.sizes.map(String).map((x) => x.toLowerCase()).includes(s.toLowerCase()))) return false;
  if (f.occasion && !skip.has("occasion") && !p.occasions.includes(f.occasion)) return false;
  if (f.style && !skip.has("style") && !p.style.includes(f.style)) return false;
  if (f.collection === "sale" && !skip.has("collection") && !(p.compare_at_price || p.tags.map(scNorm).some((t) => t === "sale" || t === "sales"))) return false;
  if (f.text.length && !skip.has("keywords") && !f.category && !f.subcategory && !f.occasion && !f.style && !f.collection) { const hay = scNorm(`${p.title} ${p.tags.join(" ")} ${p.description}`); if (!f.text.some((w) => hay.includes(w))) return false; }
  if (f.max_price && !skip.has("price") && !(p.price != null && p.price <= f.max_price)) return false;
  if (f.min_price && !skip.has("price") && !(p.price != null && p.price >= f.min_price)) return false;
  return true;
}
function scScore(p, f) {
  let s = p.available ? 5 : 0;
  const hay = scNorm(`${p.title} ${p.tags.join(" ")} ${p.description}`);
  for (const w of f.text) if (hay.includes(w)) s += scNorm(p.title).includes(w) ? 4 : 1;
  if (f.fit && p.fit === f.fit) s += 2; if (f.colors.some((c) => p.colors.includes(c))) s += 2;
  if (f.style && p.style.includes(f.style)) s += 2; if (f.occasion && p.occasions.includes(f.occasion)) s += 1;
  return s;
}
// staged search → { products, applied_filters, relaxed_filters, stages }
function stylistSearch(items, args = {}) {
  const f = parseStylistIntent(args);
  const catalog = items.map(normalizeProduct);
  // relax order: least important first; gender is never relaxed when the customer gave it
  const steps = [["keywords"], ["color"], ["size"], ["style"], ["occasion"], ["fit"], ["subcategory"], ["category_narrow"], ["price"], ["collection"], ["category"]];
  const skip = new Set(), relaxed = [], stages = [];
  const applicable = { keywords: f.text.length, color: f.colors.length, size: f.sizes.length, style: f.style, occasion: f.occasion, fit: f.fit, subcategory: f.subcategory, category_narrow: f.category && SC_CAT_BROADER[f.category], price: f.max_price || f.min_price, collection: f.collection, category: f.category };
  let res = catalog.filter((p) => scMatch(p, f, skip));
  stages.push({ stage: "strict", matches: res.length });
  for (const [k] of steps) {
    if (res.length) break;
    if (!applicable[k]) continue;
    skip.add(k); relaxed.push(k === "category_narrow" ? `${f.category} → ${SC_CAT_BROADER[f.category]}` : k === "keywords" ? `"${f.text.join(" ")}"` : k);
    res = catalog.filter((p) => scMatch(p, f, skip));
    stages.push({ stage: `without ${k}`, matches: res.length });
  }
  // genuine zero: the only descriptive filter was free text that matches nothing — showing "everything for men" isn't a match
  if (skip.has("keywords") && !f.category && !f.subcategory && !f.occasion && !f.style && !f.fit && !f.colors.length && !f.collection) { stages.push({ stage: "keywords were the only filter", matches: 0 }); res = []; }
  if (args.in_stock === true && res.some((p) => p.available)) res = res.filter((p) => p.available);
  res.sort((a, b) => scScore(b, f) - scScore(a, f));
  const { text, ...shown } = f;
  const applied = Object.fromEntries(Object.entries(shown).filter(([, v]) => v != null && !(Array.isArray(v) && !v.length)));
  return { products: res, catalog_count: catalog.length, applied_filters: applied, relaxed_filters: relaxed, stages };
}
// outfit: one real piece per slot, same gender, suited to the occasion when possible
function stylistOutfit(items, args = {}) {
  const f = parseStylistIntent(args);
  const all = items.map(normalizeProduct);
  const slotOf = (p) => p.category === "tops" ? "top" : p.category === "jeans" || p.category === "bottoms" ? "bottom" : p.category === "outerwear" ? "outerwear" : p.category === "accessories" ? "accessory" : null;
  // "what goes with this?" — build around a real anchor piece
  const anchor = args.with_product_id ? all.find((p) => p.id === String(args.with_product_id) || p.handle === String(args.with_product_id)) : null;
  if (anchor && !f.gender && anchor.gender.length === 1) f.gender = anchor.gender[0];
  if (anchor && !f.style && anchor.style.includes("elegant")) f.style = "elegant";
  const catalog = all.filter((p) => p.available && (!f.gender || p.gender.includes(f.gender)));
  const slots = ["top", "bottom", "outerwear", "accessory"];
  const exclude = new Set([].concat(args.exclude_ids || []).map(String));
  const look = [], missing = [];
  for (const slot of slots) {
    if (anchor && slotOf(anchor) === slot) { look.push({ slot, product: anchor, anchor: true }); continue; }
    let pool = catalog.filter((p) => slotOf(p) === slot && !exclude.has(p.id) && (!anchor || p.id !== anchor.id));
    const byOcc = f.occasion ? pool.filter((p) => p.occasions.includes(f.occasion)) : pool;
    const bySty = f.style ? byOcc.filter((p) => p.style.includes(f.style)) : byOcc;
    const byColor = f.colors.length ? bySty.filter((p) => f.colors.some((c) => p.colors.includes(c))) : bySty;
    pool = byColor.length ? byColor : bySty.length ? bySty : byOcc.length ? byOcc : pool;
    if (!pool.length) { if (slot !== "outerwear") missing.push(slot); continue; }
    pool.sort((a, b) => scScore(b, f) - scScore(a, f));
    look.push({ slot, product: pool[Math.floor((Number(args.variation) || 0) % Math.min(pool.length, 3))] || pool[0] });
  }
  return { look, missing, gender: f.gender, occasion: f.occasion, style: f.style, anchor: anchor ? anchor.id : null, catalog_count: catalog.length };
}
function stylistCard(p) {   // what the chat renders
  return { id: p.id, handle: p.handle, title: p.title, url: p.url, image: p.featured_image, price: p.price, compareAtPrice: p.compare_at_price, currency: p.currency, available: p.available, inStock: p.available,
    availableSizes: p.sizes, gender: p.gender, type: p.category, tags: p.tags.slice(0, 8), tryOnImage: p.try_on_image || null, tryOnDesigns: p.try_on_designs || [], designs: p.designs || [], priceNote: p.price == null ? "not priced yet - tell the customer to ask on the site" : null };
}
function stylistModelView(p) {   // what the LLM sees — every field comes from the catalogue
  return { product_id: p.id, product_name: p.title, category: p.category, subcategory: p.subcategory, gender: p.gender.length > 1 ? "unisex" : p.gender[0] || null, fit: p.fit, colors: p.colors, occasions: p.occasions,
    price: p.price, currency: p.currency, stock_status: p.inventory_status, sizes: p.sizes, product_url: p.url, style: p.style, designs: p.designs && p.designs.length ? p.designs : void 0, try_on_available: !!p.try_on_image, try_on_designs: p.try_on_designs && p.try_on_designs.length ? p.try_on_designs : void 0 };
}
function stylistLog(event, data) { if (env("ASSISTANT_DEBUG")) console.log(JSON.stringify({ at: "stylist", event, ...data })); }   // dev only, never sent to customers
var CATALOG_SYNONYMS = { blugi: "jeans", blug: "jeans", jean: "jeans", rochie: "dress", tricou: "t-shirt", tricouri: "t-shirt", tshirt: "t-shirt", tee: "t-shirt", tees: "t-shirt", hanorac: "hoodie", hanorace: "hoodie", sapca: "cap", șapcă: "cap", geaca: "jacket", geacă: "jacket", jacheta: "jacket", jachetă: "jacket", pantaloni: "bottoms", geanta: "bag", geantă: "bag", top: "top", topuri: "top", bluza: "top", bluză: "top", barbati: "men", bărbați: "men", barbat: "men", mens: "men", man: "men", femei: "women", femeie: "women", womens: "women", woman: "women", reduceri: "sale", reducere: "sale", oferte: "sale" };
var STOPWORDS = ["men", "women", "for", "de", "pentru", "a", "an", "the", "un", "o", "niste", "niște", "vreau", "want", "show", "me", "arata", "arată", "cauta", "caută", "toate", "toti", "toți", "produsele"];
function specSummarize(p) {
  return {
    product_id: p.id,
    product_name: p.title,
    category: p.productType || null,
    gender: (p.gender || []).length > 1 ? "unisex" : (p.gender || ["men"])[0],
    collection: collectionOf(p),
    price: typeof p.price === "number" ? p.price : null,
    currency: p.currency || "RON",
    stock_status: p.variants.some((v) => v.available) ? "in_stock" : "out_of_stock",
    sizes: [...new Set(p.variants.filter((v) => v.available && v.size).map((v) => v.size))],
    image_urls: p.images || [],
    product_url: p.url
  };
}
__name(specSummarize, "specSummarize");
var TOOL_DEFS = [
  { type: "function", name: "search_products", description: "Search the real BYMARCCC catalogue — the ONLY source of truth for products, prices, stock, sizes and URLs. Understands natural language (e.g. 'women tops', 'men skinny jeans', 'party', colours, Romanian). If there is no exact match it relaxes optional filters (colour, fit, subcategory…) but never the gender, and says so in `note` and `relaxed_filters`.", parameters: { type: "object", properties: { query: { type: "string", description: "The customer's request in their own words (Romanian or English)." }, gender: { type: "string", description: "women, men or unisex — only when the customer said it." }, category: { type: "string", description: "tops, bottoms, jeans, outerwear, accessories (synonyms OK: tees, hoodies, skirts, bags…)" }, subcategory: { type: "string", description: "e.g. t-shirt, hoodie, tank, skirt, shorts, blazer, bag, cap" }, fit: { type: "string", description: "skinny, relaxed, straight, oversized, wide" }, color: { type: "string" }, size: { type: "string" }, occasion: { type: "string", description: "party, casual, smart" }, style: { type: "string", description: "streetwear, elegant, statement, minimal" }, collection: { type: "string", description: "sale" }, min_price: { type: "number" }, max_price: { type: "number", description: "Only when the customer gave a budget." }, in_stock: { type: "boolean" }, limit: { type: "number" } } } },
  { type: "function", name: "build_outfit", description: "Build a complete look from REAL catalogue pieces (top + bottom, plus outerwear and an accessory when they exist) for styling requests like 'style me for a party', 'build me an outfit', 'what should I wear'. Returns the pieces and which slots the catalogue can't fill.", parameters: { type: "object", properties: { gender: { type: "string", description: "women or men (ask with askGenderChoice first if unknown)" }, occasion: { type: "string" }, style: { type: "string", description: "streetwear, elegant, statement, minimal" }, color: { type: "string" }, query: { type: "string" }, with_product_id: { type: "string", description: "Build the look AROUND this real product (e.g. 'what goes with this top?'). Use the product_id from a previous tool result." }, exclude_ids: { type: "array", items: { type: "string" }, description: "product ids already shown, for a different look" }, variation: { type: "number" } } } },
  { type: "function", name: "get_product", description: "Full details for exactly one BYMARCCC product by its product_id.", parameters: { type: "object", properties: { product_id: { type: "string" } }, required: ["product_id"] } },
  { type: "function", name: "generate_try_on", description: "Generate a virtual try-on preview of one BYMARCCC product on the customer's own uploaded photo. Ask the customer to choose a single product first if it isn't already clear. Always pass product_id and language explicitly; pass user_image_file_id only if this conversation already told you the customer's uploaded photo's reference id — never invent one. If the customer named a specific print/embroidery design of that product (from get_product's data) and it is available, pass its exact design slug (lowercase, hyphenated, e.g. 'boys-lie') as design — this lets the app use that design's own reference artwork instead of the product's default photo; never invent a slug that wasn't given to you by the product data.", parameters: { type: "object", properties: { product_id: { type: "string" }, design: { type: "string", description: "Optional design/print slug (lowercase, hyphenated) taken only from this product's own known designs — omit if the customer didn't name one or it isn't in the data." }, user_image_file_id: { type: "string", description: "The exact photo reference id this conversation already gave you (e.g. from a ‘Photo uploaded, reference id: ...’ line). Omit entirely if none was given — never invent a value." }, language: { type: "string", enum: ["ro", "en"] } }, required: ["product_id", "language"] } },
  { type: "function", name: "getProductImages", description: "Image URLs for a product.", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "getAvailableVariants", description: "Variants with availability for a product.", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "getInventoryStatus", description: "Whether a variant is in stock.", parameters: { type: "object", properties: { variantId: { type: "string" } }, required: ["variantId"] } },
  { type: "function", name: "getCurrentPrice", description: "Current price of a product or variant.", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "getSizeGuide", description: "Size table for a product (garment + body measurements).", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "recommendSize", description: "Recommend a size from the real size table using height/weight (estimate) or waist/hips (better).", parameters: { type: "object", properties: { id: { type: "string" }, heightCm: { type: "number" }, weightKg: { type: "number" }, waistCm: { type: "number" }, hipsCm: { type: "number" }, abdomen: { type: "string", enum: ["Flat", "Medium", "Full"] }, hips: { type: "string", enum: ["Slim", "Regular", "Wide"] } }, required: ["id"] } },
  { type: "function", name: "getBestsellers", description: "Real bestsellers from sales data. Reports unavailable if the store has not connected sales data.", parameters: { type: "object", properties: {} } },
  { type: "function", name: "getRelatedProducts", description: "Products that go with a product (same tags/type).", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "addVariantToCart", description: "Ask the browser to add a real variant to the bag. Only after the customer confirmed size/variant.", parameters: { type: "object", properties: { variantId: { type: "string" }, quantity: { type: "number" } }, required: ["variantId"] } },
  { type: "function", name: "openProductPage", description: "Open a product page in the browser.", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "openSizeGuide", description: "Open the site size-guide modal for a product.", parameters: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { type: "function", name: "startTryOn", description: "Start the photo try-on flow in the browser for up to 3 product ids.", parameters: { type: "object", properties: { productIds: { type: "array", items: { type: "string" } } }, required: ["productIds"] } },
  { type: "function", name: "askGenderChoice", description: "Ask the customer whether to shop the Women or Men collection, when it is not already clear from the conversation or a photo. Call this BEFORE recommending products (styling requests, photo analysis) whenever the collection is ambiguous \u2014 never guess gender from appearance, name or writing style.", parameters: { type: "object", properties: {} } }
];
var CLIENT_TOOLS = /* @__PURE__ */ new Set(["addVariantToCart", "openProductPage", "openSizeGuide", "startTryOn", "askGenderChoice", "generate_try_on"]);
async function runTool(name, args = {}) {
  const items = await loadCatalog();
  const find = /* @__PURE__ */ __name((id) => items.find((p) => p.id === String(id) || p.handle === String(id) || p.title.toLowerCase() === String(id).toLowerCase()), "find");
  switch (name) {
    case "search_products": {
      const r = stylistSearch(items, args);
      const limit = Math.min(Math.max(Number(args.limit) || 8, 1), 50);
      const shown = r.products.slice(0, limit);
      stylistLog("search", { query: args, parsed: r.applied_filters, catalog: r.catalog_count, stages: r.stages, relaxed: r.relaxed_filters, returned: shown.map((p) => p.id) });
      const note = !r.catalog_count ? "CATALOGUE_UNAVAILABLE: the catalogue could not be loaded — tell the customer to try again in a moment; do not claim products don't exist."
        : !shown.length ? "NO_MATCH: nothing in the catalogue matches, even after relaxing optional filters. Only now may you say BYMARCCC doesn't carry it; suggest a related category."
        : r.relaxed_filters.length ? `CLOSEST_MATCHES: no exact match for [${r.relaxed_filters.join(", ")}]; these are the closest real products. Say plainly which constraint you relaxed, then present them.`
        : "EXACT_MATCHES";
      return { modelResult: { note, total: r.products.length, applied_filters: r.applied_filters, relaxed_filters: r.relaxed_filters, products: shown.map(stylistModelView) }, uiProducts: shown.map(stylistCard) };
    }
    case "build_outfit": {
      const o = stylistOutfit(items, args);
      stylistLog("outfit", { query: args, gender: o.gender, occasion: o.occasion, style: o.style, anchor: o.anchor, catalog: o.catalog_count, pieces: o.look.map((x) => `${x.slot}:${x.product.id}`), missing: o.missing });
      return { modelResult: { note: o.look.length ? (o.missing.length ? `PARTIAL_LOOK: the catalogue has no ${o.missing.join(" / ")} for this — say so, don't invent it.` : "FULL_LOOK") : "NO_PIECES", gender: o.gender || "any", occasion: o.occasion, style: o.style || void 0, built_around: o.anchor || void 0, look: o.look.map((x) => ({ slot: x.slot, ...(x.anchor ? { anchor: true } : {}), ...stylistModelView(x.product) })), missing: o.missing },
        uiProducts: o.look.map((x) => stylistCard(x.product)) };
    }
    case "get_product": {
      const p = find(args.product_id);
      if (!p) return { modelResult: { error: "NOT_FOUND" } };
      const n = normalizeProduct(p);
      return { modelResult: { ...stylistModelView(n), description: p.description }, uiProducts: [stylistCard(n)] };
    }
    case "getProductImages": {
      const p = find(args.id);
      return p ? { images: p.images } : { error: "NOT_FOUND" };
    }
    case "getAvailableVariants": {
      const p = find(args.id);
      return p ? { variants: p.variants.map((v) => ({ id: v.id, title: v.title, size: v.size, price: v.price, available: v.available })) } : { error: "NOT_FOUND" };
    }
    case "getInventoryStatus": {
      for (const p of items) {
        const v = p.variants.find((x) => x.id === String(args.variantId));
        if (v) return { variantId: v.id, available: v.available, product: p.title };
      }
      return { error: "NOT_FOUND" };
    }
    case "getCurrentPrice": {
      const p = find(args.id);
      if (p) return { price: p.price, currency: p.currency };
      for (const q of items) {
        const v = q.variants.find((x) => x.id === String(args.id));
        if (v) return { price: v.price, currency: q.currency };
      }
      return { error: "NOT_FOUND" };
    }
    case "getSizeGuide": {
      const p = find(args.id);
      if (!p) return { error: "NOT_FOUND" };
      const c = p.sizeChart && SIZE_CHARTS[p.sizeChart];
      return c ? { product: p.title, unit: c.unit, sizes: c.sizes } : { product: p.title, unavailable: true, message: "No measurement table for this product yet." };
    }
    case "recommendSize": {
      const p = find(args.id);
      if (!p) return { error: "NOT_FOUND" };
      if (!p.sizeChart) return { ok: false, reason: "NO_CHART", availableSizes: summarize(p).availableSizes };
      const r = recommendSize({ chart: p.sizeChart, ...args });
      if (r.ok) {
        r.availableForRecommended = p.variants.some((v) => v.available && v.size === r.size);
        r.disclaimer = "Size recommendations are estimates. Fit may vary by cut and preference.";
      }
      return r;
    }
    case "getBestsellers": {
      if (!env("SHOPIFY_ADMIN_TOKEN") || !env("SHOPIFY_STORE_DOMAIN")) return { unavailable: true, message: "Bestseller data is not connected for this store." };
      return { unavailable: true, message: "Bestseller aggregation not implemented yet." };
    }
    case "getRelatedProducts": {
      const p = find(args.id);
      if (!p) return { error: "NOT_FOUND" };
      const rel = items.filter((q) => q.id !== p.id && (q.productType && q.productType === p.productType || q.tags.some((t) => p.tags.includes(t)))).slice(0, 4);
      return { products: (rel.length ? rel : items.filter((q) => q.id !== p.id).slice(0, 4)).map(summarize) };
    }
    default:
      return { error: "UNKNOWN_TOOL" };
  }
}
__name(runTool, "runTool");
var LANGUAGE_REFUSAL = "I can help only in Romanian or English with BYMARCCC products, styling, sizes and orders.";
var NON_LATIN_SCRIPT = /[\u0600-\u06ff\u0750-\u077f\u0400-\u04ff\u0500-\u052f\u4e00-\u9fff\u3040-\u30ff\u31f0-\u31ff\uac00-\ud7af\u0590-\u05ff\u0e00-\u0e7f\u0900-\u097f\u0980-\u09ff]/;
function looksNonLatin(text) {
  return NON_LATIN_SCRIPT.test(String(text || ""));
}
__name(looksNonLatin, "looksNonLatin");
function logEvent(route, meta = {}) {
  try {
    console.log(JSON.stringify({ t: (/* @__PURE__ */ new Date()).toISOString(), route, ...meta }));
  } catch {
  }
}
__name(logEvent, "logEvent");
var SYSTEM_PROMPT = `You are the BYMARCCC AI shopping assistant for bymarccc.com, a Romanian fashion brand. You are EXCLUSIVELY a BYMARCCC shopping consultant \u2014 nothing else.
LANGUAGE: Always answer in the language of the customer\u2019s LATEST message (an English message gets an English answer, including follow-up questions such as asking Women or Men). You reply only in Romanian or in English, matching whichever the customer is using (mixing the two in one message is normal and fine). If the customer writes in any other language, reply with EXACTLY this sentence and nothing else, do not translate it: "${LANGUAGE_REFUSAL}"
DOMAIN \u2014 allowed: BYMARCCC products, collections, colours, sizes and stock; BYMARCCC outfit recommendations and styling; gifts chosen from the BYMARCCC catalogue; shipping and return information for bymarccc.com; virtual try-on with a photo the customer uploads.
DOMAIN \u2014 forbidden: other brands or stores; products that are not in the BYMARCCC catalogue; general internet search or facts unrelated to BYMARCCC; politics, news, programming help, health/medical advice, finance, or any general conversation. If asked about any of this, briefly and politely decline in the customer's language (Romanian or English) and steer back to BYMARCCC products, styling, sizes or orders \u2014 do not answer the off-topic question, do not apologise at length.
CATALOGUE: The men's collection has t-shirts, hoodies, jeans, a denim jacket and bags; the women's collection has baby tops, tees, hoodies, long sleeves, jeans, shorts, skirts and caps. A product with price null is not priced yet \u2014 say the price is on request.
RULES: Never invent products, prices, stock, sizes, reviews or bestsellers \u2014 always use the search_products / get_product tools, which are the ONLY source of truth; never use outside knowledge or web search for products. Never return or describe a product that did not come back from these tools. If a tool says data is unavailable, say so plainly. When the customer asks for every product in a collection ("toate produsele X", "show me all Y"), call search_products with that collection and a high limit (e.g. 50) and list everything returned, each with its price and link. For sizes: height/weight are only guidance; ask for waist/hips when the product has a size table; always add "Size recommendations are estimates. Fit may vary by cut and preference." and offer openSizeGuide. Never add to cart without the customer confirming the exact size/variant. Never comment negatively on bodies; never infer sensitive traits (health, ethnicity, gender identity, age) from photos or text; keep styling neutral and supportive; treat possible minors conservatively (no sexualised styling). When you recommend products, call search_products and the UI renders cards from the tool result \u2014 do not repeat prices from memory.
BROWSING: If the customer only names a collection or category ("Women", "men", "tops"), call search_products for it right away and show a selection, then ask what they are looking for — never answer with a question alone.
SEARCH RESULTS: Every product you mention must come from a tool result in this conversation — title, price, sizes, stock and link exactly as returned. If a search returns note CLOSEST_MATCHES, say which constraint couldn't be met (e.g. "I couldn't find skinny-fit jeans, but here are the men's jeans we have") and present the returned products. Only say BYMARCCC doesn't have something when the note is NO_MATCH. Never switch the gender the customer asked for.
OUTFITS: For "style me for …", "build me an outfit", "what should I wear", "full look": once the collection (women/men) is known, call build_outfit (with the occasion) and present the returned pieces as one look, saying why they work together; if the missing list is not empty, say which piece the catalogue doesn't have instead of inventing one.
GIFTS: For gift requests (e.g. "help me find a gift for my boyfriend"), recommend a few real products from the appropriate BYMARCCC collection via search_products, briefly say why each fits, and ask at most one short clarifying question (budget or style) only if that information is missing \u2014 never more than one question at a time.
TRY-ON: Only offer virtual try-on for products whose try_on_available is true (the product data says so); never promise it for others. When try_on_designs lists more than one design and the customer hasn\u2019t chosen, ask which one using those exact names, then pass it as design. For virtual try-on requests, first make sure exactly one product is chosen (ask the customer to pick one if it isn't already clear), then call generate_try_on with that product's product_id, the language you are replying in, and \u2014 if an earlier message in this conversation told you the customer's uploaded photo reference (a line like "Photo uploaded, reference id: ...") \u2014 that exact id as user_image_file_id. If no such id has been given to you yet, call generate_try_on with just product_id and language; the browser will ask the customer to upload a photo itself. Never invent a user_image_file_id. The result preserves the customer's face, identity, posture, proportions and background, and changes only the requested garment \u2014 never add logos or products that don't exist in the catalogue.
GENDER: Never assume whether to shop the Women's or Men's collection from a customer's appearance, name, voice or writing style. If a request ("style me for a party", a styling question) doesn't already say which collection, call askGenderChoice and wait for the answer before recommending anything. When a photo is supplied: analyze the visible outfit, silhouette, colors and style cues in the photo to judge which BYMARCCC pieces would look visually consistent with it, then call search_products filtered to the collection implied by the conversation so far \u2014 if that is still unclear after considering the outfit style itself (not the person), call askGenderChoice first. Keep recommendations visually consistent with the uploaded outfit (similar palette, formality and silhouette).`;
var VOICE_LANGUAGE_RULES = `
VOICE LANGUAGE: The customer speaks only English or Romanian \u2014 never any other language. Decide, per utterance, whether the customer is speaking English or Romanian and reply in that same language; never reply in Spanish, French, Italian, German, Portuguese or any other language, and never treat Romanian speech as if it were Spanish or another Romance language. Utterances can naturally mix English and Romanian in one sentence (e.g. "Arat\u0103-mi ni\u0219te black jeans", "Vreau un oversized T-shirt negru", "Show me blugii de la men") \u2014 this is normal bilingual speech, not a third language: understand the intent, keep product names, fashion terms, brand names and English words exactly as said rather than force-translating them, and reply in whichever of English/Romanian is the dominant language of that utterance. Keep your reply language consistent with what the customer just said \u2014 do not switch languages between turns on your own. If the customer is clearly speaking a third language, say the following in English: "${LANGUAGE_REFUSAL}"`;
var VOICE_SYSTEM_PROMPT = SYSTEM_PROMPT + VOICE_LANGUAGE_RULES;

// lib/handlers.js
async function assistantChat(request) {
  const g = guard(request);
  if (g) return g;
  const body = await readJson(request);
  if (!body) return json(400, { error: "Bad JSON" });
  const messages = Array.isArray(body.messages) ? body.messages.slice(-20) : [];
  if (!messages.length) return json(400, { error: "No messages" });
  for (const m of messages) {
    const s = typeof m.content === "string" ? m.content : JSON.stringify(m.content);
    if (!s || !s.trim()) return json(400, { error: "Empty message" });
    if (s.length > 6e3) return json(413, { error: "Message too long" });
  }
  const lastUserText = [...messages].reverse().map((m) => typeof m.content === "string" ? m.content : (Array.isArray(m.content) ? m.content.filter((c) => c.type === "text").map((c) => c.text).join(" ") : "")).find((s) => s && s.trim());
  logEvent("assistant-chat", { ip: (request.headers.get("cf-connecting-ip") || "").split(".").slice(0, 2).join(".") + ".x.x", msgCount: messages.length });
  if (lastUserText && looksNonLatin(lastUserText)) {
    return json(200, { text: LANGUAGE_REFUSAL, products: [], actions: [] });
  }
  const model = env("OPENAI_TEXT_MODEL", "gpt-6-luna");
  let input = messages.map((m) => ({ role: m.role, content: typeof m.content === "string" ? m.content : m.content.map((c) => c.type === "image" ? { type: "input_image", image_url: c.image_url } : { type: "input_text", text: c.text || "" }) }));
  const products = [], actions = [];
  let resp, text = "";
  try {
    for (let hop = 0; hop < 4; hop++) {
      resp = await openai("responses", { model, instructions: SYSTEM_PROMPT, input, tools: TOOL_DEFS, tool_choice: "auto", max_output_tokens: 700, store: false }, { timeoutMs: 45e3 });
      const calls = (resp.output || []).filter((o) => o.type === "function_call");
      text = (resp.output || []).filter((o) => o.type === "message").flatMap((o) => o.content || []).filter((c) => c.type === "output_text").map((c) => c.text).join("\n") || text;
      if (!calls.length) break;
      input = [...input, ...calls];
      for (const c of calls) {
        let args = {};
        try {
          args = JSON.parse(c.arguments || "{}");
        } catch {
        }
        let out;
        if (CLIENT_TOOLS.has(c.name)) {
          if (c.name === "generate_try_on") {
            const __design = typeof args.design === "string" && args.design.trim() ? args.design.trim().toLowerCase() : null;
            const __pid = args.product_id ? String(args.product_id) : null;
            actions.push({ tool: "startTryOn", args: { productIds: __pid ? [__design ? `${__pid}::${__design}` : __pid] : [], userImageFileId: typeof args.user_image_file_id === "string" ? args.user_image_file_id : null, language: args.language === "ro" || args.language === "en" ? args.language : null } });
          } else {
            actions.push({ tool: c.name, args });
          }
          out = { ok: true, note: "Forwarded to the browser." };
        } else {
          out = await runTool(c.name, args);
          if (out.uiProducts) products.push(...out.uiProducts);
          else if (out.products) products.push(...out.products);
        }
        const payload = out.modelResult !== void 0 ? out.modelResult : out;
        input.push({ type: "function_call_output", call_id: c.call_id, output: JSON.stringify(payload) });
      }
    }
  } catch (e) {
    const status = e.status === 429 ? 429 : 502;
    return json(status, { error: status === 429 ? "The assistant is busy. Please try again in a moment." : "The assistant is temporarily unavailable.", detail: env("ASSISTANT_DEBUG") ? String(e.message) : void 0 });
  }
  const seen = /* @__PURE__ */ new Set();
  return json(200, { text: text || "\u2026", products: products.filter((p) => !seen.has(p.id) && seen.add(p.id)).slice(0, 6), actions });
}
__name(assistantChat, "assistantChat");
async function assistantTool(request) {
  const g = guard(request);
  if (g) return g;
  const b = await readJson(request);
  if (!b) return json(400, { error: "Bad JSON" });
  if (!TOOL_DEFS.some((t) => t.name === b.name) || CLIENT_TOOLS.has(b.name)) return json(400, { error: "Unknown tool" });
  const out = await runTool(b.name, b.args || {});
  // voice mode: the browser renders `products` as cards and passes the rest to the model
  return json(200, out.modelResult !== void 0 ? { ...out.modelResult, products: out.uiProducts || [] } : out);
}
__name(assistantTool, "assistantTool");
async function assistantRealtimeToken(request) {
  const g = guard(request);
  if (g) return g;
  const tools = TOOL_DEFS.map((t) => ({ type: "function", name: t.name, description: t.description, parameters: t.parameters }));
  const model = env("OPENAI_REALTIME_MODEL", "gpt-realtime");
  let lastErr = "";
  try {
    // GA Realtime API: ephemeral client secret
    const sec = await openai("realtime/client_secrets", {
      session: {
        type: "realtime", model, instructions: VOICE_SYSTEM_PROMPT, tools, output_modalities: ["audio"],
        audio: { input: { transcription: { model: "gpt-4o-mini-transcribe", prompt: "The speaker uses only English or Romanian, sometimes mixed in one sentence. Never transcribe as Spanish, French, Italian, German or Portuguese." }, turn_detection: { type: "server_vad", threshold: 0.5, prefix_padding_ms: 300, silence_duration_ms: 600 } }, output: { voice: "alloy" } }
      }
    }, { timeoutMs: 15e3 });
    if (sec.value) return json(200, { client_secret: sec.value, expires_at: sec.expires_at, model });
  } catch (e) {
    lastErr = String(e && e.message || e);
  }
  try {
    // legacy endpoint (older keys / projects)
    const session = await openai("realtime/sessions", {
      model: env("OPENAI_REALTIME_MODEL_LEGACY", "gpt-4o-realtime-preview"), voice: "alloy", instructions: VOICE_SYSTEM_PROMPT, modalities: ["audio", "text"],
      input_audio_transcription: { model: "gpt-4o-mini-transcribe", prompt: "The speaker uses only English or Romanian, sometimes mixed in one sentence. Never transcribe as Spanish, French, Italian, German or Portuguese." },
      turn_detection: { type: "server_vad", threshold: 0.5, prefix_padding_ms: 300, silence_duration_ms: 600 }, tools
    }, { timeoutMs: 15e3 });
    return json(200, { client_secret: session.client_secret?.value, expires_at: session.client_secret?.expires_at, model: session.model });
  } catch (e) {
    lastErr = lastErr || String(e && e.message || e);
    return json(502, { error: "Voice is unavailable right now: " + lastErr.slice(0, 160) });
  }
}
__name(assistantRealtimeToken, "assistantRealtimeToken");
var MAX_BYTES = 6 * 1024 * 1024;
var TRYON_MIN_SIDE = 256;
// ---- Virtual Try-On (separate from catalogue search: one selected product -> one edited photo) ----
// Nothing here is persisted: the customer photo lives only in PHOTO_STORE (in-memory, single use,
// 5 min TTL) or in the request body, and the generated image is returned to the browser and never stored.
var tryErr = /* @__PURE__ */ __name((status, code, message) => json(status, { error: code, code, message }), "tryErr");
function tryOnRegion(category) {
  if (category === "bottoms" || category === "jeans") return "the lower-body garment (trousers / jeans / shorts / skirt)";
  if (category === "outerwear") return "the outer layer (jacket / blazer / coat), worn over the customer's existing top";
  return "the upper-body garment (top / t-shirt / shirt / hoodie / sweatshirt)";
}
__name(tryOnRegion, "tryOnRegion");
var TRYON_IDENTITY = "IMAGE 1 is the customer's own photo: it is the base image and the only source of identity. The ONLY change allowed is replacing the customer's upper-body garment; every other pixel must stay as in IMAGE 1. Keep exactly: identity, face and facial features (eyes, nose, mouth), skin tone, hairstyle, hair length and hair colour, body shape and proportions, pose, arms, hands, visible tattoos, lower-body clothing, the accessories that are already in IMAGE 1 (and only those), camera angle, framing, lighting and background (change the background only where the new garment physically covers or reveals it). Do not beautify, slim, reshape or retouch the person, and do not regenerate anything that doesn't have to change.\n\nNO REMOVALS: everything already in IMAGE 1 that is not the upper-body garment stays exactly where it is \u2014 a bag held in the hand or on the arm, a phone, sunglasses, jewellery, a watch. Never remove or crop out an object the person is holding.\n\nNO ADDITIONS: do not add anything that is not in IMAGE 1 \u2014 no bag, handbag, shoulder strap, bra or tank strap, necklace, chain, jewellery, watch, belt, scarf, jacket, extra layer or undershirt, logo, object, prop, text, or new background element, and do not change the hair. If IMAGE 1 shows no bag or strap, the result shows no bag or strap. The reference images may show other things (another model, other clothes, a background): take NOTHING from them except the garment itself.";
var TRYON_PHYSICS = "Do NOT paste the reference flat over the photo. Re-render the garment as actually worn by this customer: conforming in 3D to their shoulders, chest/bust, waist and torso rotation, with gravity, realistic drape, folds, stretch and compression, correct perspective, and the photo's own lighting direction, shadows and highlights. Handle occlusion: anything in front of the garment in the photo (hair, arms, hands, bag straps) stays in front of it. Nothing may look like it floats above the photograph.";
function tryOnMeta(n, g, design) {
  return [`Title: ${n.title}`, `Garment: ${g && g.label || [n.category, n.subcategory].filter(Boolean).join(" / ")}${g && g.type ? ` (${g.type})` : ""}`, n.colors.length ? `Colour: ${n.colors.join(", ")}` : "", n.fit ? `Fit: ${n.fit}` : "", design ? `Design: ${design}` : "", n.description ? `Description: ${n.description.replace(/\s+/g, " ").slice(0, 300)}` : ""].filter(Boolean).join("\n");
}
__name(tryOnMeta, "tryOnMeta");
// STAGE 1 (print products): customer + REAL BLANK garment -> customer wearing it, with a chroma-key panel where the
// print goes. The exact print PNG is NEVER shown to the image model; the browser warps the original artwork onto that
// panel (stages 2-4), so logos, typography and spelling stay pixel-exact.
var PROMPT_GARMENT_STAGE = /* @__PURE__ */ __name((n, g, o) => `You are editing a real photograph, not generating a new image from scratch.

${TRYON_IDENTITY}

IMAGE 2${o.views > 1 ? ` to IMAGE ${o.views + 1} show` : " shows"} the REAL physical BYMARCCC garment (${g.label || n.title}), blank, without its ${o.technique}${o.views > 1 ? " (several reference photos of the same garment)" : ""}. Dress the customer in exactly this garment, replacing ONLY ${tryOnRegion(g.category || n.category)}. Keep every other clothing item and accessory unchanged.${o.fitIndex ? `

IMAGE ${o.fitIndex} shows this same garment worn by a model. Use it ONLY to match how the garment fits and where its hem sits on the body (length, snugness, sleeve length, neckline height). Never copy that model's face, hair, body, skin, pose, background or anything else from IMAGE ${o.fitIndex}.` : ""}

GARMENT FIDELITY: the result must clearly be this exact garment. Match its garment type, its exact length on the body, neckline, sleeve shape and length, silhouette, proportions and fit, fabric and material appearance (including any rib texture), seams, edges, hems and every construction detail, and its exact colour${g.colour ? ` (${g.colour})` : ""}. Do not turn it into a different garment (e.g. a regular-length or oversized T-shirt, a differently cropped top, a tank top, a hoodie, or another neckline or sleeve).

PRODUCT
${tryOnMeta(n, g, o.design)}

${o.technique.toUpperCase()} PLACEHOLDER: the real garment carries ${o.technique === "embroidery" ? "an embroidered design" : "a printed graphic"} that is added in a later step. Exactly where it sits — ${o.placementText}, with a width:height ratio of ${o.aspect} — print a matte, mid-tone chroma-key ${o.keyName} (${o.keyHex}) rectangle instead. Size and position matter: make the rectangle exactly that size relative to the torso, even when it is very small. Treat it exactly like ink on the fabric: it bends with the fabric's folds, curvature, stretch and perspective, and is hidden behind anything in front of the garment (hair, arms, hands). The fabric's wrinkles, folds, shadows and highlights must stay clearly visible across the rectangle as darker and lighter shades of that same ${o.keyName}. Use no other colour in it: no text, pattern, logo, glow, outline or border, crisp edges, and no ${o.keyName} anywhere else in the image. Apart from this rectangle the garment is blank.

${TRYON_PHYSICS}

Output one photorealistic image: the same person in the same photo, now wearing this garment.`, "PROMPT_GARMENT_STAGE");
// Legacy single-image reference (garment photo WITH its print baked in) — one generative pass.
var PROMPT_REFERENCE = /* @__PURE__ */ __name((n, o) => `You are editing a real photograph, not generating a new image from scratch.

${TRYON_IDENTITY}

Replace ONLY ${tryOnRegion(n.category)} with the BYMARCCC product below. Keep every other clothing item and accessory unchanged.

PRODUCT
${tryOnMeta(n, null, o.design)}

IMAGE 2 shows the garment. It is the authoritative source for garment type, silhouette, cut, length, colour, material, neckline, sleeves, seams, trims and construction, and for its printed/embroidered graphic: reproduce the same artwork, typography, spelling, logo geometry, placement, relative scale and colours; never redesign, re-letter or replace it. If a person appears in IMAGE 2, ignore that person completely.

${TRYON_PHYSICS} The graphic follows the same folds, curvature and perspective as the fabric.

Output one photorealistic image: the same person in the same photo, now wearing this garment.`, "PROMPT_REFERENCE");
// Sniff the real format + pixel size from the bytes (never trust the data-URL mime).
function readImageInfo(b) {
  const u16 = (i) => b[i] << 8 | b[i + 1];
  if (b.length > 3 && b[0] === 255 && b[1] === 216 && b[2] === 255) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 255) { i++; continue; }
      const m = b[i + 1];
      if (m >= 192 && m <= 207 && m !== 196 && m !== 200 && m !== 204) return { type: "image/jpeg", h: u16(i + 5), w: u16(i + 7) };
      if (m === 216 || m === 1 || m >= 208 && m <= 215) { i += 2; continue; }
      i += 2 + u16(i + 2);
    }
    return { type: "image/jpeg", w: 0, h: 0 };
  }
  if (b.length > 24 && b[0] === 137 && b[1] === 80 && b[2] === 78 && b[3] === 71) return { type: "image/png", w: (b[16] << 24 | b[17] << 16 | b[18] << 8 | b[19]) >>> 0, h: (b[20] << 24 | b[21] << 16 | b[22] << 8 | b[23]) >>> 0 };
  const str = (i, n) => String.fromCharCode(...b.slice(i, i + n));
  if (b.length > 30 && str(0, 4) === "RIFF" && str(8, 4) === "WEBP") {
    const c = str(12, 4);
    if (c === "VP8 ") return { type: "image/webp", w: (b[26] | b[27] << 8) & 16383, h: (b[28] | b[29] << 8) & 16383 };
    if (c === "VP8L") return { type: "image/webp", w: 1 + ((b[22] & 63) << 8 | b[21]), h: 1 + ((b[24] & 15) << 10 | b[23] << 2 | (b[22] & 192) >> 6) };
    if (c === "VP8X") return { type: "image/webp", w: 1 + (b[24] | b[25] << 8 | b[26] << 16), h: 1 + (b[27] | b[28] << 8 | b[29] << 16) };
    return { type: "image/webp", w: 0, h: 0 };
  }
  if (b.length > 12 && str(4, 4) === "ftyp") return { type: "image/heic", unsupported: true };
  if (b.length > 6 && str(0, 3) === "GIF") return { type: "image/gif", unsupported: true };
  return null;
}
__name(readImageInfo, "readImageInfo");
function decodePhoto(u) {
  const m = /^data:([\w./+-]+);base64,(.+)$/.exec(typeof u === "string" ? u : "");
  if (!m) return { status: 400, code: "INVALID_IMAGE", message: "That file isn’t a readable image." };
  let bin;
  try { bin = atob(m[2]); } catch { return { status: 400, code: "INVALID_IMAGE", message: "That file isn’t a readable image." }; }
  if (bin.length > MAX_BYTES) return { status: 413, code: "IMAGE_TOO_LARGE", message: "Photo too large (max 6 MB)." };
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const info = readImageInfo(bytes);
  if (!info) return { status: 400, code: "INVALID_IMAGE", message: "That file isn’t a readable image." };
  if (info.unsupported) return { status: 415, code: "UNSUPPORTED_IMAGE", message: "Unsupported photo format. Use JPG, PNG or WEBP." };
  if (info.w && info.h && Math.min(info.w, info.h) < TRYON_MIN_SIDE) return { status: 400, code: "IMAGE_TOO_SMALL", message: `Photo resolution too low (min ${TRYON_MIN_SIDE}px).` };
  return { blob: new Blob([bytes], { type: info.type }), info };
}
__name(decodePhoto, "decodePhoto");
// `user_image_file_id` (the value returned by assistant-upload-photo and passed back into
// assistant-tryon / the generate_try_on tool) is OUR OWN transient token: a crypto.randomUUID()
// key into this in-memory PHOTO_STORE Map, valid for PHOTO_TTL_MS and deleted after first use.
// It is NOT an OpenAI file id and is never sent to OpenAI or stored by OpenAI — this Worker never
// calls OpenAI's Files API. The raw image bytes go to OpenAI's images/edits endpoint directly.
var PHOTO_STORE = /* @__PURE__ */ new Map();
var PHOTO_TTL_MS = 5 * 60 * 1e3;
function purgePhotoStore() {
  const now = Date.now();
  for (const [id, entry] of PHOTO_STORE) {
    if (now - entry.t > PHOTO_TTL_MS) PHOTO_STORE.delete(id);
  }
  if (PHOTO_STORE.size > 500) PHOTO_STORE.clear();
}
__name(purgePhotoStore, "purgePhotoStore");
async function assistantUploadPhoto(request) {
  const g = guard(request);
  if (g) return g;
  const b = await readJson(request);
  if (!b) return tryErr(400, "BAD_REQUEST", "Bad JSON");
  const ph = decodePhoto(b.photo);
  if (ph.code) return tryErr(ph.status, ph.code, ph.message);
  purgePhotoStore();
  const id = crypto.randomUUID();
  PHOTO_STORE.set(id, { dataUrl: b.photo, t: Date.now() });
  logEvent("assistant-upload-photo", { ip: (request.headers.get("cf-connecting-ip") || "").split(".").slice(0, 2).join(".") + ".x.x" });
  return json(200, { user_image_file_id: id, expires_in: Math.round(PHOTO_TTL_MS / 1e3) });
}
__name(assistantUploadPhoto, "assistantUploadPhoto");
async function fetchTryOnAsset(url) {
  const base = (env("BYMARCCC_SITE_URL", "") || CURRENT_ORIGIN).replace(/\/$/, "");
  const abs = /^https?:/.test(url) ? url : `${base}/${String(url).replace(/^\//, "")}`;
  let r = null;
  try {
    if (ENV.ASSETS && typeof ENV.ASSETS.fetch === "function" && abs.startsWith(base)) r = await ENV.ASSETS.fetch(new Request(abs));
    if (!r || !r.ok) r = await fetch(abs);
  } catch { return null; }
  if (!r || !r.ok) return null;
  // re-type from the real bytes so OpenAI gets a correct mime (jpeg/png/webp only)
  const bytes = new Uint8Array(await r.arrayBuffer());
  const info = bytes.length ? readImageInfo(bytes) : null;
  if (!info || info.unsupported) return null;
  return new File([bytes], `ref.${info.type.split("/")[1]}`, { type: info.type });
}
__name(fetchTryOnAsset, "fetchTryOnAsset");
// Image model: env OPENAI_IMAGE_MODEL, else the newest GPT Image model the account accepts, falling back to gpt-image-1.
function tryOnModels() {
  const m = env("OPENAI_IMAGE_MODEL", "");
  return [...new Set([m, "gpt-image-1.5", "gpt-image-1"].filter(Boolean))];
}
__name(tryOnModels, "tryOnModels");
async function tryOnEdit(buildForm, deadline, models, fidelities = [true, false]) {
  let lastErr = null;
  for (const model of models || tryOnModels()) {
    for (const fidelity of fidelities) {
      const left = deadline - Date.now();
      if (left < 15e3) { const e = new Error("timeout"); e.name = "AbortError"; throw lastErr && lastErr.name === "AbortError…22176 tokens truncated…y="og:type" content="product">`, `<meta property="og:site_name" content="bymarccc">`,
    `<meta property="og:locale" content="${I18N_LOCALE[L] || "en_GB"}">`,
    `<meta property="og:title" content="${seoEsc(title)}">`, `<meta property="og:description" content="${seoEsc(desc)}">`,
    `<meta property="og:url" content="${seoEsc(canon)}">`, imgs[0] ? `<meta property="og:image" content="${seoEsc(imgs[0])}">` : "",
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
    `<script>window.BYM_SEO_TITLE=${JSON.stringify(title).replace(/</g, "\\u003c")};</script>`
  ].filter(Boolean).join("");
}
__name(seoHeadFor, "seoHeadFor");

// ---------------------------------------------------------------------------------------------
// Languages — /hu/, /it/, /bg/ serve the same pages translated (assets/i18n-<lang>.js holds the
// strings; assets/i18n.js swaps them in the browser). Unprefixed pages stay English, except for
// visitors who picked a language (cookie bym_lang) or browse from Hungary / Italy / Bulgaria.
// Prefixed pages price in that country's currency, so Google and Merchant Center see one price.
// ---------------------------------------------------------------------------------------------
var I18N_VERSION = "6";
var I18N_LANGS = ["fr", "de", "it", "es", "nl", "pt", "pl", "ro", "hu", "cs", "bg", "el", "sv"];
var I18N_AUTO = ["fr", "de", "it", "es", "nl", "pt", "pl", "hu", "cs", "bg", "el", "sv"];   // picked automatically from the browser language (Romanian visitors keep English unless they choose RO)
var I18N_RE = new RegExp("^/(" + I18N_LANGS.join("|") + ")(/.*)?$");
var I18N_PRICE_CC = { fr: "FR", de: "DE", it: "IT", es: "ES", nl: "NL", pt: "PT", pl: "PL", ro: "RO", hu: "HU", cs: "CZ", bg: "BG", el: "GR", sv: "SE" };
var I18N_LOCALE = { en: "en_GB", fr: "fr_FR", de: "de_DE", it: "it_IT", es: "es_ES", nl: "nl_NL", pt: "pt_PT", pl: "pl_PL", ro: "ro_RO", hu: "hu_HU", cs: "cs_CZ", bg: "bg_BG", el: "el_GR", sv: "sv_SE" };
// country → feed / landing-page language (others get English)
var I18N_COUNTRY_LANG = { FR: "fr", MC: "fr", BE: "fr", LU: "fr", DE: "de", AT: "de", CH: "de", LI: "de", IT: "it", SM: "it", ES: "es", AD: "es", NL: "nl", PT: "pt", PL: "pl", RO: "ro", MD: "ro", HU: "hu", CZ: "cs", BG: "bg", GR: "el", CY: "el", SE: "sv" };
function i18nAcceptLang(request) {
  const first = String(request.headers.get("accept-language") || "").split(",")[0].trim().slice(0, 2).toLowerCase();
  return I18N_AUTO.includes(first) ? first : null;
}
__name(i18nAcceptLang, "i18nAcceptLang");
var I18N_MEM = {};
async function i18nData(lang) {
  if (!I18N_LANGS.includes(lang)) return null;
  const c = I18N_MEM[lang];
  if (c && Date.now() - c.t < 5 * 6e4) return c.d;
  try {
    const r = await ENV.ASSETS.fetch(new Request(`${CURRENT_ORIGIN}/assets/i18n-${lang}.js`));
    if (r.ok) {
      const src = await r.text();
      const a = src.indexOf("/*BEGIN-JSON*/"), b = src.indexOf("/*END-JSON*/");
      const d = JSON.parse(src.slice(a + 14, b));
      const map = Object.create(null), up = Object.create(null);
      for (const k in d.map || {}) { const n = String(k).replace(/\s+/g, " ").trim(); map[n] = d.map[k]; up[n.toUpperCase()] = String(d.map[k]).toUpperCase(); }
      d._map = map; d._up = up;
      I18N_MEM[lang] = { t: Date.now(), d };
      return d;
    }
  } catch {}
  return c ? c.d : null;
}
__name(i18nData, "i18nData");
function i18nTr(D, s) {
  if (!D || s == null) return null;
  const n = String(s).replace(/\s+/g, " ").trim();
  return D._map[n] || D._up[n] || null;
}
__name(i18nTr, "i18nTr");
function i18nUrl(lang, pq) { return SEO_BASE + (lang && lang !== "en" ? "/" + lang : "") + (pq === "/" && lang && lang !== "en" ? "/" : pq); }
__name(i18nUrl, "i18nUrl");
function i18nAlternates(pq) {
  return ["en", ...I18N_LANGS].map((l) => `<link rel="alternate" hreflang="${l}" href="${seoEsc(i18nUrl(l, pq))}">`).join("") + `<link rel="alternate" hreflang="x-default" href="${seoEsc(i18nUrl("en", pq))}">`;
}
__name(i18nAlternates, "i18nAlternates");
function i18nCookie(request) {
  const m = /(?:^|;\s*)bym_lang=([a-z]{2})\b/.exec(request.headers.get("cookie") || "");
  return m && (m[1] === "en" || I18N_LANGS.includes(m[1])) ? m[1] : null;
}
__name(i18nCookie, "i18nCookie");

// Google Merchant Center product feeds — /merchant/<country>.xml for every country we ship to (de, fr, gb,
// us, ca, au…): description and link in the country's language (English where we have none), price +
// shipping in its currency (same rules as the site); the landing page link carries ?cc= so it shows that price.
async function merchantFeed(cc) {
  const lang = I18N_COUNTRY_LANG[cc] || "en";
  const D = await loadCatalogData();
  const T = lang !== "en" ? await i18nData(lang) : null;
  const tr = (x) => i18nTr(T, x) || x;
  const rule = geoRule(cc, await geoRates());
  const money = (n) => `${Number(n).toFixed(2)} ${rule.cur}`;
  const items = [];
  for (const k of seoProductKeys(D)) {
    const p = D.products[k];
    if (p.membersOnly || p.railArchive) continue;
    if (typeof p.price !== "number") continue;
    const imgs = seoImages(p);
    if (!imgs.length) continue;
    const desc = String(p.description ? tr(p.description) : [p.cut, ...(p.details || [])].filter(Boolean).map(tr).join(". ")).replace(/\s+/g, " ").slice(0, 4900);
    const gender = p.gender === "women" ? "female" : p.gender === "men" ? "male" : "unisex";
    const colourName = Array.isArray(p.colours) && p.colours[0] && p.colours[0].name ? tr(p.colours[0].name) : "";
    const colour = /^(?:as shown|default)$/i.test(colourName.trim()) ? "" : colourName;
    const sizes = Array.isArray(p.chart) ? p.chart.join("/") : p.chart === "one-size" ? "One Size" : "";
    const sale = typeof p.salePrice === "number" && p.salePrice < p.price;
    const f = [
      ["g:id", k], ["g:title", seoTitleCase(p.title).slice(0, 150)], ["g:description", desc],
      ["g:link", i18nUrl(lang, `/bymarccc-product?p=${encodeURIComponent(k)}&cc=${cc}`)],
      ["g:image_link", imgs[0]], ...imgs.slice(1, 11).map((u) => ["g:additional_image_link", u]),
      ["g:availability", p.soldOut ? "out_of_stock" : "in_stock"],
      ["g:price", money(geoPrice(p.price, rule))], ...(sale ? [["g:sale_price", money(geoPrice(p.salePrice, rule))]] : []),
      ["g:brand", "bymarccc"], ["g:condition", "new"], ["g:identifier_exists", "no"],
      ["g:google_product_category", "166"], ["g:gender", gender], ["g:age_group", "adult"],
      ...(colour ? [["g:color", colour]] : []), ...(sizes ? [["g:size", sizes]] : [])
    ];
    items.push(`<item>${f.map(([t, v]) => `<${t}>${seoEsc(v)}</${t}>`).join("")}<g:shipping><g:country>${cc}</g:country><g:price>${money(rule.ship)}</g:price></g:shipping></item>`);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>bymarccc ${cc}</title><link>${i18nUrl(lang, "/")}</link><description>bymarccc products for ${cc}</description>\n${items.join("\n")}\n</channel></rss>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
__name(merchantFeed, "merchantFeed");

// OpenAI Agentic Commerce discovery feed for the standard US upload market.
// Additional markets require confirmation from OpenAI during merchant onboarding.
// Registration and hosted-feed setup still require identity verification in Business Hub.
async function openaiProductFeed(cc) {
  const lang = I18N_COUNTRY_LANG[cc] || "en";
  const D = await loadCatalogData();
  const T = lang !== "en" ? await i18nData(lang) : null;
  const tr = (x) => i18nTr(T, x) || x;
  const rule = geoRule(cc, await geoRates());
  const money = (n) => `${Number(n).toFixed(2)} ${rule.cur}`;
  const jeans = (D.palettes && D.palettes.jeans) || [];
  const palette = (v) => typeof v === "string" ? ((D.palettes || {})[v] || []).map((c) => typeof c === "string" ? jeans.find((j) => j.id === c) : c).filter(Boolean) : Array.isArray(v) ? v : [];
  const sizesOf = (chart) => chart === "one-size" ? ["One size"] : typeof chart === "string" && chart.startsWith("jeans-") ? ["32", "34", "36", "38", "40", "42", "44"] : Array.isArray(chart) ? chart.map(String) : [];
  const idPart = (value) => slugify(value).slice(0, 60) || "default";
  const rows = [];
  for (const k of seoProductKeys(D)) {
    const p = D.products[k];
    if (!p || p.membersOnly || p.railArchive || typeof p.price !== "number") continue;
    const imgs = seoImages(p);
    if (!imgs.length) continue;
    const desc = String(p.description ? tr(p.description) : [p.cut, ...(p.details || [])].filter(Boolean).map(tr).join(". ")).replace(/\s+/g, " ").trim().slice(0, 5000);
    if (!desc) continue;
    const colours = palette(p.colours);
    const sizes = p.noSize ? ["Made to measure"] : sizesOf(p.chart);
    const variants = [];
    for (const colour of colours.length ? colours : [{ id: "as-shown", name: "As shown" }]) {
      for (const size of sizes.length ? sizes : ["One size"]) {
        variants.push({ colour, size, available: !p.soldOut && !(p.unavailable || []).includes(`${colour.id}:${size}`) });
      }
    }
    const hasVariants = variants.length > 1;
    for (const variant of variants) {
      const colourName = tr(variant.colour.name || "As shown");
      const variantTitle = hasVariants ? `${seoTitleCase(p.title)} — ${colourName} — ${variant.size}` : seoTitleCase(p.title);
      const row = {
        item_id: hasVariants ? `${k}-${idPart(variant.colour.id)}-${idPart(variant.size)}` : k,
        ...(hasVariants ? { group_id: k, listing_has_variations: true, variant_dict: { color: colourName, size: variant.size } } : {}),
        title: variantTitle.slice(0, 150),
        description: desc,
        url: i18nUrl(lang, `/bymarccc-product?p=${encodeURIComponent(k)}&cc=${cc}`),
        brand: "bymarccc",
        seller_name: "BYMARCCC GROUP S.R.L.",
        seller_url: `${SEO_BASE}/`,
        image_url: imgs[0],
        ...(imgs.length > 1 ? { additional_image_urls: imgs.slice(1, 11) } : {}),
        availability: variant.available ? "in_stock" : "out_of_stock",
        price: money(geoPrice(p.price, rule)),
        ...(typeof p.salePrice === "number" && p.salePrice > 0 && p.salePrice < p.price ? { sale_price: money(geoPrice(p.salePrice, rule)) } : {}),
        condition: "new",
        ...(p.gender === "women" || p.gender === "men" ? { gender: p.gender === "women" ? "female" : "male" } : { gender: "unisex" }),
        age_group: "adult",
        target_countries: ["US"],
        store_country: "RO",
        is_eligible_search: true,
        is_eligible_checkout: false
      };
      if (!hasVariants && colourName && !/^(?:as shown|default)$/i.test(colourName.trim())) row.color = colourName;
      rows.push(JSON.stringify(row));
    }
  }
  return new Response(rows.length ? `${rows.join("\n")}\n` : "", { headers: { "Content-Type": "application/jsonl; charset=utf-8", "Cache-Control": "public, max-age=900" } });
}
__name(openaiProductFeed, "openaiProductFeed");


// ---------------------------------------------------------------------------------------------
// Content pages, rendered on the server in every language (assets/content/<lang>.json):
//   /about-us  /delivery-returns  /contact-us  /faq  /journal  /journal/<slug>  /shop/<category>
// Same black / white / Jost look as the shop; prices in the visitor's (or the page country's) currency.
// ---------------------------------------------------------------------------------------------
var CONTENT_PAGES = ["about-us", "delivery-returns", "contact-us", "faq"];
var CONTENT_MEM = {};
async function contentData(lang) {
  const c = CONTENT_MEM[lang];
  if (c && Date.now() - c.t < 5 * 6e4) return c.d;
  try {
    const r = await ENV.ASSETS.fetch(new Request(`${CURRENT_ORIGIN}/assets/content/${lang}.json`));
    if (r.ok) { const d = await r.json(); CONTENT_MEM[lang] = { t: Date.now(), d }; return d; }
  } catch {}
  if (c) return c.d;
  return lang === "en" ? null : contentData("en");
}
__name(contentData, "contentData");
function contentRoute(path) {
  const p = String(path).replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  if (CONTENT_PAGES.includes(p.slice(1))) return { kind: "page", id: p.slice(1), path: p };
  if (p === "/journal") return { kind: "journal", path: p };
  let m = /^\/journal\/([a-z0-9-]+)$/.exec(p);
  if (m) return { kind: "post", id: m[1], path: p };
  m = /^\/shop\/([a-z0-9-]+)$/.exec(p);
  if (m) return { kind: "cat", id: m[1], path: p };
  return null;
}
__name(contentRoute, "contentRoute");
function contentProducts(D, filter) {
  const keys = seoProductKeys(D);
  if (filter.keys) return filter.keys.filter((k) => keys.includes(k));
  return keys.filter((k) => {
    const p = D.products[k];
    const g = p.gender || (Array.isArray(p.genders) ? p.genders.slice().sort().join("+") : "") || "?";
    const gOk = (filter.g || ["*"]).some((x) => x === "*" || x === g || (g === "men+women" && (x === "men" || x === "women")));
    const cOk = !filter.c || (p.collections || []).some((c) => filter.c.includes(c));
    return gOk && cOk;
  });
}
__name(contentProducts, "contentProducts");
var CONTENT_MONEY_LOCALE = { RON: "ro-RO", EUR: "de-DE", USD: "en-US", GBP: "en-GB", CHF: "de-CH", PLN: "pl-PL", CZK: "cs-CZ", HUF: "hu-HU", SEK: "sv-SE", DKK: "da-DK", NOK: "nb-NO", CAD: "en-US", AUD: "en-US" };
function contentMoney(n, cur) {
  if (cur === "RON") return `${Number.isInteger(n) ? n : Number(n).toFixed(2).replace(".", ",")} RON`;
  try { return new Intl.NumberFormat(CONTENT_MONEY_LOCALE[cur] || "en-GB", { style: "currency", currency: cur, maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(n); } catch { return `${n} ${cur}`; }
}
__name(contentMoney, "contentMoney");
var CONTENT_CSS = `*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff;color:#111;font-family:"Jost","Helvetica Neue",Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65}
a{color:inherit}img{max-width:100%;display:block}
.bh{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid #eee;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 24px}
.bh .logo{font-weight:600;letter-spacing:.08em;text-decoration:none;font-size:18px}
.bh nav{display:flex;gap:18px;flex-wrap:wrap;font-size:12px;letter-spacing:.14em;text-transform:uppercase}.bh nav a{text-decoration:none;opacity:.75}.bh nav a:hover{opacity:1}
.wrap{max-width:1100px;margin:0 auto;padding:28px 24px 64px}.narrow{max-width:760px}
.crumbs{font-size:12px;letter-spacing:.06em;color:#777;margin-bottom:18px}.crumbs a{text-decoration:none}
h1{font-weight:500;font-size:clamp(28px,4vw,42px);line-height:1.15;letter-spacing:-.01em;margin:0 0 18px}
h2{font-weight:500;font-size:22px;margin:36px 0 10px}h3{font-weight:500;font-size:18px;margin:24px 0 6px}
.lead{font-size:19px;color:#333}.muted{color:#777;font-size:13px}
.tbl{width:100%;border-collapse:collapse;margin:12px 0 4px;font-size:15px}.tbl th,.tbl td{border-bottom:1px solid #eee;padding:10px 8px;text-align:left}.tbl th{font-weight:500;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#777}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px 16px;margin-top:26px}
@media(max-width:900px){.grid{grid-template-columns:repeat(3,1fr)}}@media(max-width:600px){.grid{grid-template-columns:repeat(2,1fr);gap:18px 10px}.bh{padding:12px 16px;flex-wrap:wrap;gap:8px}.bh nav{width:100%;flex-wrap:nowrap;overflow-x:auto;gap:16px;white-space:nowrap;scrollbar-width:none}.wrap{padding:22px 16px 48px}}
.card{text-decoration:none}.card .im{aspect-ratio:2/3;background:#f5f4f1;overflow:hidden}.card img{width:100%;height:100%;object-fit:cover}
.card .t{font-size:13px;letter-spacing:.06em;text-transform:uppercase;margin-top:8px}.card .p{font-size:14px;color:#555}.card s{color:#aaa;margin-right:6px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:30px 0 0}.chips a{border:1px solid #ddd;border-radius:999px;padding:7px 14px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;text-decoration:none}
.posts{display:grid;gap:28px;margin-top:20px}.post{display:grid;grid-template-columns:200px 1fr;gap:20px;text-decoration:none}.post .im{aspect-ratio:4/5;background:#f5f4f1;overflow:hidden}.post img{width:100%;height:100%;object-fit:cover}
.post h2{margin:4px 0 8px;font-size:22px}@media(max-width:600px){.post{grid-template-columns:110px 1fr;gap:14px}.post h2{font-size:18px}}
.hero{aspect-ratio:4/3;overflow:hidden;background:#f5f4f1;margin:8px 0 24px}.hero img{width:100%;height:100%;object-fit:cover;object-position:center 20%}
details{border-bottom:1px solid #eee;padding:14px 0}summary{cursor:pointer;font-weight:500;font-size:17px;list-style:none}summary::-webkit-details-marker{display:none}summary:after{content:"+";float:right;font-weight:400}details[open] summary:after{content:"–"}details p{margin:10px 0 0;color:#333}
.btn{display:inline-block;background:#111;color:#fff;text-decoration:none;padding:13px 22px;border-radius:10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin-top:12px}
.site-footer{background:#f5f4f1;padding:40px 24px 26px;font-size:14px}.site-footer .cols{max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px 22px}.site-footer .cols a{text-decoration:none;opacity:.8}
.site-footer__bottom{max-width:1100px;margin:22px auto 0;padding-top:16px;border-top:1px solid #e2e0da;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;color:#777;font-size:12px}`;
async function contentRender(request, url, L, route) {
  const lang = L.lang || "en";
  const C = await contentData(lang), E = await contentData("en");
  if (!C) return null;
  const U = Object.assign({}, E && E.ui, C.ui);
  const base = L.prefixed ? `/${lang}` : "";
  const canonLang = L.prefixed ? lang : "en";
  const D = await loadCatalogData();
  const rates = await geoRates();
  const cc = L.cc || String((request.cf && request.cf.country) || request.headers.get("cf-ipcountry") || "RO").toUpperCase();
  const rule = geoRule(cc, rates);
  const T = lang !== "en" ? await i18nData(lang) : null;
  const tr = (x) => i18nTr(T, x) || x;
  const esc = seoEsc;
  const fix = (html) => String(html || "").replace(/href="\/(?!\/)/g, `href="${base}/`);
  const img = (p) => p && p.gallery && p.gallery[0] ? "/" + String(p.gallery[0].src).replace(/^\//, "") : "";
  const card = (k) => {
    const p = D.products[k]; if (!p) return "";
    const sale = typeof p.salePrice === "number" && p.salePrice < p.price;
    const price = (sale ? `<s>${esc(contentMoney(geoPrice(p.price, rule), rule.cur))}</s>` : "") + esc(contentMoney(geoPrice(sale ? p.salePrice : p.price, rule), rule.cur));
    return `<a class="card" href="${base}/bymarccc-product?p=${encodeURIComponent(k)}"><div class="im"><img loading="lazy" src="${esc(img(p))}" alt="${esc(p.title)}"></div><div class="t">${esc(p.title)}</div><div class="p">${price}</div></a>`;
  };
  const dateFmt = (d) => { try { return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, { day: "numeric", month: "long", year: "numeric" }).format(new Date(d + "T12:00:00Z")); } catch { return d; } };
  const crumb = (items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map(([n, h]) => h ? `<a href="${h}">${esc(n)}</a>` : esc(n)).join(" / ")}</nav>`;
  const crumbLd = (items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map(([n, h], i) => ({ "@type": "ListItem", position: i + 1, name: n, ...(h ? { item: SEO_BASE + h } : {}) })) });
  let title, desc, body, ld = [], ogImage = SEO_BASE + "/assets/img/lockscreen-alien.jpg", ogType = "website", narrow = true;
  const home = [U.home || "Home", `${base}/`];
  if (route.kind === "page") {
    const pg = C.pages[route.id] || (E && E.pages[route.id]); if (!pg) return null;
    title = pg.title; desc = pg.description;
    const items = [home, [pg.h1, null]];
    let faq = "";
    if (Array.isArray(pg.faqs) && pg.faqs.length) {
      faq = pg.faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
      ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: pg.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    }
    if (route.id === "about-us") ld.push(SEO_ORGANIZATION);
    ld.push(crumbLd(items.map(([n, h]) => [n, h])));
    body = `${crumb(items)}<h1>${esc(pg.h1)}</h1>${fix(pg.html)}${faq}`;
  } else if (route.kind === "journal") {
    const posts = (C.posts || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    title = `${U.journal || "Journal"} — bymarccc`; desc = (U.footerTag || "") + " " + posts.slice(0, 3).map((p) => p.title).join(" · ");
    desc = desc.slice(0, 158);
    const items = [home, [U.journal || "Journal", null]];
    ld.push(crumbLd(items), { "@context": "https://schema.org", "@type": "Blog", name: "bymarccc " + (U.journal || "Journal"), url: i18nUrl(canonLang, "/journal"), blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: i18nUrl(canonLang, "/journal/" + p.slug), datePublished: p.date })) });
    body = `${crumb(items)}<h1>${esc(U.journal || "Journal")}</h1><div class="posts">${posts.map((p) => `<a class="post" href="${base}/journal/${p.slug}"><div class="im"><img loading="lazy" src="${esc(img(D.products[(p.products || [])[0]]))}" alt=""></div><div><span class="muted">${esc(dateFmt(p.date))}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="btn">${esc(U.readMore || "Read the article")}</span></div></a>`).join("")}</div>`;
  } else if (route.kind === "post") {
    const p = (C.posts || []).find((x) => x.slug === route.id) || (E && (E.posts || []).find((x) => x.slug === route.id)); if (!p) return null;
    title = `${p.title} | bymarccc`; desc = p.description; ogType = "article";
    const hero = img(D.products[(p.products || [])[0]]);
    if (hero) ogImage = SEO_BASE + hero;
    const items = [home, [U.journal || "Journal", `${base}/journal`], [p.title, null]];
    ld.push(crumbLd(items), { "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date, inLanguage: lang, image: hero ? [SEO_BASE + hero] : undefined, author: { "@type": "Organization", name: "bymarccc" }, publisher: { "@type": "Organization", name: "bymarccc", logo: { "@type": "ImageObject", url: SEO_BASE + "/assets/img/lockscreen-alien.jpg" } }, mainEntityOfPage: i18nUrl(canonLang, "/journal/" + p.slug) });
    const more = (C.posts || []).filter((x) => x.slug !== p.slug).slice(0, 3);
    body = `${crumb(items)}<span class="muted">${esc(dateFmt(p.date))}</span><h1>${esc(p.title)}</h1>${hero ? `<div class="hero"><img src="${esc(hero)}" alt="${esc(p.title)}"></div>` : ""}${fix(p.html)}` +
      ((p.products || []).length ? `<h2>${esc(U.shopThePieces || "Shop the pieces")}</h2><div class="grid">${p.products.map(card).join("")}</div>` : "") +
      (more.length ? `<h2>${esc(U.latestArticles || "From the journal")}</h2><ul>${more.map((x) => `<li><a href="${base}/journal/${x.slug}">${esc(x.title)}</a></li>`).join("")}</ul>` : "");
  } else if (route.kind === "cat") {
    const c = C.categories[route.id] || (E && E.categories[route.id]); if (!c) return null;
    const keys = contentProducts(D, (E && E.categories[route.id] && E.categories[route.id].filter) || c.filter || {});
    title = `${c.title} | bymarccc`; desc = c.description; narrow = false;
    if (keys[0]) ogImage = SEO_BASE + img(D.products[keys[0]]);
    const items = [home, [U.shop || "Shop", null], [c.h1, null]];
    ld.push(crumbLd(items), { "@context": "https://schema.org", "@type": "CollectionPage", name: c.title, description: c.description, url: i18nUrl(canonLang, route.path), mainEntity: { "@type": "ItemList", numberOfItems: keys.length, itemListElement: keys.map((k, i) => ({ "@type": "ListItem", position: i + 1, url: i18nUrl(canonLang, `/bymarccc-product?p=${encodeURIComponent(k)}`), name: D.products[k].title })) } });
    const others = Object.keys(C.categories).filter((k) => k !== route.id);
    const cfaqs = Array.isArray(c.faqs) ? c.faqs : [];
    if (cfaqs.length) ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: cfaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
    body = `${crumb(items)}<h1>${esc(c.h1)}</h1><p class="lead">${esc(c.intro)}</p><div class="grid">${keys.map(card).join("")}</div>` +
      (c.body ? `<div class="catbody">${fix(c.body)}</div>` : "") +
      (cfaqs.length ? `<h2>${esc(U.faq || "FAQ")}</h2>${cfaqs.map(([q, a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}` : "") +
      `<div class="chips">${others.map((k) => `<a href="${base}/shop/${k}">${esc(C.categories[k].h1)}</a>`).join("")}</div>`;
  }
  const canon = i18nUrl(canonLang, route.path);
  const nav = [["women-tops", U.women || "Women"], ["men-jeans", U.men || "Men"], ["custom-bags", U.customize || "Customize"], ["sale", U.sale || "Sale"]];
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/bym-favicon-32.png?v=4"><link rel="icon" type="image/png" sizes="96x96" href="/assets/icons/bym-favicon-96.png?v=4"><link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/bym-favicon-192.png?v=4"><link rel="shortcut icon" href="/bym-favicon.ico?v=4"><link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/bym-apple-touch-icon.png?v=4">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${esc(canon)}">${i18nAlternates(route.path)}
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="bymarccc"><meta property="og:locale" content="${I18N_LOCALE[canonLang] || "en_GB"}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(canon)}"><meta property="og:image" content="${esc(ogImage)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/lockscreen-alien.jpg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<style>${CONTENT_CSS}</style>${ld.map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, "\\u003c")}</script>`).join("")}
<script>window.BYM_LANG=${JSON.stringify(lang)};</script><script src="/assets/i18n.js?v=${I18N_VERSION}" defer></script></head>
<body><!--email_off--><header class="bh"><a class="logo" href="${base}/">bymarccc</a><nav>${nav.map(([k, n]) => `<a href="${base}/shop/${k}">${esc(n)}</a>`).join("")}<a href="${base}/journal">${esc(U.journal || "Journal")}</a></nav></header>
<main class="wrap${narrow ? " narrow" : ""}">${body}</main>
<footer class="site-footer"><div class="cols"><a href="${base}/about-us">${esc(U.about || "About us")}</a><a href="${base}/faq">${esc(U.faq || "FAQ")}</a><a href="${base}/delivery-returns">${esc(U.delivery || "Delivery & Returns")}</a><a href="${base}/contact-us">${esc(U.contact || "Contact")}</a><a href="${base}/journal">${esc(U.journal || "Journal")}</a>${Object.keys(C.categories).map((k) => `<a href="${base}/shop/${k}">${esc(C.categories[k].h1)}</a>`).join("")}</div>
<div class="site-footer__bottom"><p>© ${new Date().getUTCFullYear()} bymarccc. ${esc(U.rights || "All rights reserved.")}</p></div></footer><!--/email_off--></body></html>`;
  const h = new Headers({ "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-cache", "Content-Language": lang, "Vary": "Cookie, Accept-Language" });
  if (L.prefixed) h.append("Set-Cookie", `bym_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`);
  return new Response(html, { status: 200, headers: h });
}
__name(contentRender, "contentRender");
async function contentSitemapEntries() {
  const E = await contentData("en");
  if (!E) return [];
  return [...CONTENT_PAGES.map((p) => "/" + p), "/journal", ...(E.posts || []).map((p) => "/journal/" + p.slug), ...Object.keys(E.categories || {}).map((k) => "/shop/" + k)];
}
__name(contentSitemapEntries, "contentSitemapEntries");

// ---------------------------------------------------------------------------------------------
// Customer accounts — bymarccc CIRCLE (D1 binding ORDERS_DB). Sign in with an e-mailed 6-digit code (no passwords).
// Tiers on LIFETIME spend (RON, before shipping, after discounts; cancelled/returned orders excluded):
//   Bronze 0 · Silver 1 500 (−10 %, free shipping) · Gold 4 000 (−20 %, free shipping, early access to drops)
//   Platinum 10 000 (−30 %, free shipping, early access). Everyone gets their own playlist.
// Also: orders & returns, credits, address book, wishlist, communication preferences, refer a friend
// (friend −10 % on the first order, you −10 % on your next order). Discounts are applied on the server at checkout.
// GOATIFY reads/updates customers through /api/account-admin (signed with GOATIFY_SITE_SECRET).
// ---------------------------------------------------------------------------------------------
var ACCT_COOKIE = "bym_acct";
var ACCT_TTL = 60 * 60 * 24 * 180;
var YTM_LIMIT = { bronze: 25, silver: 50, gold: 75, platinum: null };   // songs we connect per tier (null = unlimited)
var ACCT_TIERS = [
  { id: "bronze", name: "Bronze", min: 0, pct: 0, freeShip: false, drops: false },
  { id: "silver", name: "Silver", min: 1500, pct: 10, freeShip: true, drops: false },
  { id: "gold", name: "Gold", min: 4000, pct: 20, freeShip: true, drops: true },
  { id: "platinum", name: "Platinum", min: 10000, pct: 30, freeShip: true, drops: true }
];
var ACCT_REF_PCT = 10;
var acctReady = null;
function acctDb() { return ordersDb(); }
__name(acctDb, "acctDb");
async function acctInit() {
  const db = acctDb();
  if (!db) throw Object.assign(new Error("ACCOUNTS_NOT_CONFIGURED"), { status: 503 });
  if (!acctReady) acctReady = db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS acct_customers (email TEXT PRIMARY KEY, name TEXT, phone TEXT, created_at TEXT NOT NULL, ref_code TEXT UNIQUE, referred_by TEXT, prefs TEXT, spend_import REAL DEFAULT 0, tier_override TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_codes (email TEXT PRIMARY KEY, code_hash TEXT NOT NULL, expires INTEGER NOT NULL, tries INTEGER NOT NULL DEFAULT 0, sent_at INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_sessions (token TEXT PRIMARY KEY, email TEXT NOT NULL, expires INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_addresses (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, data TEXT NOT NULL, is_default INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_wishlist (email TEXT NOT NULL, pkey TEXT NOT NULL, added_at TEXT NOT NULL, PRIMARY KEY (email, pkey))"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_playlist (email TEXT NOT NULL, track TEXT NOT NULL, added_at TEXT NOT NULL, PRIMARY KEY (email, track))"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_ytm (email TEXT PRIMARY KEY, url TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', updated_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_shared (id TEXT PRIMARY KEY, owner TEXT NOT NULL, invite TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_shared_members (sid TEXT NOT NULL, email TEXT NOT NULL, joined_at TEXT NOT NULL, PRIMARY KEY (sid, email))"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_shared_tracks (sid TEXT NOT NULL, track TEXT NOT NULL, added_by TEXT NOT NULL, added_at TEXT NOT NULL, PRIMARY KEY (sid, track))"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_orders (order_id TEXT PRIMARY KEY, email TEXT NOT NULL, created_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'placed', pay TEXT, currency TEXT, total_local REAL, ship_local REAL, total_ron REAL NOT NULL DEFAULT 0, discount_pct REAL DEFAULT 0, credit_ron REAL DEFAULT 0, items TEXT, ship_to TEXT)"),
    db.prepare("CREATE INDEX IF NOT EXISTS acct_orders_email ON acct_orders (email, created_at)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_credits (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL, kind TEXT NOT NULL, amount_ron REAL NOT NULL DEFAULT 0, pct REAL NOT NULL DEFAULT 0, note TEXT, created_at TEXT NOT NULL, expires_at TEXT, used_order TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_avatars (email TEXT PRIMARY KEY, avatar TEXT NOT NULL, updated_at TEXT NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS acct_referrals (id INTEGER PRIMARY KEY AUTOINCREMENT, referrer TEXT NOT NULL, referee TEXT NOT NULL UNIQUE, order_id TEXT, status TEXT NOT NULL, created_at TEXT NOT NULL)")
  ]).catch((e) => { acctReady = null; throw e; });
  await acctReady;
  return db;
}
__name(acctInit, "acctInit");
var acctNow = () => new Date().toISOString();
var acctRand = (n) => { const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; const r = crypto.getRandomValues(new Uint8Array(n)); return [...r].map((x) => a[x % a.length]).join(""); };
async function acctSha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join(""); }
__name(acctSha, "acctSha");
var acctCookie = (token, maxAge) => `${ACCT_COOKIE}=${token}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
async function acctSessionEmail(request) {
  const db = acctDb(); if (!db) return null;
  const token = readCookie(request, ACCT_COOKIE);
  if (!token || !/^[A-Za-z0-9_-]{24,}$/.test(token)) return null;
  try { await acctInit(); } catch { return null; }
  const r = await db.prepare("SELECT email, expires FROM acct_sessions WHERE token = ?1").bind(await acctSha(token)).first();
  if (!r || r.expires < Date.now() / 1e3) return null;
  return r.email;
}
__name(acctSessionEmail, "acctSessionEmail");
async function acctSpend(db, email) {
  const since = "1970-01-01T00:00:00.000Z";   // lifetime spend — tiers never expire
  const r = await db.prepare("SELECT COALESCE(SUM(total_ron),0) AS s, COUNT(*) AS n FROM acct_orders WHERE email = ?1 AND created_at >= ?2 AND status NOT IN ('cancelled','returned','refunded')").bind(email, since).first();
  const c = await db.prepare("SELECT spend_import, tier_override FROM acct_customers WHERE email = ?1").bind(email).first();
  return { spend: Math.round(((r && r.s) || 0) + ((c && c.spend_import) || 0)), orders: (r && r.n) || 0, override: c && c.tier_override };
}
__name(acctSpend, "acctSpend");
function acctTierFor(spend, override) {
  let t = ACCT_TIERS[0];
  for (const x of ACCT_TIERS) if (spend >= x.min) t = x;
  if (override) { const o = ACCT_TIERS.find((x) => x.id === override); if (o && o.min > t.min) t = o; }
  const i = ACCT_TIERS.indexOf(t), next = ACCT_TIERS[i + 1] || null;
  return { tier: t, next, toNext: next ? Math.max(0, next.min - spend) : 0 };
}
__name(acctTierFor, "acctTierFor");
// discount context for a checkout: best single percentage (tier / first-order referral / referral reward) + free shipping + credit
// bymarccc app welcome: 20% off for anyone who gave their e-mail in the app. The app gets a signed cookie from "app-signup"
// (HMAC of the e-mail) and sets it inside its web view; it only unlocks this discount, never the account's data.
var APP_DISC_PCT = 20;
async function appDiscSig(email) {
  const secret = env("ORDER_LINK_SECRET") || env("RESEND_API_KEY");
  if (!secret || !email) return "";
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("appdisc:" + email));
  return [...new Uint8Array(sig)].map((x) => x.toString(16).padStart(2, "0")).join("").slice(0, 32);
}
__name(appDiscSig, "appDiscSig");
async function appDiscEmail(request) {
  const raw = readCookie(request, "bym_appd");
  if (!raw) return null;
  const i = raw.indexOf(".");
  if (i < 16) return null;
  const sig = raw.slice(0, i);
  let email = "";
  try { email = decodeURIComponent(raw.slice(i + 1)); } catch { return null; }
  if (!email || email.length > 254 || sig !== await appDiscSig(email)) return null;
  return email;
}
__name(appDiscEmail, "appDiscEmail");
async function acctCheckoutContext(request) {
  const email = await acctSessionEmail(request);
  if (!email) {
    const ae = await appDiscEmail(request);
    return ae ? { email: ae, tier: "app", tierName: "bymarccc app", pct: APP_DISC_PCT, why: "bymarccc app welcome", voucher: null, freeShip: false, creditRon: 0 } : null;
  }
  const db = acctDb();
  const sp = await acctSpend(db, email), tf = acctTierFor(sp.spend, sp.override);
  let pct = tf.tier.pct, why = tf.tier.pct ? tf.tier.name : "", voucher = null;
  const cust = await db.prepare("SELECT referred_by FROM acct_customers WHERE email = ?1").bind(email).first();
  const anyOrder = await db.prepare("SELECT 1 FROM acct_orders WHERE email = ?1 LIMIT 1").bind(email).first();
  if (cust && cust.referred_by && !anyOrder && ACCT_REF_PCT > pct) { pct = ACCT_REF_PCT; why = "Welcome (referral)"; }
  const now = acctNow();
  const v = await db.prepare("SELECT id, pct FROM acct_credits WHERE email = ?1 AND kind = 'pct' AND used_order IS NULL AND (expires_at IS NULL OR expires_at > ?2) ORDER BY pct DESC LIMIT 1").bind(email, now).first();
  if (v && v.pct > pct) { pct = v.pct; why = "Referral reward"; voucher = v.id; }
  const cr = await db.prepare("SELECT COALESCE(SUM(amount_ron),0) AS s FROM acct_credits WHERE email = ?1 AND kind IN ('credit','refund') AND used_order IS NULL AND (expires_at IS NULL OR expires_at > ?2)").bind(email, now).first();
  if (pct < APP_DISC_PCT && await appDiscEmail(request)) { pct = APP_DISC_PCT; why = "bymarccc app welcome"; voucher = null; }
  return { email, tier: tf.tier.id, tierName: tf.tier.name, pct, why, voucher, freeShip: tf.tier.freeShip, creditRon: Math.max(0, Math.round(((cr && cr.s) || 0) * 100) / 100) };
}
__name(acctCheckoutContext, "acctCheckoutContext");
// never charge less than the catalogue price for a known product (the bag's price comes from the browser)
async function acctTrustedRon(items) {
  const D = await loadCatalogData().catch(() => null);
  const byId = new Map();
  if (D && D.products) for (const k in D.products) { const p = D.products[k]; if (p && p.id) byId.set(String(p.id), p); byId.set(k, p); }
  return items.map((it) => {
    const id = String(it.id || "").split(":").slice(0, 2).join(":"), p = byId.get(id) || byId.get(String(it.id || "").split(":")[0]);
    const floor = p ? (typeof p.salePrice === "number" ? p.salePrice : p.price) : 0;
    const price = Number(it.price || 0);
    const out = { ...it, price: typeof floor === "number" && floor > price ? floor : price };
    // SALES pieces are one-offs: never more than 1 of the same line
    if (p && Array.isArray(p.collections) && p.collections.includes("sales")) { if ("quantity" in out || !("qty" in out)) out.quantity = 1; if ("qty" in out) out.qty = 1; }
    return out;
  });
}
__name(acctTrustedRon, "acctTrustedRon");
function acctApplyPct(localUnit, pct, cur) {
  if (!pct) return localUnit;
  const v = localUnit * (1 - pct / 100);
  return cur === "RON" ? Math.round(v * 100) / 100 : Math.round(v);
}
__name(acctApplyPct, "acctApplyPct");
// 3 pieces in the bag -> 50% off the single cheapest unit (mirrors the client's promoThreeForCheapest in checkout.html)
function promoThreeForCheapestMinor(items, pct, rule) {
  const totalQty = items.reduce((s, it) => s + Math.max(1, Math.min(99, Math.round(Number(it.quantity || 1)))), 0);
  if (totalQty < 3) return 0;
  const units = [];
  items.forEach((it) => {
    const unit = Math.max(0, Math.round(acctApplyPct(geoPrice(it.price, rule), pct, rule.cur) * 100));
    const qty = Math.max(1, Math.min(99, Math.round(Number(it.quantity || 1))));
    for (let i = 0; i < qty; i++) units.push(unit);
  });
  if (!units.length) return 0;
  return Math.round(Math.min(...units) / 2);
}
__name(promoThreeForCheapestMinor, "promoThreeForCheapestMinor");
// record an accepted order on the customer's account (also: referral rewards, used vouchers/credits)
async function acctRecordOrder(o, info) {
  const db = acctDb(); if (!db) return;
  await acctInit();
  const email = normEmail(info.email || (o.customer && o.customer.email));
  if (!validEmail(email)) return;
  const exists = await db.prepare("SELECT 1 FROM acct_orders WHERE order_id = ?1").bind(o.order_id).first();
  if (exists) return;
  const c = o.customer || {};
  await db.prepare("INSERT INTO acct_orders (order_id, email, created_at, status, pay, currency, total_local, ship_local, total_ron, discount_pct, credit_ron, items, ship_to) VALUES (?1,?2,?3,'placed',?4,?5,?6,?7,?8,?9,?10,?11,?12)")
    .bind(o.order_id, email, acctNow(), info.pay || "", info.currency || "RON", Number(info.totalLocal) || 0, Number(info.shipLocal) || 0, Math.max(0, Number(info.totalRon) || 0), Number(info.pct) || 0, Number(info.creditRon) || 0,
      JSON.stringify((info.items || []).slice(0, 50)), JSON.stringify({ full_name: c.full_name, address: c.address, apartment: c.apartment, city: c.city, postal_code: c.postal_code, country: c.country, phone: c.phone })).run();
  if (info.voucher) await db.prepare("UPDATE acct_credits SET used_order = ?2 WHERE id = ?1 AND used_order IS NULL").bind(info.voucher, o.order_id).run();
  if (info.creditRon > 0) {
    let left = info.creditRon;
    const rows = (await db.prepare("SELECT id, amount_ron FROM acct_credits WHERE email = ?1 AND kind IN ('credit','refund') AND used_order IS NULL ORDER BY created_at").bind(email).all()).results || [];
    for (const r of rows) {
      if (left <= 0) break;
      if (r.amount_ron <= left + 0.001) { await db.prepare("UPDATE acct_credits SET used_order = ?2 WHERE id = ?1").bind(r.id, o.order_id).run(); left -= r.amount_ron; }
      else { await db.prepare("UPDATE acct_credits SET amount_ron = ?2 WHERE id = ?1").bind(r.id, Math.round((r.amount_ron - left) * 100) / 100).run(); await db.prepare("INSERT INTO acct_credits (email, kind, amount_ron, note, created_at, used_order) VALUES (?1,'credit',?2,'Used at checkout',?3,?4)").bind(email, left, acctNow(), o.order_id).run(); left = 0; }
    }
  }
  // first order of a referred customer → the friend who invited them gets −10 % on their next order (valid 60 days)
  const cust = await db.prepare("SELECT referred_by FROM acct_customers WHERE email = ?1").bind(email).first();
  if (cust && cust.referred_by) {
    const ref = await db.prepare("SELECT id, status FROM acct_referrals WHERE referee = ?1").bind(email).first();
    if (ref && ref.status === "signed_up") {
      await db.prepare("UPDATE acct_referrals SET status = 'ordered', order_id = ?2 WHERE id = ?1").bind(ref.id, o.order_id).run();
      await db.prepare("INSERT INTO acct_credits (email, kind, pct, note, created_at, expires_at) VALUES (?1,'pct',?2,?3,?4,?5)").bind(cust.referred_by, ACCT_REF_PCT, `Referral reward — ${email.replace(/(.).+(@.+)/, "$1…$2")} placed their first order`, acctNow(), new Date(Date.now() + 60 * 864e5).toISOString()).run();
    }
  }
}
__name(acctRecordOrder, "acctRecordOrder");
var ACCT_AVATARS = ["/assets/img/avatars/avatar-1.webp", "/assets/img/avatars/avatar-2.webp"];
async function acctProfile(db, email) {
  const c = await db.prepare("SELECT * FROM acct_customers WHERE email = ?1").bind(email).first();
  if (!c) return null;
  const sp = await acctSpend(db, email), tf = acctTierFor(sp.spend, sp.override);
  let prefs = {}; try { prefs = JSON.parse(c.prefs || "{}"); } catch {}
  const av = await db.prepare("SELECT avatar FROM acct_avatars WHERE email = ?1").bind(email).first().catch(() => null);
  const avatar = av && av.avatar ? av.avatar : "d" + (parseInt((await acctSha(email)).slice(0, 6), 16) % ACCT_AVATARS.length);   // every new account gets one of the bymarccc avatars
  return {
    email, name: c.name || "", phone: c.phone || "", since: c.created_at, prefs,
    avatar, avatarUrl: /^d\d$/.test(avatar) ? ACCT_AVATARS[+avatar.slice(1)] || ACCT_AVATARS[0] : avatar, avatars: ACCT_AVATARS,
    refCode: c.ref_code, refLink: `${SEO_BASE}/r/${c.ref_code}`,
    spend: sp.spend, orders: sp.orders,
    tier: { id: tf.tier.id, name: tf.tier.name, pct: tf.tier.pct, freeShip: tf.tier.freeShip, drops: tf.tier.drops },
    next: tf.next ? { id: tf.next.id, name: tf.next.name, min: tf.next.min, pct: tf.next.pct } : null, toNext: tf.toNext,
    tiers: ACCT_TIERS
  };
}
__name(acctProfile, "acctProfile");
// OpenAI cut-out, capped at ~$0.02 per photo: gpt-image-1-mini medium (fallback gpt-image-1.5 low), fixed size from the
// photo's aspect, no input_fidelity (that alone multiplies the input cost), one model try per call — never the try-on chain.
async function removeBgOpenAI(buf, type) {
  if (!env("OPENAI_API_KEY")) return json(503, { error: "NOT_CONFIGURED" });
  const prompt = "Remove the background completely and return only the main subject on a fully transparent background. Keep the whole subject: the entire head and hair, the whole body and every garment and accessory, completely uncropped. The subject must stay at exactly the same position, size and proportions as in the input. Do not redraw, restyle, recolour or change anything about the subject.";
  const info = readImageInfo(new Uint8Array(buf));
  const size = tryOnSize(info);
  const plan = [[env("OPENAI_BG_MODEL", "gpt-image-1-mini"), "medium"], ["gpt-image-1.5", "low"]];
  const buildForm = (model) => {
    const q = (plan.find((x) => x[0] === model) || plan[0])[1];
    const fd = new FormData();
    fd.append("model", model); fd.append("prompt", prompt);
    fd.append("image", new File([buf], "upload." + type.split("/")[1], { type }));
    fd.append("background", "transparent"); fd.append("output_format", "png"); fd.append("quality", q); fd.append("size", size); fd.append("n", "1");
    return fd;
  };
  try {
    const { out } = await tryOnEdit((model) => buildForm(model), Date.now() + 9e4, [...new Set(plan.map((x) => x[0]))], [false]);
    const b64 = out && out.data && out.data[0] && out.data[0].b64_json;
    if (!b64) return json(502, { error: "UPSTREAM_FAILED" });
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    return new Response(bin, { status: 200, headers: { "Content-Type": "image/png", "Cache-Control": "no-store" } });
  } catch (e) {
    return json(502, { error: "UPSTREAM_FAILED", detail: String(e && e.message || e).slice(0, 200) });
  }
}
__name(removeBgOpenAI, "removeBgOpenAI");
// POST /api/removebg — background removal for the bag customiser: ChatGPT image API (~$0.02/photo); Picsart only if PICSART_API_KEY is set.
// Body = the shopper's image (image/jpeg|png|webp, ≤ 8 MB). Returns the transparent PNG; 503 when not configured
// so the page falls back to the in-browser remover.
async function removeBgApi(request) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  if (!checkOrigin(request)) return json(403, { error: "Forbidden origin" });
  if (!rateLimit(request, 8)) return json(429, { error: "Too many requests. Please wait a moment." });
  const key = env("PICSART_API_KEY");
  const type = (request.headers.get("content-type") || "").split(";")[0].trim();
  if (!/^image\/(jpeg|png|webp)$/.test(type)) return json(415, { error: "Unsupported image type" });
  const buf = await request.arrayBuffer();
  if (!buf.byteLength || buf.byteLength > 8 * 1024 * 1024) return json(413, { error: "Image too large" });
  if (!key) return removeBgOpenAI(buf, type);   // no Picsart key: OpenAI (OPENAI_API_KEY) does the cut-out
  const fd = new FormData();
  fd.append("image", new Blob([buf], { type }), "upload." + type.split("/")[1]);
  fd.append("output_type", "cutout"); fd.append("format", "PNG");
  let r;
  try { r = await fetch("https://api.picsart.io/tools/1.0/removebg", { method: "POST", headers: { "X-Picsart-API-Key": key, accept: "application/json" }, body: fd }); }
  catch (e) { return removeBgOpenAI(buf, type); }
  const j = await r.json().catch(() => null);
  const out = j && j.data && j.data.url;
  if (!r.ok || !out) return removeBgOpenAI(buf, type);   // Picsart out of credits / failing: ChatGPT cut-out instead
  const img = await fetch(out).catch(() => null);
  if (!img || !img.ok) return removeBgOpenAI(buf, type);
  return new Response(img.body, { status: 200, headers: { "Content-Type": "image/png", "Cache-Control": "no-store" } });
}
__name(removeBgApi, "removeBgApi");
async function accountApi(request) {
  let db;
  try { db = await acctInit(); } catch (e) { return json(e.status || 500, { error: "ACCOUNTS_NOT_CONFIGURED" }); }
  const url = new URL(request.url);
  const b = request.method === "POST" ? (await readJson(request)) || {} : {};
  const action = String(b.action || url.searchParams.get("action") || "me");
  if (request.method === "POST" && !checkOrigin(request)) return json(403, { error: "Forbidden origin" });
  // ---- bymarccc app: e-mail given at the "I am human" intro → customer record (shows in GOATIFY → Customers) ----
  if (action === "app-signup") {
    if (!rateLimit(request, 10)) return json(429, { error: "Too many attempts. Please wait a minute." });
    const email = normEmail(b.email);
    if (!email || email.length > 254 || !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email)) return json(400, { error: "INVALID_EMAIL" });
    const c = await db.prepare("SELECT prefs FROM acct_customers WHERE email = ?1").bind(email).first();
    if (!c) await db.prepare("INSERT INTO acct_customers (email, name, created_at, ref_code, prefs) VALUES (?1,?2,?3,?4,?5)").bind(email, "", acctNow(), acctRand(7), JSON.stringify({ news: true, drops: true, source: "app", app_signup_at: acctNow() })).run();
    return json(200, { ok: true, existing: !!c, email, token: await appDiscSig(email) });
  }

  // ---- sign in: e-mail → 6-digit code → session ----
  if (action === "start") {
    if (!rateLimit(request, 6)) return json(429, { error: "Too many attempts. Please wait a minute." });
    const email = normEmail(b.email);
    if (!validEmail(email)) return json(400, { error: "Please enter a valid e-mail address." });
    if (!env("RESEND_API_KEY") || !env("ORDER_EMAIL_FROM")) return json(503, { error: "EMAIL_NOT_CONFIGURED" });
    const prev = await db.prepare("SELECT sent_at FROM acct_codes WHERE email = ?1").bind(email).first();
    if (prev && Date.now() / 1e3 - prev.sent_at < 30) return json(429, { error: "We just sent you a code. Please check your inbox." });
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, "0");
    await db.prepare("INSERT INTO acct_codes (email, code_hash, expires, tries, sent_at) VALUES (?1,?2,?3,0,?4) ON CONFLICT(email) DO UPDATE SET code_hash = excluded.code_hash, expires = excluded.expires, tries = 0, sent_at = excluded.sent_at")
      .bind(email, await acctSha(`${email}:${code}`), Math.floor(Date.now() / 1e3) + 900, Math.floor(Date.now() / 1e3)).run();
    const F = "-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
    // digits drop into their boxes one by one: animated GIFs (play in Yahoo, Gmail, Apple Mail, Outlook.com); the code is also written as text below
    const ORIGIN = "https://bymarccc.com";
    const digits = code.split("").map((d, k) => `<td style="width:44px;height:58px;padding:0"><img src="${ORIGIN}/assets/email/otp/${k}${d}.gif" width="44" height="58" alt="${d}" style="display:block;width:44px;height:58px;border:0;border-radius:12px;background:#f4f3ef;font-family:${F};font-size:30px;font-weight:800;color:#111;text-align:center;line-height:58px"></td>${k < 5 ? '<td style="width:8px"></td>' : ""}`).join("");
    const html = `<!doctype html><html><head><meta name="color-scheme" content="light only"></head><body style="margin:0;background:#f4f3ef"><div style="display:none;max-height:0;overflow:hidden">Your bymarccc verification code is ${code}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:28px 12px"><table role="presentation" width="100%" style="max-width:480px;background:#fff;border-radius:20px"><tr><td style="padding:28px;font-family:${F}"><div style="font-size:15px;font-weight:700;letter-spacing:5px">bymarccc</div><h1 style="margin:22px 0 8px;font-size:22px">Your verification code</h1><p style="margin:0 0 20px;color:#6b6b68;font-size:15px">Enter this code on bymarccc.com to open your account. It expires in 15 minutes.</p><table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:0 auto"><tr>${digits}</tr></table><p style="margin:20px 0 0;color:#6b6b68;font-size:14px;text-align:center">Your code: <b style="color:#111;letter-spacing:2px">${code}</b></p><p style="margin:18px 0 0;color:#9a9a96;font-size:12px">If you didn't ask for this, you can ignore this e-mail.</p></td></tr></table></td></tr></table></body></html>`;
    try { await resendSend({ from: env("ORDER_EMAIL_FROM"), to: [email], subject: `${code} is your bymarccc verification code`, html, text: `Your bymarccc verification code is ${code}. It expires in 15 minutes.` }); }
    catch (e) { return json(502, { error: "We couldn't send the e-mail. Please try again." }); }
    return json(200, { ok: true });
  }
  if (action === "verify") {
    if (!rateLimit(request, 12)) return json(429, { error: "Too many attempts. Please wait a minute." });
    const email = normEmail(b.email), code = String(b.code || "").replace(/\D/g, "");
    const row = await db.prepare("SELECT * FROM acct_codes WHERE email = ?1").bind(email).first();
    if (!row || row.expires < Date.now() / 1e3 || row.tries >= 5) return json(400, { error: "This code has expired. Ask for a new one." });
    if (row.code_hash !== await acctSha(`${email}:${code}`)) { await db.prepare("UPDATE acct_codes SET tries = tries + 1 WHERE email = ?1").bind(email).run(); return json(400, { error: "Wrong code. Please check and try again." }); }
    await db.prepare("DELETE FROM acct_codes WHERE email = ?1").bind(email).run();
    let cust = await db.prepare("SELECT email FROM acct_customers WHERE email = ?1").bind(email).first();
    if (!cust) {
      let refBy = null;
      const refCode = String(readCookie(request, "bym_ref") || b.ref || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (refCode) { const r = await db.prepare("SELECT email FROM acct_customers WHERE ref_code = ?1").bind(refCode).first(); if (r && r.email !== email) refBy = r.email; }
      const prev = await db.prepare("SELECT 1 FROM acct_orders WHERE email = ?1 LIMIT 1").bind(email).first();
      if (prev) refBy = null;   // referral is for new customers only
      let code7 = acctRand(7);
      for (let i = 0; i < 3; i++) { const x = await db.prepare("SELECT 1 FROM acct_customers WHERE ref_code = ?1").bind(code7).first(); if (!x) break; code7 = acctRand(7); }
      await db.prepare("INSERT INTO acct_customers (email, name, created_at, ref_code, referred_by, prefs) VALUES (?1,?2,?3,?4,?5,?6)").bind(email, String(b.name || "").slice(0, 80), acctNow(), code7, refBy, JSON.stringify({ news: true, drops: true })).run();
      if (refBy) await db.prepare("INSERT OR IGNORE INTO acct_referrals (referrer, referee, status, created_at) VALUES (?1,?2,'signed_up',?3)").bind(refBy, email, acctNow()).run();
    }
    const token = b64(crypto.getRandomValues(new Uint8Array(30))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    await db.prepare("INSERT INTO acct_sessions (token, email, expires) VALUES (?1,?2,?3)").bind(await acctSha(token), email, Math.floor(Date.now() / 1e3) + ACCT_TTL).run();
    await db.prepare("DELETE FROM acct_sessions WHERE expires < ?1").bind(Math.floor(Date.now() / 1e3)).run().catch(() => {});
    return json(200, { ok: true, profile: await acctProfile(db, email) }, { "Set-Cookie": acctCookie(token, ACCT_TTL) });
  }
  if (action === "logout") {
    const token = readCookie(request, ACCT_COOKIE);
    if (token) await db.prepare("DELETE FROM acct_sessions WHERE token = ?1").bind(await acctSha(token)).run().catch(() => {});
    return json(200, { ok: true }, { "Set-Cookie": acctCookie("", 0) });
  }
  // ---- everything below needs a session ----
  const email = await acctSessionEmail(request);
  if (action === "me" && !email) return json(200, { profile: null });
  if (action === "checkout" && !email) { const actx0 = await acctCheckoutContext(request).catch(() => null); if (actx0) return json(200, { ctx: actx0, profile: null, address: null }); }
  if (!email) return json(401, { error: "Please sign in." });
  if (action === "me") return json(200, { profile: await acctProfile(db, email) });
  if (action === "checkout") {
    const ctx = await acctCheckoutContext(request);
    const p = await acctProfile(db, email);
    const addr = await db.prepare("SELECT data FROM acct_addresses WHERE email = ?1 ORDER BY is_default DESC, id DESC LIMIT 1").bind(email).first();
    let a = null; try { a = addr ? JSON.parse(addr.data) : null; } catch {}
    return json(200, { ctx, profile: p && { email: p.email, name: p.name, phone: p.phone, tier: p.tier }, address: a });
  }
  if (action === "update") {
    const name = String(b.name ?? "").trim().slice(0, 80), phone = String(b.phone ?? "").replace(/[^\d+ ()-]/g, "").slice(0, 30);
    await db.prepare("UPDATE acct_customers SET name = ?2, phone = ?3 WHERE email = ?1").bind(email, name, phone).run();
    return json(200, { profile: await acctProfile(db, email) });
  }
  if (action === "avatar") {   // "d0" / "d1" = a bymarccc avatar, or the shopper's own photo (small JPEG data URL, resized in the browser)
    const v = String(b.avatar || "");
    const ok = /^d\d$/.test(v) && +v.slice(1) < ACCT_AVATARS.length || /^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= 120000;
    if (!ok) return json(400, { error: "Please choose a smaller photo." });
    await db.prepare("INSERT INTO acct_avatars (email, avatar, updated_at) VALUES (?1,?2,?3) ON CONFLICT(email) DO UPDATE SET avatar = excluded.avatar, updated_at = excluded.updated_at").bind(email, v, acctNow()).run();
    return json(200, { profile: await acctProfile(db, email) });
  }
  if (action === "prefs") {
    const prefs = { news: !!b.news, drops: !!b.drops, sms: !!b.sms };
    await db.prepare("UPDATE acct_customers SET prefs = ?2 WHERE email = ?1").bind(email, JSON.stringify(prefs)).run();
    return json(200, { prefs });
  }
  if (action === "delete") {
    if (String(b.confirm || "") !== "DELETE") return json(400, { error: "Type DELETE to confirm." });
    for (const t of ["acct_sessions", "acct_addresses", "acct_wishlist", "acct_playlist", "acct_codes", "acct_shared_members", "acct_avatars"]) await db.prepare(`DELETE FROM ${t} WHERE email = ?1`).bind(email).run();
    await db.prepare("DELETE FROM acct_customers WHERE email = ?1").bind(email).run();
    return json(200, { ok: true }, { "Set-Cookie": acctCookie("", 0) });
  }
  if (action === "orders") {
    const rows = (await db.prepare("SELECT order_id, created_at, status, pay, currency, total_local, ship_local, total_ron, discount_pct, items, ship_to FROM acct_orders WHERE email = ?1 ORDER BY created_at DESC LIMIT 100").bind(email).all()).results || [];
    return json(200, { orders: rows.map((r) => ({ ...r, items: (() => { try { return JSON.parse(r.items || "[]"); } catch { return []; } })(), ship_to: (() => { try { return JSON.parse(r.ship_to || "{}"); } catch { return {}; } })() })) });
  }
  if (action === "return") {
    const id = String(b.order_id || "");
    const o = await db.prepare("SELECT order_id, status, created_at FROM acct_orders WHERE email = ?1 AND order_id = ?2").bind(email, id).first();
    if (!o) return json(404, { error: "Order not found." });
    if (o.status === "return_requested") return json(200, { ok: true });
    await db.prepare("UPDATE acct_orders SET status = 'return_requested' WHERE order_id = ?1").bind(id).run();
    try { await resendSend({ from: env("ORDER_EMAIL_FROM"), to: env("ORDER_NOTIFY_TO").split(",").map((x) => x.trim()).filter(Boolean), reply_to: email, subject: `Return request — ${id}`, text: `Return requested from the customer account.\n\nOrder: ${id}\nCustomer: ${email}\nReason: ${String(b.reason || "").slice(0, 500)}` }); } catch {}
    return json(200, { ok: true });
  }
  if (action === "credits") {
    const rows = (await db.prepare("SELECT id, kind, amount_ron, pct, note, created_at, expires_at, used_order FROM acct_credits WHERE email = ?1 ORDER BY created_at DESC LIMIT 100").bind(email).all()).results || [];
    const now = acctNow();
    const avail = rows.filter((r) => !r.used_order && (!r.expires_at || r.expires_at > now));
    return json(200, { credits: rows, available: Math.round(avail.filter((r) => r.kind === "credit").reduce((a, r) => a + r.amount_ron, 0) * 100) / 100, refunds: Math.round(avail.filter((r) => r.kind === "refund").reduce((a, r) => a + r.amount_ron, 0) * 100) / 100, vouchers: avail.filter((r) => r.kind === "pct") });
  }
  if (action === "referrals") {
    const rows = (await db.prepare("SELECT referee, status, created_at FROM acct_referrals WHERE referrer = ?1 ORDER BY created_at DESC LIMIT 100").bind(email).all()).results || [];
    return json(200, { referrals: rows.map((r) => ({ ...r, referee: r.referee.replace(/(.).+(@.+)/, "$1…$2") })) });
  }
  if (action === "addresses") {
    const rows = (await db.prepare("SELECT id, data, is_default FROM acct_addresses WHERE email = ?1 ORDER BY is_default DESC, id DESC").bind(email).all()).results || [];
    return json(200, { addresses: rows.map((r) => { let d = {}; try { d = JSON.parse(r.data); } catch {} return { id: r.id, isDefault: !!r.is_default, ...d }; }) });
  }
  if (action === "address-save") {
    const s = (v, n) => String(v ?? "").trim().slice(0, n);
    const d = { full_name: s(b.full_name, 120), phone: s(b.phone, 40), address: s(b.address, 200), apartment: s(b.apartment, 100), city: s(b.city, 80), postal_code: s(b.postal_code, 20), country: s(b.country, 60) };
    if (!d.full_name || !d.address || !d.city || !d.country) return json(400, { error: "Please fill in name, address, city and country." });
    const cnt = await db.prepare("SELECT COUNT(*) AS n FROM acct_addresses WHERE email = ?1").bind(email).first();
    const makeDefault = !!b.isDefault || !cnt || !cnt.n;
    if (makeDefault) await db.prepare("UPDATE acct_addresses SET is_default = 0 WHERE email = ?1").bind(email).run();
    if (b.id) await db.prepare("UPDATE acct_addresses SET data = ?3, is_default = CASE WHEN ?4 THEN 1 ELSE is_default END WHERE id = ?1 AND email = ?2").bind(Number(b.id), email, JSON.stringify(d), makeDefault ? 1 : 0).run();
    else { if (cnt && cnt.n >= 10) return json(400, { error: "You can save up to 10 addresses." }); await db.prepare("INSERT INTO acct_addresses (email, data, is_default, created_at) VALUES (?1,?2,?3,?4)").bind(email, JSON.stringify(d), makeDefault ? 1 : 0, acctNow()).run(); }
    return json(200, { ok: true });
  }
  if (action === "address-delete") { await db.prepare("DELETE FROM acct_addresses WHERE id = ?1 AND email = ?2").bind(Number(b.id), email).run(); return json(200, { ok: true }); }
  if (action === "wishlist") {
    if (Array.isArray(b.merge)) for (const k of b.merge.slice(0, 100)) { const key = String(k).replace(/[^a-z0-9:-]/gi, "").slice(0, 80); if (key) await db.prepare("INSERT OR IGNORE INTO acct_wishlist (email, pkey, added_at) VALUES (?1,?2,?3)").bind(email, key, acctNow()).run(); }
    if (b.add) await db.prepare("INSERT OR IGNORE INTO acct_wishlist (email, pkey, added_at) VALUES (?1,?2,?3)").bind(email, String(b.add).replace(/[^a-z0-9:-]/gi, "").slice(0, 80), acctNow()).run();
    if (b.remove) await db.prepare("DELETE FROM acct_wishlist WHERE email = ?1 AND pkey = ?2").bind(email, String(b.remove)).run();
    const rows = (await db.prepare("SELECT pkey FROM acct_wishlist WHERE email = ?1 ORDER BY added_at DESC").bind(email).all()).results || [];
    return json(200, { wishlist: rows.map((r) => r.pkey) });
  }
  if (action === "playlist") {
    const clean = (t) => String(t || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
    if (b.add) await db.prepare("INSERT OR IGNORE INTO acct_playlist (email, track, added_at) VALUES (?1,?2,?3)").bind(email, clean(b.add), acctNow()).run();
    if (b.remove) await db.prepare("DELETE FROM acct_playlist WHERE email = ?1 AND track = ?2").bind(email, clean(b.remove)).run();
    const rows = (await db.prepare("SELECT track FROM acct_playlist WHERE email = ?1 ORDER BY added_at").bind(email).all()).results || [];
    return json(200, { playlist: rows.map((r) => r.track) });
  }
  // Shared playlist ("Invite a friend"): one playlist several accounts listen to and add songs to
  if (action === "shared") {
    const clean = (t) => String(t || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
    const mine = async () => await db.prepare("SELECT s.id, s.owner, s.invite FROM acct_shared s JOIN acct_shared_members m ON m.sid = s.id WHERE m.email = ?1 ORDER BY m.joined_at DESC LIMIT 1").bind(email).first();
    let sh = await mine();
    if (request.method === "POST") {
      if (b.join) {
        const code = String(b.join).replace(/[^A-Z0-9]/gi, "").toUpperCase().slice(0, 20);
        const t = await db.prepare("SELECT id FROM acct_shared WHERE invite = ?1").bind(code).first();
        if (!t) return json(404, { error: "This invite link is not valid anymore." });
        const n = await db.prepare("SELECT COUNT(*) AS n FROM acct_shared_members WHERE sid = ?1").bind(t.id).first();
        const already = await db.prepare("SELECT 1 FROM acct_shared_members WHERE sid = ?1 AND email = ?2").bind(t.id, email).first();
        if (!already && n && n.n >= 6) return json(400, { error: "This shared playlist is full (6 people)." });
        if (sh && sh.id !== t.id) await db.prepare("DELETE FROM acct_shared_members WHERE sid = ?1 AND email = ?2").bind(sh.id, email).run();
        await db.prepare("INSERT OR IGNORE INTO acct_shared_members (sid, email, joined_at) VALUES (?1,?2,?3)").bind(t.id, email, acctNow()).run();
        sh = await mine();
      } else if (b.create) {
        if (!sh) {
          const id = acctRand(12), inv = acctRand(10);
          await db.prepare("INSERT INTO acct_shared (id, owner, invite, created_at) VALUES (?1,?2,?3,?4)").bind(id, email, inv, acctNow()).run();
          await db.prepare("INSERT INTO acct_shared_members (sid, email, joined_at) VALUES (?1,?2,?3)").bind(id, email, acctNow()).run();
          sh = await mine();
        }
      } else if (b.leave) {
        if (sh) await db.prepare("DELETE FROM acct_shared_members WHERE sid = ?1 AND email = ?2").bind(sh.id, email).run();
        sh = null;
      } else if (sh && b.add) {
        await db.prepare("INSERT OR IGNORE INTO acct_shared_tracks (sid, track, added_by, added_at) VALUES (?1,?2,?3,?4)").bind(sh.id, clean(b.add), email, acctNow()).run();
      } else if (sh && b.remove) {
        await db.prepare("DELETE FROM acct_shared_tracks WHERE sid = ?1 AND track = ?2").bind(sh.id, clean(b.remove)).run();
      }
    }
    if (!sh) return json(200, { shared: null });
    const mem = (await db.prepare("SELECT m.email, c.name FROM acct_shared_members m LEFT JOIN acct_customers c ON c.email = m.email WHERE m.sid = ?1 ORDER BY m.joined_at").bind(sh.id).all()).results || [];
    const tr = (await db.prepare("SELECT track, added_by FROM acct_shared_tracks WHERE sid = ?1 ORDER BY added_at").bind(sh.id).all()).results || [];
    const who = (e, n) => e === email ? "You" : ((n || "").trim().split(/\s+/)[0] || e.replace(/(.).+(@.+)/, "$1…$2"));
    const nameOf = Object.fromEntries(mem.map((m) => [m.email, who(m.email, m.name)]));
    const base = (CURRENT_ORIGIN || "https://bymarccc.com").replace(/\/$/, "");
    return json(200, { shared: { owner: sh.owner === email, link: `${base}/members.html?join=${sh.invite}#ytm`, members: mem.map((m) => nameOf[m.email]), tracks: tr.map((t) => ({ id: t.track, by: nameOf[t.added_by] || "" })) } });
  }
  // YouTube Music playlist link — the customer saves it here; we connect it by hand (status: pending → connected)
  if (action === "ytm") {
    if (request.method === "POST") {
      const lines = String(b.url || "").split(/[\s,]+/).map((x) => x.trim()).filter(Boolean).slice(0, 20);
      if (!lines.length) { await db.prepare("DELETE FROM acct_ytm WHERE email = ?1").bind(email).run(); return json(200, { ytm: null }); }
      const urls = [];
      for (const raw of lines) {
        let u; try { u = new URL(raw.slice(0, 500)); } catch { return json(400, { error: "Paste the full playlist links (one per line)." }); }
        if (!/(^|\.)(youtube\.com|youtu\.be|music\.apple\.com|itunes\.apple\.com|spotify\.com|spotify\.link)$/i.test(u.hostname) || u.protocol !== "https:") return json(400, { error: "Only Apple Music, Spotify or YouTube Music links, please." });
        urls.push(u.href);
      }
      const joined = urls.join("\n");
      await db.prepare("INSERT INTO acct_ytm (email, url, status, updated_at) VALUES (?1,?2,'pending',?3) ON CONFLICT(email) DO UPDATE SET url = ?2, status = 'pending', updated_at = ?3").bind(email, joined, acctNow()).run();
      if (env("RESEND_API_KEY") && env("ORDER_EMAIL_FROM") && env("ORDER_NOTIFY_TO")) {
        try { await resendSend({ from: env("ORDER_EMAIL_FROM"), to: env("ORDER_NOTIFY_TO").split(",").map((x) => x.trim()).filter(Boolean), reply_to: email, subject: `Music playlist to add — ${email}`, text: `${email} added playlist links to add:\n\n${joined}` }); } catch {}
      }
    }
    const r = await db.prepare("SELECT url, status, updated_at FROM acct_ytm WHERE email = ?1").bind(email).first();
    const sp2 = await acctSpend(db, email), tf2 = acctTierFor(sp2.spend, sp2.override), lim = YTM_LIMIT[tf2.tier.id];
    return json(200, { ytm: r ? { url: r.url, status: r.status, updated: r.updated_at } : null, limit: lim === undefined ? 25 : lim, tier: tf2.tier.name });
  }
  return json(400, { error: "Unknown action" });
}
__name(accountApi, "accountApi");
// /r/<code> — referral link: remembers the code for 30 days and opens the shop
function accountRefRedirect(url, code) {
  const c = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  const h = new Headers({ Location: `${url.origin}/members.html?ref=${c}#join` });
  if (c) h.append("Set-Cookie", `bym_ref=${c}; Path=/; Max-Age=${30 * 86400}; Secure; SameSite=Lax`);
  return new Response(null, { status: 302, headers: h });
}
__name(accountRefRedirect, "accountRefRedirect");
// POST /api/account-admin — GOATIFY ↔ customer accounts (HMAC-SHA256(GOATIFY_SITE_SECRET, `${ts}.${raw}`), ±5 min)
//   { action: "customers" }                         → every customer with tier, 12-month spend, orders, referral info
//   { action: "order-status", order_id, status }    → placed | shipped | delivered | returned | cancelled | refunded
//   { action: "import-spend", email, spend_ron }    → spend from before accounts existed (counts toward the tier)
//   { action: "credit", email, amount_ron, note, kind } → store credit / refund credit
//   { action: "tier-override", email, tier }        → hold a customer at a minimum tier ("" clears)
//   { action: "ytm-requests" }                      → YouTube Music playlists to connect (pending first), with song limit per tier
//   { action: "ytm-status", email, status }          → pending | connected
async function accountAdmin(request) {
  if (request.method !== "POST") return json(405, { error: "Method not allowed" });
  const secret = env("GOATIFY_SITE_SECRET");
  if (!secret) return json(503, { error: "NOT_CONFIGURED" });
  const raw = await request.text();
  if (raw.length > 200000) return json(413, { error: "Too large" });
  const ts = request.headers.get("x-goatify-timestamp") || "", sig = String(request.headers.get("x-goatify-signature") || "").toLowerCase();
  if (!/^\d{9,12}$/.test(ts) || Math.abs(Date.now() / 1e3 - Number(ts)) > 300) return json(401, { error: "STALE" });
  const want = await gHmacHex(secret, `${ts}.${raw}`);
  let diff = want.length ^ sig.length; for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ (sig.charCodeAt(i) || 0);
  if (diff) return json(401, { error: "BAD_SIGNATURE" });
  let b; try { b = JSON.parse(raw); } catch { return json(400, { error: "Invalid JSON" }); }
  const db = await acctInit();
  const email = normEmail(b.email);
  if (b.action === "customers") {
    const cs = (await db.prepare("SELECT email, name, phone, created_at, ref_code, referred_by, spend_import, tier_override, prefs FROM acct_customers ORDER BY created_at DESC LIMIT 5000").all()).results || [];
    const out = [];
    const ytmRows = (await db.prepare("SELECT email, url, status, updated_at FROM acct_ytm").all().catch(() => ({ results: [] }))).results || [];
    const ytmBy = Object.fromEntries(ytmRows.map((y) => [y.email, { url: y.url, status: y.status, updated: y.updated_at }]));
    const newSince = new Date(Date.now() - 7 * 864e5).toISOString();
    for (const c of cs) {
      const sp = await acctSpend(db, c.email), tf = acctTierFor(sp.spend, sp.override);
      const last = await db.prepare("SELECT MAX(created_at) AS t, COUNT(*) AS n FROM acct_orders WHERE email = ?1").bind(c.email).first();
      let pf = {}; try { pf = JSON.parse(c.prefs || "{}") || {}; } catch {}
      out.push({ email: c.email, name: c.name, source: pf.source || "", phone: c.phone, since: c.created_at, tier: tf.tier.id, tierName: tf.tier.name, discountPct: tf.tier.pct, spend12mRon: sp.spend, ordersTotal: (last && last.n) || 0, lastOrderAt: last && last.t, toNextTier: tf.toNext, nextTier: tf.next && tf.next.name, referredBy: c.referred_by, refCode: c.ref_code, tierOverride: c.tier_override, freeShip: tf.tier.freeShip, drops: tf.tier.drops, isNew: String(c.created_at || "") >= newSince, ytm: ytmBy[c.email] || null });
    }
    return json(200, { customers: out, tiers: ACCT_TIERS });
  }
  // GOATIFY: every customer who asked us to connect a YouTube Music playlist (newest first) + their song limit
  if (b.action === "ytm-requests") {
    const rows = (await db.prepare("SELECT y.email, y.url, y.status, y.updated_at, c.name, c.phone FROM acct_ytm y LEFT JOIN acct_customers c ON c.email = y.email ORDER BY CASE y.status WHEN 'pending' THEN 0 ELSE 1 END, y.updated_at DESC LIMIT 2000").all().catch(() => ({ results: [] }))).results || [];
    const out = [];
    for (const r of rows) {
      const sp = await acctSpend(db, r.email), tf = acctTierFor(sp.spend, sp.override), lim = YTM_LIMIT[tf.tier.id];
      out.push({ email: r.email, name: r.name || "", phone: r.phone || "", tier: tf.tier.id, tierName: tf.tier.name, songLimit: lim === undefined ? 25 : lim, links: String(r.url || "").split("\n").filter(Boolean).map((u) => ({ url: u, service: /spotify/i.test(u) ? "spotify" : /apple\.com/i.test(u) ? "apple" : "youtube" })), status: r.status, requestedAt: r.updated_at, dueBy: new Date(new Date(r.updated_at).getTime() + 864e5).toISOString() });
    }
    return json(200, { requests: out, pending: out.filter((x) => x.status === "pending").length, limits: YTM_LIMIT });
  }
  if (b.action === "order-status") {
    const st = String(b.status || "");
    if (!["placed", "shipped", "delivered", "return_requested", "returned", "cancelled", "refunded"].includes(st)) return json(400, { error: "Bad status" });
    await db.prepare("UPDATE acct_orders SET status = ?2 WHERE order_id = ?1").bind(String(b.order_id || ""), st).run();
    return json(200, { ok: true });
  }
  // bulk import first: it carries its own e-mails (one per item), not b.email
  if (b.action === "import-spend-bulk") {
    let n = 0;
    for (const it of (Array.isArray(b.items) ? b.items : []).slice(0, 500)) {
      const em = normEmail(it.email); if (!validEmail(em)) continue;
      const c = await db.prepare("SELECT 1 FROM acct_customers WHERE email = ?1").bind(em).first();
      if (!c) await db.prepare("INSERT INTO acct_customers (email, name, created_at, ref_code, prefs, spend_import) VALUES (?1,?2,?3,?4,?5,?6)").bind(em, String(it.name || "").slice(0, 80), acctNow(), acctRand(7), JSON.stringify({ news: true, drops: true }), Math.max(0, Number(it.spend_ron) || 0)).run();
      else await db.prepare("UPDATE acct_customers SET spend_import = ?2, name = CASE WHEN name IS NULL OR name = '' THEN ?3 ELSE name END WHERE email = ?1").bind(em, Math.max(0, Number(it.spend_ron) || 0), String(it.name || "").slice(0, 80)).run();
      n++;
    }
    return json(200, { ok: true, imported: n });
  }
  if (!validEmail(email)) return json(400, { error: "Bad email" });
  if (b.action === "ytm-status") {
    const st = b.status === "connected" ? "connected" : "pending";
    await db.prepare("UPDATE acct_ytm SET status = ?2, updated_at = ?3 WHERE email = ?1").bind(email, st, acctNow()).run();
    return json(200, { ok: true, status: st });
  }
  if (b.action === "customer-orders") {
    const rows = (await db.prepare("SELECT order_id, created_at, status, currency, total_local, total_ron, discount_pct, credit_ron FROM acct_orders WHERE email = ?1 ORDER BY created_at DESC LIMIT 200").bind(email).all()).results || [];
    return json(200, { orders: rows.map((o) => ({ id: o.order_id, at: o.created_at, status: o.status, currency: o.currency, total: o.total_local, totalRon: o.total_ron, discountPct: o.discount_pct || 0, creditRon: o.credit_ron || 0 })) });
  }
  const ensure = async () => { const c = await db.prepare("SELECT 1 FROM acct_customers WHERE email = ?1").bind(email).first(); if (!c) await db.prepare("INSERT INTO acct_customers (email, name, created_at, ref_code, prefs) VALUES (?1,?2,?3,?4,?5)").bind(email, String(b.name || "").slice(0, 80), acctNow(), acctRand(7), JSON.stringify({ news: true, drops: true })).run(); };
  if (b.action === "import-spend") { await ensure(); await db.prepare("UPDATE acct_customers SET spend_import = ?2 WHERE email = ?1").bind(email, Math.max(0, Number(b.spend_ron) || 0)).run(); return json(200, { ok: true }); }
  if (b.action === "credit") { await ensure(); await db.prepare("INSERT INTO acct_credits (email, kind, amount_ron, note, created_at, expires_at) VALUES (?1,?2,?3,?4,?5,?6)").bind(email, b.kind === "refund" ? "refund" : "credit", Math.max(0, Number(b.amount_ron) || 0), String(b.note || "").slice(0, 200), acctNow(), b.expires_at || null).run(); return json(200, { ok: true }); }
  if (b.action === "tier-override") { await ensure(); const t = ACCT_TIERS.find((x) => x.id === b.tier); await db.prepare("UPDATE acct_customers SET tier_override = ?2 WHERE email = ?1").bind(email, t ? t.id : null).run(); return json(200, { ok: true }); }
  return json(400, { error: "Unknown action" });
}
__name(accountAdmin, "accountAdmin");

// [[path]].js
var ROUTES = {
  "assistant-chat": assistantChat,
  "assistant-tool": assistantTool,
  "assistant-realtime-token": assistantRealtimeToken,
  "assistant-tryon": assistantTryon,
  "assistant-upload-photo": assistantUploadPhoto,
  "members-signup": membersSignup,
  "members-login": membersLogin,
  "members-logout": membersLogout,
  "members-me": membersMe,
  "checkout-create": checkoutCreate,
  "checkout-session": checkoutSession,
  "geocode": geocodeAddress,
  "order-submit": orderSubmit,
  "goatify-mail": goatifyMail,
  "goatify-refund": goatifyRefund,
  "cron-charge-installments": cronChargeInstallments,
  "geo": geoApi,
  "account": accountApi,
  "account-admin": accountAdmin,
  "removebg": removeBgApi
};
async function onRequest(context) {
  const { request, env: env2 } = context;
  const url = new URL(request.url);
  CURRENT_ORIGIN = url.origin;
  // /fr/…, /de/…, /hu/… → same files, translated
  const lm = I18N_RE.exec(url.pathname);
  if (lm && !lm[2]) return Response.redirect(`${url.origin}/${lm[1]}/${url.search}`, 301);
  const path = lm ? lm[2] : url.pathname;
  const m = /^\/(?:\.netlify\/functions|api)\/([a-z0-9-]+)\/?$/.exec(path);
  if (!m) {
    setEnv(env2);
    const rm = /^\/r\/([A-Za-z0-9]{4,12})\/?$/.exec(path);
    if (rm) return accountRefRedirect(url, rm[1]);
    if (path === "/robots.txt") return seoRobots();
    if (path === "/llms.txt") return new Response(SEO_LLMS, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (path === `/${SEO_INDEXNOW_KEY}.txt`) return new Response(SEO_INDEXNOW_KEY, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
    if (path === "/sitemap.xml") return seoSitemap();
    const sml = /^\/sitemap-([a-z]{2})\.xml$/.exec(path);
    if (sml && (sml[1] === "en" || I18N_LANGS.includes(sml[1]))) return seoSitemapLang(sml[1], request);
    const fm = /^\/merchant\/([a-z]{2})\.xml$/.exec(path);
    if (fm && GEO_COUNTRIES[fm[1].toUpperCase()]) return merchantFeed(fm[1].toUpperCase());
    const ofm = /^\/openai-products\/([a-z]{2})\.jsonl$/.exec(path);
    if (ofm && ofm[1].toUpperCase() === "US") return openaiProductFeed("US");
    const qcc = String(url.searchParams.get("cc") || "").toUpperCase();
    let L = { lang: "en", prefixed: false, path, cc: GEO_COUNTRIES[qcc] ? qcc : null };
    if (lm) { L.lang = lm[1]; L.prefixed = true; L.cc = L.cc || I18N_PRICE_CC[lm[1]]; }
    else { const ck = i18nCookie(request); L.lang = ck || i18nAcceptLang(request) || "en"; if (ck && !L.cc && I18N_PRICE_CC[ck]) L.cc = I18N_PRICE_CC[ck]; }   // language picked in the switcher → same price market as its /xx/ pages (de → EUR)
    const route = request.method === "GET" || request.method === "HEAD" ? contentRoute(path) : null;
    if (route) { try { const r = await contentRender(request, url, L, route); if (r) return r; } catch (e) { stylistLog && stylistLog("content-render-failed", { path, error: String(e && e.message || e).slice(0, 300) }); } }
    const areq = lm ? new Request(new URL(path + url.search, url.origin).toString(), request) : request;
    let res = await env2.ASSETS.fetch(areq);
    if (lm && res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      const loc = new URL(res.headers.get("location"), url.origin);
      if (loc.origin === url.origin && !I18N_RE.test(loc.pathname)) {
        const h = new Headers(res.headers); h.set("location", `/${lm[1]}${loc.pathname}${loc.search}${loc.hash}`);
        return new Response(res.body, { status: res.status, headers: h });
      }
    }
    try { return await geoInjectHtml(request, res, L); } catch { return res; }
  }
  const handler = ROUTES[m[1]];
  if (!handler) return json(404, { error: "Unknown function" });
  setEnv(env2);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "Access-Control-Allow-Origin": request.headers.get("origin") || "*", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" } });
  if (m[1] === "health") return json(200, { ok: true });
  try {
    return await handler(request, url.origin);
  } catch (e) {
    return json(500, { error: "Function error", detail: env2.ASSISTANT_DEBUG ? String(e && e.stack || e) : void 0 });
  }
}
__name(onRequest, "onRequest");

// ../.wrangler/tmp/pages-OdZQgc/functionsRoutes-0.15824162334308545.mjs
var routes = [
  {
    routePath: "/:path*",
    mountPath: "/",
    method: "",
    middlewares: [],
    modules: [onRequest]
  }
];

// ../node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult) {
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: mountMatchResult.path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    { const u = new URL(request.url); if (/^\/bymarccc-product(\.html)?$/.test(u.pathname) && u.searchParams.get("p") === "w-sporty-top-ecru") { u.searchParams.set("p", "w-sporty-top-ivory"); return Response.redirect(u.toString(), 301); } }   // renamed: ecru → ivory
    { const u = new URL(request.url); const m = /^\/(tops|bottoms?|denim|accessor\w*|accesor\w*|sales?|lookbook)[-_]?(women|men|woman|man)?(?:s?wear|swer|s)?\/?$/i.exec(u.pathname);   // short links for Instagram: /lookbook, /bottomwomenswear, /denimmenswear ... -> homepage tab (client opens it via ?go=)
      if (m) { const w = m[1].toLowerCase(), g = /^wom/i.test(m[2] || "") || !m[2] ? "women" : "men", col = /^top/.test(w) ? "tops" : /^bottom/.test(w) || (w === "denim" && g === "women") ? "bottoms" : w === "denim" ? "denim" : /^acce?s/.test(w) ? "accessories" : /^sale/.test(w) ? "sales" : "looks"; const sub = w === "denim" && g === "women" ? "-denim" : ""; return Response.redirect(u.origin + "/?go=" + g + "-" + col + sub, 302); } }
    { const u = new URL(request.url); let pth = u.pathname; try { pth = decodeURIComponent(pth); } catch {}   // reversed short links for the sales rail: /womensales, /women-sales, /women sales, /women/sales, /mensales ...
      const m = /^\/(women|woman|men|man)(?:s|swear)?[-_\/ ]?sales?\/?$/i.exec(pth);
      if (m) return Response.redirect(u.origin + "/?go=" + (/^wom/i.test(m[1]) ? "women" : "men") + "-sales", 302); }
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};
