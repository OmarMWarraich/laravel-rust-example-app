import { Form, Link } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';

export default function Register() {
    return (
        <AppLayout>
            <div className="mx-auto max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-600">Join the community</p>
                <h1 className="mt-2 font-serif text-4xl">Create an account</h1>

                <Form action="/register" method="post">
                    {({ errors, processing }) => (
                        <div className="mt-7">
                            <Field label="Name" name="name" type="text" autoComplete="name" error={errors.name} />
                            <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
                            <Field
                                label="Password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                error={errors.password}
                            />
                            <Field
                                label="Confirm password"
                                name="password_confirmation"
                                type="password"
                                autoComplete="new-password"
                                error={errors.password_confirmation}
                            />

                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-7 w-full rounded-full bg-orange-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
                            >
                                {processing ? 'Creating account…' : 'Register'}
                            </button>
                        </div>
                    )}
                </Form>

                <p className="mt-6 text-center text-sm text-stone-500">
                    Already registered?{' '}
                    <Link href="/login" className="font-medium text-orange-700">
                        Log in
                    </Link>
                </p>
            </div>
        </AppLayout>
    );
}

function Field({
    label,
    name,
    type,
    autoComplete,
    error,
}: {
    label: string;
    name: string;
    type: string;
    autoComplete: string;
    error?: string;
}) {
    return (
        <label className="mt-5 block text-sm font-medium first:mt-0">
            {label}
            <input
                type={type}
                name={name}
                autoComplete={autoComplete}
                className="mt-2 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-orange-600"
            />
            {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </label>
    );
}
