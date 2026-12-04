// src/http/handlers/posts.rs
use laravel::auth::Auth;
use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;
use serde_json::json;

use crate::models::{Post, PostPolicy, User};

#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct StorePost {
    #[validate(required, max_length(255), unique(Post::title))]
    pub title: String,
    #[validate(required)]
    pub body: String,
}

#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct UpdatePost {
    #[validate(required, max_length(255))]
    pub title: String,
    #[validate(required)]
    pub body: String,
}

pub async fn index() -> laravel::Result<Page> {
    let posts = Post::query()
        .latest(Post::created_at)
        .with((Post::user, Post::comments))
        .get()
        .await?;

    Ok(inertia::render("Posts/Index", props! { posts }))
}

pub async fn show(auth: Auth<User>, post: Post) -> laravel::Result<Page> {
    let post = Post::query()
        .with((Post::user, Post::comments))
        .find_or_fail(post.id)
        .await?;
    let can = match auth.user().await? {
        Some(user) => json!({
            "update": user.can(PostPolicy::update, &post).await?,
            "delete": user.can(PostPolicy::delete, &post).await?,
        }),
        None => json!({ "update": false, "delete": false }),
    };

    Ok(inertia::render("Posts/Show", props! { post, can }))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<StorePost>,
) -> laravel::Result<Redirect> {
    let post = create!(Post { user: &user, ..input }).await?;

    inertia::flash("toast", "Post created!")?;

    Ok(redirect!(show, &post))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut post: Post,
    Valid(input): Valid<UpdatePost>,
) -> laravel::Result<Redirect> {
    user.authorize(PostPolicy::update, &post).await?;
    update!(post { ..input }).await?;
    inertia::flash("toast", "Post updated!")?;

    Ok(redirect!(show, &post))
}

pub async fn destroy(Authenticated(user): Authenticated<User>, post: Post) -> laravel::Result<Redirect> {
    user.authorize(PostPolicy::delete, &post).await?;
    post.delete().await?;
    inertia::flash("toast", "Post deleted!")?;

    Ok(redirect!(index))
}
