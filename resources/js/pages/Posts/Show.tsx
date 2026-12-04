import { Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

interface Props {
    post: {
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
}

export default function Show({ post }: Props) {
    return (
        <AppLayout>
            <Link href="/posts" className="text-sm font-medium text-orange-700">
                ← All posts
            </Link>
            <article className="mx-auto mt-8 max-w-3xl">
                <p className="text-sm text-stone-500">By {post.user.name}</p>
                <h1 className="mt-3 font-serif text-5xl leading-tight">{post.title}</h1>
                <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-stone-700">{post.body}</p>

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
