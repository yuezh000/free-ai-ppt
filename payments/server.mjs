import { createServer } from "node:http";
import { timingSafeEqual } from "node:crypto";
import { WaffoPancake, verifyWebhook } from "@waffo/pancake-ts";
import { createRefund } from "./refund-client.mjs";

const required = ["WAFFO_MERCHANT_ID", "WAFFO_PRIVATE_KEY", "WAFFO_STORE_ID", "WAFFO_BRIDGE_TOKEN"];
for (const name of required) if (!process.env[name]) throw new Error(`${name} is required`);
const unquote = (value) => value.replace(/^['"]|['"]$/g, "");
const client = new WaffoPancake({ merchantId: unquote(process.env.WAFFO_MERCHANT_ID), privateKey: unquote(process.env.WAFFO_PRIVATE_KEY) });
const products = new Set([
  "PROD_36OSLkrNIry5YB6uP5NrXB",
  "PROD_3wHz2Yv2JaO24UZEvN4VY0",
  "PROD_2rbWr3AaedgnXPKtZMbsAQ",
]);
const token = Buffer.from(process.env.WAFFO_BRIDGE_TOKEN);

function send(res, status, value) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(value));
}


async function readJson(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 1_048_576) throw new Error("request too large");
  }
  return JSON.parse(data);
}

createServer(async (req, res) => {
  const supplied = Buffer.from((req.headers.authorization ?? "").replace(/^Bearer /, ""));
  if (supplied.length !== token.length || !timingSafeEqual(supplied, token)) return send(res, 401, { error: "unauthorized" });
  if (req.method !== "POST") return send(res, 405, { error: "method not allowed" });
  try {
    const body = await readJson(req);
    if (req.url === "/checkout") {
      if (!products.has(body.productId) || !body.buyerIdentity || !body.buyerEmail || !body.orderMerchantExternalId) {
        return send(res, 400, { error: "invalid checkout request" });
      }
      const checkout = await client.checkout.authenticated.create({
        productId: body.productId,
        currency: "USD",
        buyerIdentity: body.buyerIdentity,
        buyerEmail: body.buyerEmail,
        orderMerchantExternalId: body.orderMerchantExternalId,
        ...(process.env.WAFFO_SUCCESS_URL ? { successUrl: process.env.WAFFO_SUCCESS_URL } : {}),
      });
      return send(res, 200, { checkout_url: checkout.checkoutUrl });
    }
    if (req.url === "/verify-webhook") {
      if (typeof body.body !== "string" || typeof body.signature !== "string") return send(res, 400, { error: "invalid webhook request" });
      let event;
      try { event = verifyWebhook(body.body, body.signature, { environment: "test" }); }
      catch { return send(res, 401, { error: "invalid signature" }); }
      if (event.mode !== "test" || event.storeId !== process.env.WAFFO_STORE_ID) return send(res, 403, { error: "wrong store" });
      return send(res, 200, event);
    }
    if (req.url === "/refund") {
      if (!/^PAY_[A-Za-z0-9_]+$/.test(body.paymentId ?? "") || typeof body.reason !== "string" || !body.reason.trim() ||
          !/^[0-9]+\.[0-9]{2}$/.test(body.requestedAmount?.amount ?? "") || body.requestedAmount?.currency !== "USD" ||
          !/^[0-9a-f-]{36}$/.test(body.refundTicketMerchantExternalId ?? "")) {
        return send(res, 400, { error: "invalid refund request" });
      }
      const ticketId = await createRefund(body, { merchantId: unquote(process.env.WAFFO_MERCHANT_ID), privateKey: unquote(process.env.WAFFO_PRIVATE_KEY) });
      return send(res, 200, { ticket_id: ticketId });
    }
    if (req.url === "/refund-status") {
      if (!/^[0-9a-f-]{36}$/.test(body.refundTicketMerchantExternalId ?? "")) return send(res, 400, { error: "invalid refund reference" });
      const result = await client.graphql.query({
        query: `query($ref: String!) {
          refunds(filter: { refundTicketMerchantExternalId: { eq: $ref } }) {
            id paymentId status pspAmountDetails { amount currency }
          }
          refundTickets(filter: { refundTicketMerchantExternalId: { eq: $ref } }) {
            id paymentId status
          }
        }`,
        variables: { ref: body.refundTicketMerchantExternalId },
      });
      if (result.errors?.length || !result.data) return send(res, 503, { error: "refund status unavailable" });
      const refund = result.data.refunds?.find(item => item.status === "succeeded");
      if (refund) return send(res, 200, { status: "succeeded", payment_id: refund.paymentId, amount: refund.pspAmountDetails?.amount, currency: refund.pspAmountDetails?.currency, refund_id: refund.id });
      const ticket = result.data.refundTickets?.[0];
      if (ticket && ["failed", "rejected", "returned", "cancelled"].includes(ticket.status)) {
        return send(res, 200, { status: "failed", payment_id: ticket.paymentId, ticket_id: ticket.id });
      }
      return send(res, 200, { status: ticket?.status ?? "unknown", payment_id: ticket?.paymentId ?? null, ticket_id: ticket?.id ?? null });
    }
    return send(res, 404, { error: "not found" });
  } catch {
    console.error("Waffo bridge request failed");
    return send(res, 503, { error: "payment service unavailable" });
  }
}).listen(Number(process.env.WAFFO_BRIDGE_PORT ?? "8091"), process.env.WAFFO_BRIDGE_HOST ?? "127.0.0.1");
