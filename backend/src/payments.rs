use crate::{auth::{require_admin, require_user}, error::ApiError, state::AppState};
use axum::{Json, extract::{Path, State}, http::{HeaderMap, StatusCode}, response::IntoResponse};
use chrono::{DateTime, Months, Utc};
use serde::{Deserialize, Serialize};
use sqlx::Row;
use uuid::Uuid;

#[derive(Deserialize)]
pub struct CheckoutRequest { pub package: String }

#[derive(Serialize)]
pub struct CheckoutResponse { pub checkout_url: String }

#[derive(Deserialize)]
struct BridgeCheckoutResponse { checkout_url: String }

#[derive(Deserialize)]
struct WaffoEvent {
    #[serde(rename = "eventType")]
    event_type: String,
    #[serde(rename = "eventId")]
    event_id: String,
    #[serde(rename = "storeId")]
    store_id: String,
    mode: String,
    data: WaffoOrder,
}

#[derive(Deserialize)]
struct WaffoOrder {
    #[serde(rename = "orderId")]
    order_id: String,
    #[serde(rename = "orderStatus")]
    order_status: Option<String>,
    #[serde(rename = "paymentStatus")]
    payment_status: Option<String>,
    #[serde(rename = "orderMerchantExternalId")]
    checkout_id: Option<String>,
    #[serde(rename = "paymentId")]
    payment_id: Option<String>,
    #[serde(rename = "paymentTimestamp")]
    payment_timestamp: Option<String>,
    amount: Option<String>,
    currency: Option<String>,
    #[serde(rename = "refundTicketMerchantExternalId")]
    refund_request_id: Option<String>,
    #[serde(rename = "refundedAmount")]
    refunded_amount: Option<String>,
    #[serde(rename = "refundStatus")]
    refund_status: Option<String>,
}

fn usd_cents(value: &str) -> Option<i64> {
    let (whole, fraction) = value.split_once('.')?;
    if whole.is_empty() || !whole.bytes().all(|b| b.is_ascii_digit()) || fraction.len() != 2 || !fraction.bytes().all(|b| b.is_ascii_digit()) { return None; }
    whole.parse::<i64>().ok()?.checked_mul(100)?.checked_add(fraction.parse::<i64>().ok()?)
}

#[derive(Deserialize)]
pub struct RefundInput { pub reason: String }

#[derive(Serialize)]
pub struct RefundQuote {
    pub checkout_id: String,
    pub payment_id: String,
    pub purchased_pages: i64,
    pub used_pages: i64,
    pub refundable_pages: i64,
    pub amount_cents: i64,
    pub currency: String,
    pub paid_at: String,
    pub eligible_until: String,
    pub status: Option<String>,
    pub refund_id: Option<String>,
}

fn refund_amount_cents(paid_cents: i64, unused_pages: i64, purchased_pages: i64) -> Option<i64> {
    if paid_cents <= 0 || unused_pages <= 0 || purchased_pages <= 0 || unused_pages > purchased_pages { return None; }
    // Round the exact original-order proportion to the nearest cent, half up.
    paid_cents.checked_mul(unused_pages)?.checked_add(purchased_pages / 2)?.checked_div(purchased_pages)
}

