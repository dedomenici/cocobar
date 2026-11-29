/**
 * PAYPHONEAOKE — optional Stripe -> kiosk credit relay (Cloudflare Worker sketch).
 * NOT deployed. Untested template. ~30 lines of glue so a real £1 Stripe Payment
 * Link adds a credit on the payphone screen.
 *
 * How it works
 *  1. The kiosk's QR opens your Payment Link with ?client_reference_id=<KIOSK_ID>-<nonce>
 *     (the app adds this automatically when PAYMENT_URL is a stripe.com link).
 *  2. Stripe calls this worker's /webhook on checkout.session.completed.
 *  3. The worker adds 1 credit for that kiosk in a KV namespace (binding: CREDITS).
 *  4. The kiosk polls  GET /credits?kiosk=<KIOSK_ID>  (CREDIT_POLL_URL in config.js),
 *     receives {"credits": n} and the counter is reset to 0.
 *
 * Setup: wrangler + a KV namespace bound as CREDITS, secret STRIPE_WEBHOOK_SECRET,
 * and in Stripe: Developers > Webhooks > add endpoint https://<worker>/webhook
 * for event checkout.session.completed.
 */
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cors = { "Access-Control-Allow-Origin": "https://dedomenici.github.io", "Content-Type": "application/json" };
    if (url.pathname === "/webhook" && req.method === "POST") {
      const body = await req.text();
      if (!(await verifyStripe(body, req.headers.get("stripe-signature"), env.STRIPE_WEBHOOK_SECRET))) return new Response("bad sig", { status: 400 });
      const evt = JSON.parse(body);
      if (evt.type === "checkout.session.completed" && evt.data.object.payment_status === "paid") {
        const ref = evt.data.object.client_reference_id || "";
        const kiosk = ref.replace(/-[a-z0-9]+$/, "");
        const seen = await env.CREDITS.get("evt:" + evt.id); if (seen) return new Response("dup");
        await env.CREDITS.put("evt:" + evt.id, "1", { expirationTtl: 86400 * 7 });
        const songs = Math.max(1, Math.floor((evt.data.object.amount_total || 100) / 100)); // £1 per song
        const n = +(await env.CREDITS.get("k:" + kiosk) || 0) + songs;
        await env.CREDITS.put("k:" + kiosk, String(n));
      }
      return new Response("ok");
    }
    if (url.pathname === "/credits") {
      const kiosk = url.searchParams.get("kiosk") || "";
      const n = +(await env.CREDITS.get("k:" + kiosk) || 0);
      if (n) await env.CREDITS.put("k:" + kiosk, "0");
      return new Response(JSON.stringify({ credits: n }), { headers: cors });
    }
    return new Response("Payphoneaoke relay", { headers: cors });
  }
};
async function verifyStripe(payload, header, secret) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map(p => p.split("=")));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(parts.t + "." + payload));
  const hex = [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, "0")).join("");
  return hex === parts.v1 && Math.abs(Date.now() / 1000 - +parts.t) < 300;
}
