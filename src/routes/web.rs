use laravel::auth::{Authenticate, RedirectIfAuthenticated};
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{auth, dashboard, posts};
use crate::models::User;

use crate::http::handlers::welcome;

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);
    route.get("/greeting", async || "Hello World");
    route.get("/users/{user}", async |user: User| user.name);

    route.get("/posts", posts::index);
    route.get("/posts/{post}", posts::show);

    route.middleware(RedirectIfAuthenticated).group(|route| {
        route.get("/login", auth::show_login);
        route.post("/login", auth::login);
        route.get("/register", auth::show_register);
        route.post("/register", auth::register);
    });

    route.post("/api/auth/login", auth::api_login);
    route.post("/api/auth/register", auth::api_register);

    route.middleware(Authenticate).group(|route| {
        route.get("/dashboard", dashboard::show);
        route.post("/logout", auth::logout);
        route.post("/api/auth/logout", auth::api_logout);
        route.post("/posts", posts::store);
        route.patch("/posts/{post}", posts::update);
        route.delete("/posts/{post}", posts::destroy);
    });

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
