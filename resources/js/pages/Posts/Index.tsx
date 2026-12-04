import { Form, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

interface User {
    id: number;
    name: string;
}

interface Comment {
    id: number;
}

interface Post {
    id: number;
    title: string;
    body: string;
    created_at: string;
    user: User;
    comments: Comment[];
}

interface Props {
    posts: Post[];
    auth: {
        user: User | null;
    };
}

export default function Index({ posts, auth }: Props) {
    return (
        <AppLayout>
            <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
                <section>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Journal</p>
                    <h1 className="mt-2 font-serif text-5xl">Posts</h1>

                    <div className="mt-8 grid gap-5">
                        {posts.length === 0 && (
                            <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500">
                                No posts yet.
                            </div>
                        )}
                        {posts.map((post) => (
                            <article
                                key={post.id}
                                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <Link
                                        href={`/posts/${post.id}`}
                                        className="font-serif text-3xl hover:text-orange-700"
                                    >
                                        {post.title}
                                    </Link>
                                    <span className="shrink-0 text-xs text-stone-500">
                                        {post.comments.length} comment{post.comments.length === 1 ? '' : 's'}
                                    </span>
                                </div>
                                <p className="mt-4 line-clamp-3 text-stone-600">{post.body}</p>
                                <p className="mt-5 text-sm text-stone-500">By {post.user.name}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <aside>
                    {auth.user ? (
                        <CreatePost />
                    ) : (
                        <div className="rounded-2xl bg-stone-900 p-6 text-white">Sign in to create a post.</div>
                    )}
                </aside>
            </div>
        </AppLayout>
    );
}

function CreatePost() {
    return (
        <Form action="/posts" method="post" resetOnSuccess>
            {({ errors, processing }) => (
                <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                    <h2 className="font-serif text-2xl">Write a post</h2>
                    <label className="mt-6 block text-sm font-medium">
                        Title
                        <input
                            name="title"
                            className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-orange-600"
                        />
                    </label>
                    {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}

                    <label className="mt-5 block text-sm font-medium">
                        Body
                        <textarea
                            name="body"
                            rows={6}
                            className="mt-2 w-full resize-y rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-orange-600"
                        />
                    </label>
                    {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-6 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {processing ? 'Publishing…' : 'Publish post'}
                    </button>
                </div>
            )}
        </Form>
    );
}
