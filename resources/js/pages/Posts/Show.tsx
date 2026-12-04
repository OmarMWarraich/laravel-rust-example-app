import { Form, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

interface Props {
    post: {
        id: number;
        title: string;
        body: string;
        created_at: string;
        user: {
            name: string;
        };
        comments: {
            id: number;
            body: string;
        }[];
    };
    can: {
        update: boolean;
        delete: boolean;
    };
}

export default function Show({ post, can }: Props) {
    return (
        <AppLayout>
            <Link href="/posts" className="text-sm font-medium text-orange-700">
                ← All posts
            </Link>
            <article className="mx-auto mt-8 max-w-3xl">
                <p className="text-sm text-stone-500">By {post.user.name}</p>
                <h1 className="mt-3 font-serif text-5xl leading-tight">{post.title}</h1>
                <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-stone-700">{post.body}</p>

                {(can.update || can.delete) && (
                    <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                        {can.update && (
                            <Form action={`/posts/${post.id}`} method="patch">
                                {({ errors, processing }) => (
                                    <>
                                        <h2 className="font-serif text-2xl">Edit post</h2>
                                        <input
                                            name="title"
                                            defaultValue={post.title}
                                            className="mt-5 w-full rounded-lg border border-stone-300 px-3 py-2"
                                        />
                                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                                        <textarea
                                            name="body"
                                            defaultValue={post.body}
                                            rows={6}
                                            className="mt-4 w-full rounded-lg border border-stone-300 px-3 py-2"
                                        />
                                        {errors.body && <p className="mt-1 text-sm text-red-600">{errors.body}</p>}
                                        <button
                                            disabled={processing}
                                            className="mt-4 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                                        >
                                            Save changes
                                        </button>
                                    </>
                                )}
                            </Form>
                        )}

                        {can.delete && (
                            <Form action={`/posts/${post.id}`} method="delete">
                                <button className="mt-5 text-sm font-semibold text-red-700">Delete post</button>
                            </Form>
                        )}
                    </div>
                )}

                <section className="mt-12 border-t border-stone-200 pt-8">
                    <h2 className="font-serif text-2xl">Comments ({post.comments.length})</h2>
                    <div className="mt-5 grid gap-3">
                        {post.comments.map((comment) => (
                            <p key={comment.id} className="rounded-xl bg-white p-4 text-stone-700 shadow-sm">
                                {comment.body}
                            </p>
                        ))}
                        {post.comments.length === 0 && <p className="text-stone-500">No comments yet.</p>}
                    </div>
                </section>
            </article>
        </AppLayout>
    );
}