async fn quotes(conn: &mut sqlx::SqliteConnection, user_id: &str) -> Result<Vec<RefundQuote>, ApiError> {
    let used: i64 = sqlx::query_scalar("SELECT COALESCE(SUM(requested_slides),0) FROM jobs WHERE user_id=? AND ready_at IS NOT NULL AND status!='failed'")
        .bind(user_id).fetch_one(&mut *conn).await?;
    let mut paid_used = (used - crate::slides::FREE_SLIDES_PER_ACCOUNT).max(0);
    let rows = sqlx::query("SELECT c.checkout_id,c.payment_id,c.pages,c.reserved_pages,c.refunded_pages,c.amount_cents,c.currency,c.paid_at,r.status,r.id AS refund_id FROM waffo_page_credits c LEFT JOIN waffo_refund_requests r ON r.checkout_id=c.checkout_id WHERE c.user_id=? AND c.mode='test' ORDER BY c.paid_at,c.checkout_id")
        .bind(user_id).fetch_all(&mut *conn).await?;
    let mut result = Vec::with_capacity(rows.len());
    for row in rows {
        let pages: i64 = row.try_get("pages")?;
        let reserved: i64 = row.try_get("reserved_pages")?;
        let refunded: i64 = row.try_get("refunded_pages")?;
        let active = pages - reserved - refunded;
        if active < 0 { return Err(ApiError::internal("invalid page credit balance")); }
        let consumed = paid_used.min(active);
        paid_used -= consumed;
        let paid_at: Option<String> = row.try_get("paid_at")?;
        let date = paid_at.as_deref().and_then(|value| DateTime::parse_from_rfc3339(value).ok());
        let eligible_until = date.and_then(|value| value.checked_add_months(Months::new(3))).map(|value| value.to_rfc3339()).unwrap_or_default();
        let amount_cents: Option<i64> = row.try_get("amount_cents")?;
        let refundable_pages = if eligible_until.is_empty() || DateTime::parse_from_rfc3339(&eligible_until).is_ok_and(|deadline| Utc::now() > deadline) { 0 } else { active - consumed };
        let refund_cents = amount_cents.and_then(|amount| refund_amount_cents(amount, refundable_pages, pages)).unwrap_or(0);
        result.push(RefundQuote {
            checkout_id: row.try_get("checkout_id")?,
            payment_id: row.try_get::<Option<String>, _>("payment_id")?.unwrap_or_default(),
            purchased_pages: pages,
            used_pages: consumed,
            refundable_pages: if refund_cents > 0 { refundable_pages } else { 0 },
            amount_cents: refund_cents,
            currency: row.try_get::<Option<String>, _>("currency")?.unwrap_or_default(),
            paid_at: paid_at.unwrap_or_default(),
            eligible_until,
            status: row.try_get("status")?,
            refund_id: row.try_get("refund_id")?,
        });
    }
    Ok(result)
}

pub async fn list_admin_payments(State(state): State<AppState>, Path(user_id): Path<String>, headers: HeaderMap) -> Result<Json<Vec<RefundQuote>>, ApiError> {
    require_admin(&headers, &state).await?;
    let mut conn = state.db.acquire().await?;
    Ok(Json(quotes(&mut conn, &user_id).await?))
}

#[derive(Serialize)]
pub struct RefundResult { pub id: String, pub status: String, pub pages: i64, pub amount_cents: i64, pub currency: String }

