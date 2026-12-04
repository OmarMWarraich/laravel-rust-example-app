import { Link } from '@inertiajs/react';

import AppLayout from '../layouts/AppLayout';

interface Props {
    users: number;
    posts: number;
}

export default function Dashboard({ users, posts }: Props) {
    return (
        <AppLayout>
            <div className="flex items-end justify-between gap-6">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Overview</p>
                    <h1 className="mt-2 font-serif text-5xl">Dashboard</h1>
                </div>
                <Link href="/posts" className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white">
                    View posts
                </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <Stat label="Users" value={users} />
                <Stat label="Posts" value={posts} />
            </div>
        </AppLayout>
    );
}

function Stat({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-sm">
            <p className="text-sm font-medium text-stone-500">{label}</p>
            <p className="mt-3 font-serif text-6xl">{value}</p>
        </div>
    );
}
