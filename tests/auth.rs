use app::models::User;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_from_protected_routes(app: Application) {
    app.get("/dashboard").await.assert_redirect_to("/login");

    app.post("/posts")
        .form([("title", "Unauthorized"), ("body", "Blocked")])
        .await
        .assert_redirect_to("/login");
}

#[laravel::test]
async fn users_can_register_and_are_authenticated(app: Application) -> laravel::Result<()> {
    app.post("/register")
        .form([
            ("name", "Taylor Otwell"),
            ("email", "TAYLOR@example.com"),
            ("password", "password123"),
            ("password_confirmation", "password123"),
        ])
        .await
        .assert_redirect_to("/dashboard")
        .assert_authenticated();

    app.assert_database_has(
        "users",
        json!({
            "name": "Taylor Otwell",
            "email": "taylor@example.com",
        }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn users_can_log_in_and_log_out(app: Application) -> laravel::Result<()> {
    let user = User::factory().create().await?;

    let login = app
        .post("/login")
        .form([
            ("email", user.email.as_str()),
            ("password", "password"),
            ("remember", "1"),
        ])
        .await;

    login.assert_redirect_to("/dashboard").assert_authenticated_as(&user);

    app.post("/logout")
        .with_cookies_from(&login)
        .await
        .assert_redirect_to("/")
        .assert_guest();

    Ok(())
}

#[laravel::test]
async fn invalid_credentials_are_rejected(app: Application) -> laravel::Result<()> {
    User::factory()
        .state(|user, _| user.email("taylor@example.com"))
        .create()
        .await?;

    app.post("/login")
        .from("/login")
        .form([("email", "taylor@example.com"), ("password", "wrong-password")])
        .await
        .assert_redirect_back_with_errors(&["email"]);

    Ok(())
}

#[laravel::test]
async fn api_clients_can_register_login_and_logout(app: Application) -> laravel::Result<()> {
    let register = app
        .post("/api/auth/register")
        .json(json!({
            "name": "API User",
            "email": "api@example.com",
            "password": "password123",
            "password_confirmation": "password123",
        }))
        .await;

    register
        .assert_ok()
        .assert_json_path("email", "api@example.com")
        .assert_authenticated();

    app.post("/api/auth/logout")
        .with_cookies_from(&register)
        .await
        .assert_ok()
        .assert_json(json!({ "logged_out": true }))
        .assert_guest();

    let login = app
        .post("/api/auth/login")
        .json(json!({
            "email": "api@example.com",
            "password": "password123",
        }))
        .await;

    login
        .assert_ok()
        .assert_json_path("email", "api@example.com")
        .assert_authenticated();

    Ok(())
}