pub async fn refund_purchase(State(state): State<AppState>, Path(checkout_id): Path<String>, headers: HeaderMap, Json(input): Json<RefundInput>) -> Result<Json<RefundResult>, ApiError> {
    let admin = require_admin(&headers, &state).await?;
    let (bridge_url, bridge_token) = bridge(&state)?;
    let reason = input.reason.trim();
    if reason.is_empty() || reason.len() > 500 { return Err(ApiError::bad_request("refund reason must contain 1-500 characters")); }
    let mut tx = state.db.begin().await?;
    // Obtain SQLite's writer lock before reading the allowance and reserving pages.
    sqlx::query("UPDATE users SET updated_at=updated_at WHERE id=?").bind(&admin.id).execute(&mut *tx).await?;
    let credit = sqlx::query("SELECT user_id,payment_id,currency FROM waffo_page_credits WHERE checkout_id=? AND mode='test'")
        .bind(&checkout_id).fetch_optional(&mut *tx).await?.ok_or_else(ApiError::not_found)?;
    let user_id: String = credit.try_get("user_id")?;
    let payment_id: Option<String> = credit.try_get("payment_id")?;
    let currency: Option<String> = credit.try_get("currency")?;
    let quote = quotes(&mut tx, &user_id).await?.into_iter().find(|item| item.checkout_id == checkout_id).ok_or_else(ApiError::not_found)?;
    if quote.status.is_some() { return Err(ApiError::conflict("refund request already exists for this purchase")); }
    if quote.refundable_pages <= 0 || quote.amount_cents <= 0 || quote.currency != "USD" || payment_id.as_deref() != Some(quote.payment_id.as_str()) || currency.as_deref() != Some("USD") {
        return Err(ApiError::conflict("purchase has no verified refundable balance"));
    }
    let id = Uuid::new_v4().to_string();
    let now = Utc::now().to_rfc3339();
    sqlx::query("UPDATE waffo_page_credits SET reserved_pages=reserved_pages+? WHERE checkout_id=? AND pages-refunded_pages-reserved_pages>=?")
        .bind(quote.refundable_pages).bind(&checkout_id).bind(quote.refundable_pages).execute(&mut *tx).await?;
    sqlx::query("INSERT INTO waffo_refund_requests (id,checkout_id,user_id,admin_user_id,payment_id,pages,amount_cents,currency,reason,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,'submitting',?,?)")
        .bind(&id).bind(&checkout_id).bind(&user_id).bind(&admin.id).bind(&quote.payment_id)
        .bind(quote.refundable_pages).bind(quote.amount_cents).bind("USD").bind(reason).bind(&now).bind(&now)
        .execute(&mut *tx).await?;
    tx.commit().await?;
    let amount = format!("{}.{:02}", quote.amount_cents / 100, quote.amount_cents % 100);
    let response = reqwest::Client::builder().timeout(std::time::Duration::from_secs(20))
        .build().map_err(ApiError::internal)?.post(format!("{bridge_url}/refund"))
        .bearer_auth(bridge_token)
        .json(&serde_json::json!({"paymentId":quote.payment_id,"reason":reason,"requestedAmount":{"amount":amount,"currency":"USD"},"refundTicketMerchantExternalId":id}))
        .send().await;
    let ticket_id = match response {
        Ok(response) if response.status().is_success() => response.json::<serde_json::Value>().await.ok()
            .and_then(|value| value.get("ticket_id").and_then(|item| item.as_str()).map(str::to_string)),
        _ => None,
    };
    let status = if ticket_id.is_some() { "processing" } else { "needs_review" };
    sqlx::query("UPDATE waffo_refund_requests SET status=?,ticket_id=?,updated_at=? WHERE id=? AND status='submitting'")
        .bind(status).bind(ticket_id).bind(Utc::now().to_rfc3339()).bind(&id).execute(&state.db).await?;
    if status == "needs_review" { return Err(ApiError::unavailable("refund outcome needs administrator review; reserved credits are held")); }
    Ok(Json(RefundResult { id, status: status.into(), pages: quote.refundable_pages, amount_cents: quote.amount_cents, currency: "USD".into() }))
}

#[derive(Deserialize)]
struct ProviderRefundStatus {
    status: String,
    payment_id: Option<String>,
    amount: Option<String>,
    currency: Option<String>,
    refund_id: Option<String>,
    ticket_id: Option<String>,
}

