// src/http/handlers/posts.rs
use laravel::model::create;
use laravel::prelude::*;

use crate::models::{Post, User};

#[laravel::input(fills = Post)]
#[validate(authenticated)]
pub struct StorePost {
    #[validate(required, max_length(255), unique(Post::title))]
    pub title: String,
    #[validate(required)]
    pub body: String,
}

pub async fn index() -> laravel::Result<Json<Vec<Post>>> {
    let posts = Post::query()
        .latest(Post::created_at)
        .with((Post::user, Post::comments))
        .get()
        .await?;

    Ok(Json(posts))
}

pub async fn show(post: Post) -> laravel::Result<Json<Post>> {
    let post = Post::query()
        .with((Post::user, Post::comments))
        .find_or_fail(post.id)
        .await?;

    Ok(Json(post))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<StorePost>,
) -> laravel::Result<Redirect> {
    let post = create!(Post { user: &user, ..input }).await?;

    Ok(redirect!(show, &post))
}
