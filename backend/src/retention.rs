use crate::{state::AppState, storage};
use chrono::{DateTime, Months, Utc};
use serde::Serialize;
use sqlx::Row;

#[derive(Default, Serialize)]
pub struct RetentionReport {
    pub expired_inputs: usize,
    pub expired_outputs: usize,
    pub expired_upload_reservations: usize,
    pub expired_job_events: usize,
    pub expired_email_codes: usize,
    pub expired_closed_accounts: usize,
}

fn expired(value: &str) -> anyhow::Result<bool> {
    let created = DateTime::parse_from_rfc3339(value)?;
    let due = created.checked_add_months(Months::new(6)).ok_or_else(|| anyhow::anyhow!("invalid six-month retention date"))?;
    Ok(due <= Utc::now())
}

fn log_expired(value: &str) -> anyhow::Result<bool> {
    let recorded = DateTime::parse_from_rfc3339(value)?;
    // The hourly cleanup may run after the exact threshold; leave a full day of margin.
    Ok(recorded + chrono::Duration::days(149) <= Utc::now())
}

async fn delete_registered_files(state: &AppState, table: &str, apply: bool) -> anyhow::Result<usize> {
    let query = match table {
        "job_inputs" => "SELECT id,storage_path,created_at FROM job_inputs",
        "job_outputs" => "SELECT id,storage_path,created_at FROM job_outputs",
        _ => anyhow::bail!("unsupported file table"),
    };
    let rows = sqlx::query(query).fetch_all(&state.db).await?;
    let mut count = 0;
    for row in rows {
        let id: String = row.try_get("id")?;
        let path: String = row.try_get("storage_path")?;
        let created_at: String = row.try_get("created_at")?;
        if !expired(&created_at)? { continue; }
        count += 1;
        if apply {
            storage::delete_blob(&state.config, &path).await.map_err(|e| anyhow::anyhow!(e.1))?;
            let statement = if table == "job_inputs" {
                "DELETE FROM job_inputs WHERE id=? AND storage_path=? AND created_at=?"
            } else {
                "DELETE FROM job_outputs WHERE id=? AND storage_path=? AND created_at=?"
            };
            sqlx::query(statement).bind(&id).bind(&path).bind(&created_at).execute(&state.db).await?;
        }
    }
    Ok(count)
}

async fn delete_reservations(state: &AppState, apply: bool) -> anyhow::Result<usize> {
    let rows = sqlx::query("SELECT id,pathname,created_at FROM blob_upload_reservations").fetch_all(&state.db).await?;
    let mut count = 0;
    for row in rows {
        let id: String = row.try_get("id")?;
        let pathname: String = row.try_get("pathname")?;
        let created_at: String = row.try_get("created_at")?;
        if !expired(&created_at)? { continue; }
        count += 1;
        if apply {
            let url = storage::blob_url_for_pathname(&state.config, &pathname).map_err(|e| anyhow::anyhow!(e.1))?;
            storage::delete_blob(&state.config, &url).await.map_err(|e| anyhow::anyhow!(e.1))?;
            sqlx::query("DELETE FROM blob_upload_reservations WHERE id=? AND pathname=? AND created_at=?")
                .bind(&id).bind(&pathname).bind(&created_at).execute(&state.db).await?;
        }
    }
    Ok(count)
}

async fn delete_closed_accounts(state: &AppState, apply: bool) -> anyhow::Result<usize> {
    let rows = sqlx::query("SELECT id,email,closed_at FROM users WHERE closed_at IS NOT NULL").fetch_all(&state.db).await?;
    let mut count = 0;
    for row in rows {
        let id: String = row.try_get("id")?;
        let email: String = row.try_get("email")?;
        let closed_at: String = row.try_get("closed_at")?;
        if !expired(&closed_at)? { continue; }
        let outstanding_files: i64 = sqlx::query_scalar("SELECT (SELECT COUNT(*) FROM job_inputs i JOIN jobs j ON j.id=i.job_id WHERE j.user_id=?) + (SELECT COUNT(*) FROM job_outputs o JOIN jobs j ON j.id=o.job_id WHERE j.user_id=?) + (SELECT COUNT(*) FROM blob_upload_reservations b JOIN jobs j ON j.id=b.job_id WHERE j.user_id=?)")
            .bind(&id).bind(&id).bind(&id).fetch_one(&state.db).await?;
        if outstanding_files > 0 { continue; }
        count += 1;
        if !apply { continue; }
        let mut tx = state.db.begin().await?;
        sqlx::query("DELETE FROM waffo_refund_events WHERE payment_id IN (SELECT payment_id FROM waffo_page_credits WHERE user_id=?)")
            .bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM waffo_refund_requests WHERE user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("UPDATE waffo_refund_requests SET admin_user_id=NULL WHERE admin_user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM waffo_payment_events WHERE checkout_id IN (SELECT id FROM waffo_checkout_sessions WHERE user_id=?)")
            .bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM waffo_page_credits WHERE user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM waffo_checkout_sessions WHERE user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("UPDATE page_credit_grants SET admin_user_id=NULL WHERE admin_user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM jobs WHERE user_id=?").bind(&id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM email_codes WHERE email=?").bind(&email).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM waitlist_entries WHERE email=?").bind(&email).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM users WHERE id=? AND closed_at=?").bind(&id).bind(&closed_at).execute(&mut *tx).await?;
        tx.commit().await?;
    }
    Ok(count)
}

pub async fn run(state: &AppState, apply: bool) -> anyhow::Result<RetentionReport> {
    let mut report = RetentionReport::default();
    report.expired_inputs = delete_registered_files(state, "job_inputs", apply).await?;
    report.expired_outputs = delete_registered_files(state, "job_outputs", apply).await?;
    report.expired_upload_reservations = delete_reservations(state, apply).await?;
    for (table, field) in [("job_events", "expired_job_events"), ("email_codes", "expired_email_codes")] {
        let statement = if table == "job_events" { "SELECT id,created_at FROM job_events" } else { "SELECT id,created_at FROM email_codes" };
        let rows = sqlx::query(statement).fetch_all(&state.db).await?;
        for row in rows {
            let created_at: String = row.try_get("created_at")?;
            if !(if table == "job_events" { log_expired(&created_at)? } else { expired(&created_at)? }) { continue; }
            if field == "expired_job_events" { report.expired_job_events += 1; } else { report.expired_email_codes += 1; }
            if apply {
                let delete = if table == "job_events" { "DELETE FROM job_events WHERE id=? AND created_at=?" } else { "DELETE FROM email_codes WHERE id=? AND created_at=?" };
                if table == "job_events" {
                    sqlx::query(delete).bind(row.try_get::<i64, _>("id")?).bind(&created_at).execute(&state.db).await?;
                } else {
                    sqlx::query(delete).bind(row.try_get::<String, _>("id")?).bind(&created_at).execute(&state.db).await?;
                }
            }
        }
    }
    report.expired_closed_accounts = delete_closed_accounts(state, apply).await?;
    Ok(report)
}

#[cfg(test)]
mod tests {
    use super::expired;
    #[test]
    fn six_calendar_months_uses_calendar_arithmetic() {
        assert!(expired("2026-01-31T00:00:00Z").unwrap());
        assert!(!expired("2099-01-31T00:00:00Z").unwrap());
    }
}