pub async fn reconcile_refund(State(state): State<AppState>, Path(id): Path<String>, headers: HeaderMap) -> Result<Json<RefundResult>, ApiError> {
    require_admin(&headers, &state).await?;
    let (bridge_url, bridge_token) = bridge(&state)?;
    let current = sqlx::query("SELECT payment_id,pages,amount_cents,currency,status FROM waffo_refund_requests WHERE id=?")
        .bind(&id).fetch_optional(&state.db).await?.ok_or_else(ApiError::not_found)?;
    let result = |status: &str| -> Result<Json<RefundResult>, ApiError> {
        Ok(Json(RefundResult { id: id.clone(), status: status.into(), pages: current.try_get("pages")?, amount_cents: current.try_get("amount_cents")?, currency: current.try_get("currency")? }))
    };
    let status: String = current.try_get("status")?;
    if status == "succeeded" || status == "failed" { return result(&status); }
    let response = reqwest::Client::builder().timeout(std::time::Duration::from_secs(20)).build().map_err(ApiError::internal)?
        .post(format!("{bridge_url}/refund-status")).bearer_auth(bridge_token)
        .json(&serde_json::json!({"refundTicketMerchantExternalId":id})).send().await.map_err(ApiError::internal)?;
    if !response.status().is_success() { return Err(ApiError::unavailable("Waffo refund status is unavailable")); }
    let provider: ProviderRefundStatus = response.json().await.map_err(ApiError::internal)?;
    if provider.status != "succeeded" && provider.status != "failed" { return result(&status); }
    let payment_id: String = current.try_get("payment_id")?;
    if provider.payment_id.as_deref() != Some(payment_id.as_str()) { return Err(ApiError::conflict("provider payment ID mismatch; administrator review required")); }
    if provider.status == "succeeded" && (provider.amount.as_deref().and_then(usd_cents) != Some(current.try_get("amount_cents")?) || provider.currency.as_deref() != Some("USD") || provider.refund_id.is_none()) {
        return Err(ApiError::conflict("provider refund amount mismatch; administrator review required"));
    }
    let mut tx = state.db.begin().await?;
    let request = sqlx::query("SELECT checkout_id,pages,status FROM waffo_refund_requests WHERE id=?")
        .bind(&id).fetch_one(&mut *tx).await?;
    let refreshed_status: String = request.try_get("status")?;
    if refreshed_status == "succeeded" || refreshed_status == "failed" { return result(&refreshed_status); }
    let checkout_id: String = request.try_get("checkout_id")?;
    let pages: i64 = request.try_get("pages")?;
    let changed = if provider.status == "succeeded" {
        sqlx::query("UPDATE waffo_page_credits SET reserved_pages=reserved_pages-?,refunded_pages=refunded_pages+? WHERE checkout_id=? AND reserved_pages>=?")
            .bind(pages).bind(pages).bind(&checkout_id).bind(pages).execute(&mut *tx).await?.rows_affected()
    } else {
        sqlx::query("UPDATE waffo_page_credits SET reserved_pages=reserved_pages-? WHERE checkout_id=? AND reserved_pages>=?")
            .bind(pages).bind(&checkout_id).bind(pages).execute(&mut *tx).await?.rows_affected()
    };
    if changed != 1 { return Err(ApiError::internal("refund credit reservation mismatch")); }
    sqlx::query("UPDATE waffo_refund_requests SET status=?,provider_refund_id=?,ticket_id=COALESCE(ticket_id,?),updated_at=? WHERE id=?")
        .bind(&provider.status).bind(&provider.refund_id).bind(&provider.ticket_id).bind(Utc::now().to_rfc3339()).bind(&id)
        .execute(&mut *tx).await?;
    tx.commit().await?;
    result(&provider.status)
}

async fn refund_webhook(state: &AppState, event: &WaffoEvent) -> Result<(), ApiError> {
    let data = &event.data;
    let payment_id = data.payment_id.as_deref().ok_or_else(|| ApiError::bad_request("refund payment ID missing"))?;
    let amount = data.refunded_amount.as_deref().or(data.amount.as_deref()).and_then(usd_cents)
        .filter(|value| *value > 0).ok_or_else(|| ApiError::bad_request("refund amount missing"))?;
    if data.currency.as_deref() != Some("USD") { return Err(ApiError::bad_request("unsupported refund currency")); }
    let expected = if event.event_type == "refund.succeeded" { "succeeded" } else { "failed" };
    if data.refund_status.as_deref() != Some(expected) { return Err(ApiError::bad_request("refund event status mismatch")); }
    let mut tx = state.db.begin().await?;
    let request_id = data.refund_request_id.as_deref();
    let request = if let Some(id) = request_id {
        sqlx::query("SELECT r.checkout_id,r.payment_id,r.pages,r.amount_cents,r.currency,r.status,c.order_id FROM waffo_refund_requests r JOIN waffo_page_credits c ON c.checkout_id=r.checkout_id WHERE r.id=?")
            .bind(id).fetch_optional(&mut *tx).await?
    } else { None };
    let matched = request.as_ref().is_some_and(|row| {
        row.try_get::<String, _>("payment_id").ok().as_deref() == Some(payment_id)
            && row.try_get::<i64, _>("amount_cents").ok() == Some(amount)
            && row.try_get::<String, _>("currency").ok().as_deref() == Some("USD")
            && row.try_get::<String, _>("order_id").ok().as_deref() == Some(data.order_id.as_str())
    });
    sqlx::query("INSERT OR IGNORE INTO waffo_refund_events (mode,event_id,event_type,request_id,payment_id,order_id,amount_cents,currency,matched,created_at) VALUES ('test',?,?,?,?,?,?,?, ?,?)")
        .bind(&event.event_id).bind(&event.event_type).bind(request_id).bind(payment_id).bind(&data.order_id)
        .bind(amount).bind("USD").bind(if matched { 1 } else { 0 }).bind(Utc::now().to_rfc3339())
        .execute(&mut *tx).await?;
    if !matched {
        tracing::error!(payment_id, refund_id=%event.event_id, "unmatched Waffo refund requires manual credit reconciliation");
        tx.commit().await?;
        return Ok(());
    }
    let request = request.expect("matched request exists");
    let status: String = request.try_get("status")?;
    if status == "succeeded" || status == "failed" { tx.commit().await?; return Ok(()); }
    let checkout_id: String = request.try_get("checkout_id")?;
    let pages: i64 = request.try_get("pages")?;
    let changed = if expected == "succeeded" {
        sqlx::query("UPDATE waffo_page_credits SET reserved_pages=reserved_pages-?,refunded_pages=refunded_pages+? WHERE checkout_id=? AND reserved_pages>=?")
            .bind(pages).bind(pages).bind(&checkout_id).bind(pages).execute(&mut *tx).await?.rows_affected()
    } else {
        sqlx::query("UPDATE waffo_page_credits SET reserved_pages=reserved_pages-? WHERE checkout_id=? AND reserved_pages>=?")
            .bind(pages).bind(&checkout_id).bind(pages).execute(&mut *tx).await?.rows_affected()
    };
    if changed != 1 { return Err(ApiError::internal("refund credit reservation mismatch")); }
    sqlx::query("UPDATE waffo_refund_requests SET status=?,provider_refund_id=?,updated_at=? WHERE id=?")
        .bind(expected).bind(&event.event_id).bind(Utc::now().to_rfc3339()).bind(request_id)
        .execute(&mut *tx).await?;
    tx.commit().await?;
    Ok(())
}

