use crate::{auth::require_user, error::ApiError, state::AppState};
use axum::{Json, extract::State, http::{HeaderMap, StatusCode}, response::IntoResponse};
use chrono::Utc;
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
    if event.event_type != "order.completed" { return Ok(StatusCode::OK); }
    if event.data.order_status.as_deref() != Some("completed") || event.data.payment_status.as_deref() != Some("succeeded") {
        return Err(ApiError::bad_request("incomplete order event"));
    }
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
        sqlx::query("INSERT OR IGNORE INTO waffo_page_credits (checkout_id,user_id,pages,mode,created_at) VALUES (?,?,?,'test',?)")
            .bind(checkout_id).bind(user_id).bind(pages).bind(Utc::now().to_rfc3339())
            .execute(&mut *tx).await?;
    }
    tx.commit().await?;
    Ok(StatusCode::OK)
}
