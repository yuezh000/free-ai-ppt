import { WaffoPancake } from "@waffo/pancake-ts";

const { WAFFO_MERCHANT_ID, WAFFO_PRIVATE_KEY, WAFFO_STORE_ID, WAFFO_WEBHOOK_URL } = process.env;
if (![WAFFO_MERCHANT_ID, WAFFO_PRIVATE_KEY, WAFFO_STORE_ID, WAFFO_WEBHOOK_URL].every(Boolean)) {
  throw new Error("Waffo credentials, store ID and HTTPS webhook URL are required");
}
if (!WAFFO_WEBHOOK_URL.startsWith("https://")) throw new Error("Webhook URL must use HTTPS");
const unquote = value => value.replace(/^['"]|['"]$/g, "");
const client = new WaffoPancake({ merchantId: unquote(WAFFO_MERCHANT_ID), privateKey: unquote(WAFFO_PRIVATE_KEY) });
const result = await client.graphql.query({
  query: "query GetStoreWebhooks($storeId: String!) { store(id: $storeId) { storeWebhooks { id channel url events testMode } } }",
  variables: { storeId: WAFFO_STORE_ID },
});
const webhooks = result.data?.store?.storeWebhooks;
if (!Array.isArray(webhooks)) throw new Error("Cannot read store webhooks; no webhook was added");
const existing = webhooks.find(webhook => webhook.channel === "http" && webhook.testMode && webhook.url === WAFFO_WEBHOOK_URL && webhook.events.includes("order.completed"));
if (existing) {
  console.log("Test webhook already registered:", existing.id);
} else {
  const created = await client.webhooks.add({ storeId: WAFFO_STORE_ID, channel: "http", url: WAFFO_WEBHOOK_URL, events: ["order.completed"], testMode: true });
  console.log("Test webhook registered:", created.id ?? "created");
}
