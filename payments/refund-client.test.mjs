import assert from "node:assert/strict";
import { createHash, generateKeyPairSync, verify } from "node:crypto";
import test from "node:test";
import { createRefund } from "./refund-client.mjs";

test("merchant refund request signs the exact Waffo payload", async () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const body = { paymentId: "PAY_test", reason: "Customer request", requestedAmount: { amount: "1.23", currency: "USD" }, refundTicketMerchantExternalId: "refund-123" };
  const ticket = await createRefund(body, {
    merchantId: "MER_test",
    privateKey,
    now: () => 1_700_000_000_000,
    fetchImpl: async (url, init) => {
      assert.equal(url, "https://api.waffo.ai/v1/actions/refund-ticket/create-ticket");
      assert.equal(init.method, "POST");
      assert.deepEqual(JSON.parse(init.body), body);
      assert.equal(init.headers["X-Merchant-Id"], "MER_test");
      const hash = createHash("sha256").update(init.body).digest("base64");
      const canonical = `POST\n/v1/actions/refund-ticket/create-ticket\n1700000000\n${hash}`;
      assert.ok(verify("sha256", Buffer.from(canonical), publicKey, Buffer.from(init.headers["X-Signature"], "base64")));
      return { ok: true, status: 200, json: async () => ({ data: { ticket: { id: "TKT_test" } } }) };
    },
  });
  assert.equal(ticket, "TKT_test");
});
