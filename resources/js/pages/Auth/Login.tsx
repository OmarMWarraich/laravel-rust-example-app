import { Form, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

export default function Login() {
    return (
        <AppLayout>
            <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Welcome back</p>
                <h1 className="mt-2 font-serif text-4xl">Log in</h1>

                <Form action="/login" method="post">
                    {({ errors, processing }) => (
                        <div className="mt-7">
                            <label className="block text-sm font-medium">
                                Email
                                <input
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-orange-600"
                                />
                            </label>
                            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}

                            <label className="mt-5 block text-sm font-medium">
                                Password
                                <input
                                    type="password"
                                    name="password"
                                    autoComplete="current-password"
                                    className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-orange-600"
                                />
                            </label>
                            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}

                            <label className="mt-5 flex items-center gap-2 text-sm">
                                <input type="checkbox" name="remember" value="1" />
                                Remember me
                            </label>

                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-7 w-full rounded-full bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
                            >
                                {processing ? 'Logging in…' : 'Log in'}
                            </button>
                        </div>
                    )}
                </Form>

                <p className="mt-6 text-center text-sm text-stone-500">
                    Need an account?{' '}
                    <Link href="/register" className="font-medium text-orange-700">
                        Register
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}
