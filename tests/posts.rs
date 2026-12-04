use app::models::{Comment, Post, User};
use laravel::testing::prelude::*;

#[laravel::test]
async fn posts_are_listed_with_their_relationships(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = Post::factory().for_(Post::user, &user).create().await?;
    Comment::factory().for_(Comment::post, &post).create().await?;
    let post_id = post.id;
    let user_id = user.id;

    app.get("/posts")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Index")
        .has_count("posts", 1)
        .first("posts", |post| {
            post.equals("id", post_id)
                .scope("user", |author| author.equals("id", user_id).etc())
                .has_count("comments", 1)
                .etc()
        });

    Ok(())
}

#[laravel::test]
async fn a_post_is_shown_with_its_relationships(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;
    let post = Post::factory().for_(Post::user, &user).create().await?;
    Comment::factory().for_(Comment::post, &post).create().await?;

    let post_id = post.id;
    let user_id = user.id;

    app.get(format!("/posts/{post_id}"))
        .await
        .assert_ok()
        .assert_inertia()
        .component("Posts/Show")
        .scope("post", |post| {
            post.equals("id", post_id)
                .scope("user", |author| author.equals("id", user_id).etc())
                .has_count("comments", 1)
                .etc()
        });

    Ok(())
}

#[laravel::test]
async fn authenticated_users_can_store_posts(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .form([("title", "Hello Laravel Rust"), ("body", "A typed post.")])
        .await
        .assert_redirect();

    app.assert_database_has(
        "posts",
        json!({
            "user_id": user.id,
            "title": "Hello Laravel Rust",
            "body": "A typed post.",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn post_input_is_validated(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    app.post("/posts")
        .acting_as(&user)
        .from("/posts")
        .form([("title", ""), ("body", "")])
        .await
        .assert_redirect_back_with_errors(&["title", "body"]);

    Ok(())
}
