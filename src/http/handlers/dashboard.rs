use laravel::db;
use laravel::prelude::*;
use laravel::task;
use serde_json::json;

pub async fn show() -> laravel::Result<Json<serde_json::Value>> {
    let (users, posts) = task::try_join!(db::table("users").count(), db::table("posts").count(),)?;

    Ok(Json(json!({
        "users": users,
        "posts": posts,
    })))
}