fn bridge(state: &AppState) -> Result<(&str, &str), ApiError> {
    if !state.config.waffo_test_mode {
        return Err(ApiError::unavailable("test payments are disabled"));
    }
    let url = state.config.waffo_bridge_url.as_deref().ok_or_else(|| ApiError::unavailable("payment service is not configured"))?;
    let token = state.config.waffo_bridge_token.as_deref().ok_or_else(|| ApiError::unavailable("payment service is not configured"))?;
    Ok((url, token))
}

fn package_details(package: &str) -> Option<(&'static str, i64)> {
    match package {
        "pages_10" => Some(("PROD_36OSLkrNIry5YB6uP5NrXB", 10)),
        "pages_100" => Some(("PROD_3wHz2Yv2JaO24UZEvN4VY0", 100)),
        "pages_250" => Some(("PROD_2rbWr3AaedgnXPKtZMbsAQ", 250)),
        _ => None,
    }
}

pub async fn create_checkout(
    State(state): State<AppState>, headers: HeaderMap, Json(input): Json<CheckoutRequest>,
) -> Result<Json<CheckoutResponse>, ApiError> {
    let user = require_user(&headers, &state).await?;
    let (bridge_url, bridge_token) = bridge(&state)?;
    let (product_id, pages) = package_details(&input.package).ok_or_else(|| ApiError::bad_request("unknown page package"))?;
    let checkout_id = Uuid::new_v4().to_string();
    sqlx::query("INSERT INTO waffo_checkout_sessions (id,user_id,package,pages,mode,created_at) VALUES (?,?,?,?,?,?)")
        .bind(&checkout_id).bind(&user.id).bind(&input.package).bind(pages).bind("test")
        .bind(Utc::now().to_rfc3339()).execute(&state.db).await?;
    let response = reqwest::Client::new().post(format!("{bridge_url}/checkout"))
        .bearer_auth(bridge_token)
        .json(&serde_json::json!({
            "productId": product_id, "buyerIdentity": user.id, "buyerEmail": user.email,
            "orderMerchantExternalId": checkout_id,
        }))
        .send().await.map_err(ApiError::internal)?;
    if !response.status().is_success() { return Err(ApiError::unavailable("checkout is temporarily unavailable")); }
    let result: BridgeCheckoutResponse = response.json().await.map_err(ApiError::internal)?;
    if !result.checkout_url.starts_with("https://pancake.waffo.ai/") {
        return Err(ApiError::internal("invalid checkout URL"));
    }
    Ok(Json(CheckoutResponse { checkout_url: result.checkout_url }))
}

