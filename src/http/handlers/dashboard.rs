use laravel::db;
use laravel::inertia::{self, Page, props};
use laravel::task;

#[laravel::auth::page(home)]
pub async fn show() -> laravel::Result<Page> {
    let (users, posts) = task::try_join!(db::table("users").count(), db::table("posts").count(),)?;

    Ok(inertia::render("Dashboard", props! { users, posts }))
}
