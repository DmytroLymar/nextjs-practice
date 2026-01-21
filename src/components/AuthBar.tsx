'use client';

import Link from 'next/link';
import { useAuth } from '@/src/providers/AuthProvider';

export function AuthBar() {
    const { user, isLoading, signOut } = useAuth();

    if (isLoading) return <div className='text-sm text-zinc-500'>Loading...</div>;

    if (!user) {
        return (
            <div className='flex gap-3 text-sm'>
                <Link className='underline' href='/login'>
                    Login
                </Link>
                <Link className='underline' href='/register'>
                    Register
                </Link>
            </div>
        );
    }

    return (
        <div className='flex items-center gap-3 text-sm'>
            <span className='text-zinc-600'>{user.email}</span>
            <button onClick={signOut} className='underline'>
                Logout
            </button>
        </div>
    );
}
