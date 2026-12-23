"use client";

import { useCallback, useEffect, useState } from "react";
import { readAuthSession } from "@/lib/client-auth";

type Order = {
  checkout_id: string;
  payment_id: string;
  purchased_pages: number;
  used_pages: number;
  refundable_pages: number;
  amount_cents: number;
  currency: string;
  paid_at: string;
  eligible_until: string;
  status: string | null;
  refund_id: string | null;
};

export function AdminRefundPanel({ user, onClose }: { user: { id: string; email: string }; onClose: () => void }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [reason, setReason] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const load = useCallback(async () => {
    const session = readAuthSession();
    if (!session) return;
    try {
      const response = await fetch(`/api/v1/admin/users/${encodeURIComponent(user.id)}/payments`, { headers: { Authorization: `Bearer ${session.token}` }, cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load purchases");
      setOrders(Array.isArray(result) ? result : []);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not load purchases"); }
  }, [user.id]);
  useEffect(() => { void load(); const timer = window.setInterval(() => void load(), 15_000); return () => window.clearInterval(timer); }, [load]);
  const submit = async () => {
    if (!selected || !reason.trim() || busy) return;
    const session = readAuthSession();
    if (!session) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/v1/admin/payments/${encodeURIComponent(selected)}/refund`, {
        method: "POST", headers: { Authorization: `Bearer ${session.token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ reason: reason.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not submit refund");
      setSelected(null);
      setReason("");
      await load();
      setMessage(`Refund submitted: ${result.pages} pages, ${result.currency} ${(result.amount_cents / 100).toFixed(2)}. Awaiting Waffo confirmation.`);
    } catch (error) { await load(); setMessage(error instanceof Error ? error.message : "Could not submit refund"); }
    finally { setBusy(false); }
  };
  const reconcile = async (id: string) => {
    const session = readAuthSession();
    if (!session || busy) return;
    setBusy(true);
    try {
      const response = await fetch(`/api/v1/admin/refunds/${encodeURIComponent(id)}/reconcile`, { method: "POST", headers: { Authorization: `Bearer ${session.token}` } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not check refund status");
      await load();
      setMessage(`Waffo refund status: ${result.status}.`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not check refund status"); }
    finally { setBusy(false); }
  };
  return <section className="admin-panel" data-testid="admin-refunds-panel">
    <div className="admin-panel-title"><div><span className="eyebrow">REFUNDS</span><h2>Purchases for {user.email}</h2></div><button type="button" className="secondary-button" data-testid="admin-refunds-close" onClick={onClose}>Close</button></div>
    <p>Refunds apply to the unused balance of a single purchase within three calendar months. Free pages are used first, purchased pages oldest first, and manual grants last.</p>
    {orders.length === 0 ? <p>No purchases recorded.</p> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Paid</th><th>Payment</th><th>Purchased</th><th>Used</th><th>Refundable</th><th>Refund amount</th><th>Status</th><th>Action</th></tr></thead><tbody>{orders.map(order => <tr key={order.checkout_id} data-testid={`admin-refund-order-${order.checkout_id}`}>
      <td>{order.paid_at ? new Date(order.paid_at).toLocaleString() : "Unknown"}</td><td>{order.payment_id || "Unverified"}</td><td>{order.purchased_pages}</td><td>{order.used_pages}</td><td>{order.refundable_pages}</td><td>{order.currency} {(order.amount_cents / 100).toFixed(2)}</td><td>{order.status || "—"}</td>
      <td><button type="button" className="secondary-button" data-testid={`admin-refund-start-${order.checkout_id}`} disabled={order.refundable_pages < 1 || !!order.status} onClick={() => { setSelected(order.checkout_id); setMessage(""); }}>Refund unused</button> {order.refund_id && ["submitting", "processing", "needs_review"].includes(order.status || "") && <button type="button" className="secondary-button" data-testid={`admin-refund-reconcile-${order.checkout_id}`} disabled={busy} onClick={() => void reconcile(order.refund_id!)}>Check Waffo status</button>}</td>
    </tr>)}</tbody></table></div>}
    {selected && <div className="admin-grant-form" data-testid="admin-refund-confirmation"><strong>Confirm refund of unused pages</strong><label>Customer request reason<input data-testid="admin-refund-reason" value={reason} onChange={event => setReason(event.target.value)} maxLength={500} required /></label><div><button type="button" className="primary-button" data-testid="admin-refund-submit" disabled={busy || !reason.trim()} onClick={() => void submit()}>Submit refund to Waffo</button><button type="button" className="secondary-button" data-testid="admin-refund-cancel" onClick={() => setSelected(null)}>Cancel</button></div></div>}
    {message && <p role="status" data-testid="admin-refund-message">{message}</p>}
  </section>;
}
