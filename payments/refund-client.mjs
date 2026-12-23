import { createHash, sign } from "node:crypto";

export async function createRefund(body, { merchantId, privateKey, fetchImpl = fetch, now = Date.now }) {
  const path = "/v1/actions/refund-ticket/create-ticket";
  const data = JSON.stringify(body);
  const timestamp = String(Math.floor(now() / 1000));
  const hash = createHash("sha256").update(data).digest("base64");
  const canonical = `POST\n${path}\n${timestamp}\n${hash}`;
  const signature = sign("sha256", Buffer.from(canonical), privateKey).toString("base64");
  const response = await fetchImpl(`https://api.waffo.ai${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Merchant-Id": merchantId, "X-Timestamp": timestamp, "X-Signature": signature },
    body: data,
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok || !result?.data?.ticket?.id) throw new Error(`Waffo refund response ${response.status}: ${JSON.stringify(result?.errors ?? [])}`);
  return result.data.ticket.id;
}
