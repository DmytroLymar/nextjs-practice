'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [info, setInfo] = React.useState<string | null>(null);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setInfo(null);
        setLoading(true);

        const res = await fetch('/api/auth/register', {
            method: 'POST',
            credentials: 'include',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const json = (await res.json()) as { ok: boolean; message?: string; hasSession?: boolean };

        setLoading(false);

        if (!res.ok || !json.ok) {
            setError(json.message ?? 'Registration failed');
            return;
        }

        if (json.hasSession) {
            router.replace('/');
            router.refresh();
        } else {
            setInfo('Account created. Please check your email to confirm registration, then login.');
        }
    }

    return (
        <main className='mx-auto max-w-md p-6 space-y-4'>
            <h1 className='text-2xl font-bold'>Register</h1>

            <form onSubmit={onSubmit} className='space-y-3 rounded-xl border p-4'>
                <label className='block space-y-1'>
                    <span className='text-sm text-zinc-600'>Email</span>
                    <input
                        className='w-full rounded-md border px-3 py-2'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type='email'
                        required
                    />
                </label>

                <label className='block space-y-1'>
                    <span className='text-sm text-zinc-600'>Password</span>
                    <input
                        className='w-full rounded-md border px-3 py-2'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type='password'
                        required
                        minLength={6}
                    />
                </label>

                {error && <p className='text-sm text-red-600'>{error}</p>}
                {info && <p className='text-sm text-green-700'>{info}</p>}

                <button
                    disabled={loading}
                    className='w-full rounded-md bg-black px-3 py-2 text-white disabled:opacity-60'
                >
                    {loading ? 'Creating...' : 'Create account'}
                </button>
            </form>

            <p className='text-sm text-zinc-600'>
                Already have an account?{' '}
                <Link className='underline' href='/login'>
                    Login
                </Link>
            </p>
        </main>
    );
}
