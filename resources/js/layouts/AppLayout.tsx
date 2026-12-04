import { Form, Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

interface PageProps {
    [key: string]: unknown;
    name: string;
    auth: {
        user: {
            id: number;
            name: string;
        } | null;
    };
}

export default function AppLayout({ children }: { children: ReactNode }) {
    const { name, auth } = usePage<PageProps>().props;
    const { toast } = usePage().flash;

    return (
        <div className="min-h-screen bg-stone-50 text-stone-900">
            <header className="border-b border-stone-200 bg-white">
                <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                    <Link href="/" className="font-serif text-2xl font-medium">
                        {name}
                    </Link>
                    <div className="flex items-center gap-5 text-sm font-medium">
                        <Link href="/dashboard" className="transition hover:text-orange-600">
                            Dashboard
                        </Link>
                        <Link href="/posts" className="transition hover:text-orange-600">
                            Posts
                        </Link>
                        {auth.user ? (
                            <>
                                <span className="text-stone-500">{auth.user.name}</span>
                                <Form action="/logout" method="post">
                                    <button className="transition hover:text-orange-600">Log out</button>
                                </Form>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="transition hover:text-orange-600">
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-full bg-stone-900 px-4 py-2 text-white transition hover:bg-orange-600"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            {typeof toast === 'string' && (
                <div className="mx-auto mt-6 max-w-5xl px-6">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                        {toast}
                    </div>
                </div>
            )}

            <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
        </div>
    );
}
