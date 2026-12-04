import { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

import laravel from '../../images/laravel.svg';
import sky from '../../images/sky.webp';

interface Props {
    laravelVersion: string;
}

interface SharedProps {
    [key: string]: unknown;
    auth: {
        user: {
            id: number;
            name: string;
        } | null;
    };
}

const docs = 'https://laravel.com/rust/docs';

export default function Welcome({ laravelVersion }: Props) {
    const { auth } = usePage<SharedProps>().props;

    return (
        <>
            <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white text-[#706f6c]">
                <Terrain />

                <header className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
                    <span className="font-serif text-2xl font-medium text-stone-800">Laravel Rust</span>
                    <nav className="flex items-center gap-5 text-sm font-medium text-stone-700">
                        {auth.user ? (
                            <Link
                                href="/dashboard"
                                className="rounded-full bg-stone-900 px-5 py-2.5 text-white transition hover:bg-orange-600"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="transition hover:text-orange-600">
                                    Sign in
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-full bg-stone-900 px-5 py-2.5 text-white transition hover:bg-orange-600"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <footer className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
                    <img
                        src={laravel}
                        alt="Laravel"
                        title={`Laravel for Rust v${laravelVersion}`}
                        className="h-6 w-auto opacity-65"
                    />
                    <a
                        href={docs}
                        target="_blank"
                        className="font-medium text-zinc-400 underline decoration-zinc-500/30 underline-offset-4 transition hover:decoration-zinc-500 text-[11px]"
                    >
                        Documentation
                    </a>
                </footer>
            </div>
        </>
    );
}

/** Draws the WebGPU terrain, keeping the sky image for browsers without WebGPU. */
function Terrain() {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [rendering, setRendering] = useState(false);

    useEffect(() => {
        let stop: (() => void) | undefined;
        let cancelled = false;

        import('../welcome/terrain')
            .then(({ renderTerrain }) => {
                if (cancelled || !canvas.current) return;
                return renderTerrain(canvas.current);
            })
            .then((dispose) => {
                if (!dispose) return;
                if (cancelled) return dispose();
                stop = dispose;
                setRendering(true);
            })
            .catch(() => undefined);

        return () => {
            cancelled = true;
            stop?.();
        };
    }, []);

    return (
        <>
            {!rendering && (
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-20"
                    style={{ backgroundImage: `url(${sky})` }}
                />
            )}
            <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        </>
    );
}