pub async fn webhook(
    State(state): State<AppState>, headers: HeaderMap, body: String,
) -> Result<impl IntoResponse, ApiError> {
    let (bridge_url, bridge_token) = bridge(&state)?;
    let signature = headers.get("x-waffo-signature").and_then(|x| x.to_str().ok())
        .ok_or_else(ApiError::unauthorized)?;
    let response = reqwest::Client::new().post(format!("{bridge_url}/verify-webhook"))
        .bearer_auth(bridge_token)
        .json(&serde_json::json!({ "body": body, "signature": signature }))
        .send().await.map_err(ApiError::internal)?;
    if response.status() == reqwest::StatusCode::UNAUTHORIZED { return Err(ApiError::unauthorized()); }
    if !response.status().is_success() { return Err(ApiError::unavailable("webhook verification unavailable")); }
    let event: WaffoEvent = response.json().await.map_err(ApiError::internal)?;
    if event.mode != "test" || Some(event.store_id.as_str()) != state.config.waffo_store_id.as_deref() {
        return Err(ApiError::forbidden());
    }
    if event.event_type == "refund.succeeded" || event.event_type == "refund.failed" {
        refund_webhook(&state, &event).await?;
        return Ok(StatusCode::OK);
    }
    if event.event_type != "order.completed" { return Ok(StatusCode::OK); }
    if event.data.order_status.as_deref() != Some("completed") || event.data.payment_status.as_deref() != Some("succeeded") {
        return Err(ApiError::bad_request("incomplete order event"));
    }
    let payment_id = event.data.payment_id.as_deref().ok_or_else(|| ApiError::bad_request("payment ID missing"))?;
    if payment_id != event.event_id { return Err(ApiError::bad_request("payment ID mismatch")); }
    let paid_at = event.data.payment_timestamp.as_deref().ok_or_else(|| ApiError::bad_request("payment timestamp missing"))?;
    chrono::DateTime::parse_from_rfc3339(paid_at).map_err(|_| ApiError::bad_request("invalid payment timestamp"))?;
    let amount_cents = event.data.amount.as_deref().and_then(usd_cents).filter(|amount| *amount > 0)
        .ok_or_else(|| ApiError::bad_request("payment amount missing or invalid"))?;
    if event.data.currency.as_deref() != Some("USD") { return Err(ApiError::bad_request("unsupported payment currency")); }
    let Some(checkout_id) = event.data.checkout_id.as_deref() else { return Ok(StatusCode::OK); };
    let mut tx = state.db.begin().await?;
    let checkout = sqlx::query("SELECT user_id,pages FROM waffo_checkout_sessions WHERE id=? AND mode='test'")
        .bind(checkout_id).fetch_optional(&mut *tx).await?;
    let Some(checkout) = checkout else { return Ok(StatusCode::OK); };
    let user_id: String = checkout.try_get("user_id")?;
    let pages: i64 = checkout.try_get("pages")?;
    let inserted = sqlx::query("INSERT OR IGNORE INTO waffo_payment_events (mode,event_type,event_id,order_id,checkout_id,created_at) VALUES ('test',?,?,?,?,?)")
        .bind(&event.event_type).bind(&event.event_id).bind(&event.data.order_id).bind(checkout_id)
        .bind(Utc::now().to_rfc3339()).execute(&mut *tx).await?.rows_affected();
    if inserted == 1 {
        sqlx::query("INSERT OR IGNORE INTO waffo_page_credits (checkout_id,user_id,pages,mode,created_at,payment_id,order_id,amount_cents,currency,paid_at) VALUES (?,?,?,'test',?,?,?,?,?,?)")
            .bind(checkout_id).bind(user_id).bind(pages).bind(Utc::now().to_rfc3339())
            .bind(payment_id).bind(&event.data.order_id).bind(amount_cents).bind("USD").bind(paid_at)
            .execute(&mut *tx).await?;
    }
    tx.commit().await?;
    Ok(StatusCode::OK)
}
