# Laravel Rust Example App

A full-stack Laravel for Rust example application adapted from the
[Introducing Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust)
guide. The application combines Rust HTTP handlers and database models with an
Inertia, React, TypeScript, and Tailwind frontend.

## Features

- Typed routes, request validation, and route model binding
- PostgreSQL-backed users, posts, and comments
- Model relationships and eager loading
- Session registration, login, logout, and remembered logins
- Ownership policies for post updates and deletions
- Post creation and editing for authenticated users
- Concurrent dashboard count queries
- Database-backed sessions, cache, and queues
- Isolated HTTP feature tests

## Requirements

- Rust 1.99 or newer
- Node.js 22.18 or newer
- PostgreSQL
- The `laravel` CLI

## Setup

1. Install dependencies:

   ```bash
   cargo fetch
   npm install
   ```

2. Create the local environment file:

   ```bash
   cp .env.example .env
   ```

3. Create the PostgreSQL database referenced by `DATABASE_URL`. The default
   configuration expects a database named `rust-example-app`.

4. Generate an application key and run the migrations:

   ```bash
   laravel key:generate
   laravel migrate
   ```

## Development

Start the Rust server, queue worker, and Vite frontend:

```bash
laravel dev
```

The application is served from `http://localhost:8000`.

## Example Endpoints

| Method   | Path                 | Description                                        |
| -------- | -------------------- | -------------------------------------------------- |
| `GET`    | `/`                  | Inertia welcome page                               |
| `GET`    | `/greeting`          | Inline route example                               |
| `GET`    | `/users/{user}`      | Route model binding example                        |
| `GET`    | `/posts`             | Posts with eager-loaded users and comments         |
| `GET`    | `/posts/{post}`      | One post with eager-loaded relationships           |
| `POST`   | `/posts`             | Creates a validated post for an authenticated user |
| `PATCH`  | `/posts/{post}`      | Updates a post owned by the authenticated user     |
| `DELETE` | `/posts/{post}`      | Deletes a post owned by the authenticated user     |
| `GET`    | `/dashboard`         | Concurrent user and post counts                    |
| `GET`    | `/login`             | Login form                                         |
| `POST`   | `/login`             | Starts an authenticated session                    |
| `GET`    | `/register`          | Registration form                                  |
| `POST`   | `/register`          | Creates and authenticates a user                   |
| `POST`   | `/logout`            | Ends the authenticated session                     |
| `POST`   | `/api/auth/login`    | Logs in with JSON credentials                      |
| `POST`   | `/api/auth/register` | Registers and authenticates with JSON              |
| `POST`   | `/api/auth/logout`   | Logs out an authenticated JSON client              |

## Verification

```bash
cargo fmt --check
cargo clippy --all-targets
cargo test
npm run types:check
npm run build
```

## Useful Commands

```bash
laravel route:list
laravel make:migration create_example_table
laravel migrate
cargo test posts
```

See the [Laravel for Rust documentation](https://laravel.com/rust/docs) for the
full framework reference.
