'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/src/providers/AuthProvider';

const nav = [
    { href: '/', label: 'Dashboard' },
    { href: '/accounts', label: 'Accounts' },
    { href: '/transactions', label: 'Records' },
    { href: '/stats', label: 'Statistic' }
];

function NavLink({ href, label }: { href: string; label: string }) {
    const pathname = usePathname();
    const active = pathname === href;

    return (
        <Link
            href={href}
            className={[
                'text-sm px-3 py-1.5 rounded-md border',
                active ? 'bg-black text-white border-black' : 'hover:bg-zinc-50'
            ].join(' ')}
        >
            {label}
        </Link>
    );
}

export function AppHeader() {
    const { user, isLoading, signOut } = useAuth();

    return (
        <header className='border-b bg-white'>
            <div className='mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-4'>
                <div className='flex items-center gap-3'>
                    <Link href='/' className='font-bold'>
                        Finance Tracker
                    </Link>

                    <nav className='hidden sm:flex items-center gap-2'>
                        {nav.map((i) => (
                            <NavLink key={i.href} href={i.href} label={i.label} />
                        ))}
                    </nav>
                </div>

                <div className='flex items-center gap-3 text-sm'>
                    {isLoading ? (
                        <span className='text-zinc-500'>Loading…</span>
                    ) : (
                        <>
                            <span className='text-zinc-600'>{user?.email ?? '—'}</span>
                            <button onClick={signOut} className='underline'>
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* mobile nav */}
            <div className='sm:hidden px-6 pb-4 flex gap-2 overflow-x-auto'>
                {nav.map((i) => (
                    <NavLink key={i.href} href={i.href} label={i.label} />
                ))}
            </div>
        </header>
    );
}
